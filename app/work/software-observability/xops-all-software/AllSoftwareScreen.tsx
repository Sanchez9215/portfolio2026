"use client";

import React, { useMemo, useState } from "react";
import Sidebar, { SoftwareSubKey } from "../../../../design-systems/xops/components/Sidebar";
import GlobalHeader from "../../../../design-systems/xops/components/GlobalHeader";
import PageHeader from "../../../../design-systems/xops/components/PageHeader";
import { Grid, GridItem } from "../../../../design-systems/xops/components/Grid";
import { Table, Column } from "../../../../design-systems/xops/components/Table";
import { LogoTile } from "../../../../design-systems/xops/components/LogoTile";
import { Tag, TagStatus } from "../../../../design-systems/xops/components/Tag";
import { FilterTabs, FilterTabOption } from "../../../../design-systems/xops/components/FilterTabs";
import Button from "../../../../design-systems/xops/components/Button";
import Icon from "../../../../design-systems/xops/components/Icon";
import { Pagination } from "../../../../design-systems/xops/components/Pagination";
import { SidePanel } from "../../../../design-systems/xops/components/SidePanel";
import {
  SoftwareProfile,
  DepartmentBreakdown,
  EmployeeBreakdownContext,
} from "../../../../design-systems/xops/components/SoftwareProfile";
import {
  EmployeeBreakdownView,
  InactiveEmployeeRow,
  TerminatedEmployeeRow,
} from "../../../../design-systems/xops/components/EmployeeBreakdownView";
import { TooltipProps } from "../../../../design-systems/xops/components/Tooltip";
import { getDataset } from "../../../../design-systems/xops/data/generate";
import type { Dataset } from "../../../../design-systems/xops/data/types";
import {
  formatCount,
  formatCurrency,
  formatPercent,
  formatCountWithPercent,
  EM_DASH,
} from "../../../../design-systems/xops/lib/format";
import {
  productSummaries,
  ProductSummary,
  inactiveByDepartment,
  terminatedByDepartment,
  inactiveByCostCenter,
  terminatedByCostCenter,
  inactiveEmployees,
  terminatedEmployees,
} from "../../../../design-systems/xops/data/metrics";
import { Banner, BannerEmphasis } from "../../../../design-systems/xops/components/Banner";
import { Indicator } from "../../../../design-systems/xops/components/Indicator";
import { MiniTooltip } from "../../../../design-systems/xops/components/MiniTooltip";

// Active Licenses ÷ Assigned Licenses, per the audited Utilization tooltip (Figma 352:28400):
// Critical ≤74%, Underutilized 75–84%, Healthy ≥85%.
export function utilizationStatus(percent: number): TagStatus {
  if (percent >= 85) return "success";
  if (percent >= 75) return "warning";
  return "danger";
}

export function utilizationLabel(percent: number): string {
  if (percent >= 85) return "Healthy";
  if (percent >= 75) return "Underutilized";
  return "Critical";
}

// Audited from Figma 666:2200 (Utilization tooltip, first Tooltip primitive variant).
export const utilizationTooltip: Omit<TooltipProps, "children" | "className"> = {
  title: "Utilization",
  description:
    "The percentage of assigned licenses that have shown activity within the last 90 days.",
  calculation: "Active Licenses/Assigned Licenses",
  legend: [
    { status: "danger", label: "Critical", range: "≤74%" },
    { status: "warning", label: "Underutilized", range: "75-84%" },
    { status: "success", label: "Healthy", range: "≥85%" },
  ],
};

export const inactiveCostTooltip: Omit<TooltipProps, "children" | "className"> = {
  title: "Inactive Cost",
  description:
    "The dollar value of assigned licenses with no activity in the last 90 days.",
  calculation: "Inactive Licenses × Cost per License",
};

export const unassignedCostTooltip: Omit<TooltipProps, "children" | "className"> = {
  title: "Unassigned Cost",
  description:
    "The dollar value of purchased licenses not assigned to anyone.",
  calculation: "Unassigned Licenses × Cost per License",
};

export const opportunityTooltip: Omit<TooltipProps, "children" | "className"> = {
  title: "Total Unused Cost",
  description:
    "The dollar value of inactive and unassigned licenses, reflecting potential savings through reclamation and inventory optimization.",
  calculation: "(Inactive + Unassigned Licenses) × Cost per License",
};

export const assignedTooltip: Omit<TooltipProps, "children" | "className"> = {
  title: "Assigned",
  description:
    "Purchased licenses designated to a specific employee, reserving the seat for their use.",
};

export const unassignedTooltip: Omit<TooltipProps, "children" | "className"> = {
  title: "Unassigned",
  description:
    "Purchased license seats remaining in the inventory pool that are available to be distributed to users.",
};

// Audited from Figma 1137:34471 (Case-Study--Software-Observability file) — legend thresholds
// match renewalStatus()'s own tiers below exactly.
export const renewalTooltip: Omit<TooltipProps, "children" | "className"> = {
  title: "Renewal",
  description:
    "Software approaching contract expiration within 180 days, requiring evaluation of value and utilization to inform renewal decisions.",
  legend: [
    { status: "danger", label: "Critical", range: "≤30 days" },
    { status: "caution", label: "High Priority", range: "31-89 days" },
    { status: "warning", label: "Upcoming", range: "90-180 days" },
    { status: "neutral", label: "Low Priority", range: "≥181 days" },
  ],
};

export const distributionTooltip: Omit<TooltipProps, "children" | "className"> = {
  title: "Inactive License Distribution",
  description:
    "Shows how this software's inactive licenses break down by organizational unit (department or cost center), in either license count or estimated cost.",
  calculation: "Cost = Organizational Unit License Count × Avg Cost/License (Total Spend ÷ Licenses Purchased)",
};

export const activeTooltip: Omit<TooltipProps, "children" | "className"> = {
  title: "Active",
  description:
    "Assigned licenses that have recorded user activity within the last 90 days, showing they are delivering value.",
};

export const inactiveTooltip: Omit<TooltipProps, "children" | "className"> = {
  title: "Inactive",
  description:
    "Assigned licenses that have recorded zero user activity within the last 90 days, making them primary targets for cost-saving reclamation.",
};

export const inactiveLicensesMetricTooltip: Omit<TooltipProps, "children" | "className"> = {
  title: "Inactive Licenses",
  description:
    "The count of this organizational unit's assigned licenses with zero user activity within the last 90 days.",
};

const terminatedEmployeesMetricTooltip: Omit<TooltipProps, "children" | "className"> = {
  title: "Terminated Employees",
  description:
    "The count of this organizational unit's licenses still assigned to employees who have since left the company.",
};

// Renewal urgency thresholds: Critical ≤30 days, High priority 31–89, Upcoming 90–180, Low priority ≥181.
export function renewalStatus(days: number): TagStatus {
  if (days <= 30) return "danger";
  if (days <= 89) return "caution";
  if (days <= 180) return "warning";
  return "neutral";
}

// Display only — matches renewalStatus's own ≤180-day boundary. Below it, the three urgent
// tiers show raw days; the open-ended Low Priority tier (≥181) switches to months, then years.
// Negative days (a Manual-renewal contract still pending its renewal action past the
// contract's own end date) get their own "Overdue" label rather than a raw negative count.
export function formatRenewalDuration(days: number): string {
  if (days < 0) return `${Math.abs(days)}d Overdue`;
  if (days <= 180) return `${days}d`;
  if (days < 365) return `${Math.round(days / 30)}mo`;
  return `${Math.round(days / 365)}yr`;
}

// ISO date → "Mmm D, YYYY", matching the format the audited screens already displayed.
// UTC-pinned so the generator's UTC dates never shift a day under a local timezone.
export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Every column definition; `softwareColumns` below picks which show, in order.
const columnDefinitions: Column<ProductSummary>[] = [
  {
    key: "inactive",
    label: "Inactive",
    width: "auto",
    align: "right",
    sortable: true,
    tooltip: inactiveTooltip,
    render: (row) =>
      row.seatBased ? formatCountWithPercent(row.inactive, row.assigned) : EM_DASH,
  },
  {
    key: "name",
    label: "Software",
    width: 240,
    sortable: true,
    render: (row) => (
      <div
        title={row.name}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--xops-spacing-8)",
          minWidth: 0,
        }}
      >
        <LogoTile src={row.logo} alt={row.name} size="medium" />
        <span
          style={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            minWidth: 0,
          }}
        >
          {row.name}
        </span>
      </div>
    ),
  },
  { key: "reseller", label: "Vendor", width: "auto", sortable: true },
  { key: "category", label: "Category", width: "auto", sortable: true },
  {
    key: "opportunity",
    label: "Total Unused Cost",
    width: "auto",
    align: "right",
    sortable: true,
    tooltip: opportunityTooltip,
    render: (row) => (row.seatBased ? formatCurrency(row.opportunity) : EM_DASH),
  },
  {
    key: "inactiveWaste",
    label: "Inactive Cost",
    width: "auto",
    align: "right",
    sortable: true,
    tooltip: inactiveCostTooltip,
    render: (row) => (row.seatBased ? formatCurrency(row.inactiveWaste) : EM_DASH),
  },
  {
    key: "unassignedWaste",
    label: "Unassigned Cost",
    width: "auto",
    align: "right",
    sortable: true,
    tooltip: unassignedCostTooltip,
    render: (row) => (row.seatBased ? formatCurrency(row.unassignedWaste) : EM_DASH),
  },
  {
    key: "assigned",
    label: "Assigned",
    width: "auto",
    align: "right",
    sortable: true,
    tooltip: assignedTooltip,
    render: (row) =>
      row.seatBased ? (
        <span
          style={{
            display: "flex",
            width: "100%",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--xops-spacing-6)",
            color: row.excessAssigned > 0 ? "var(--xops-status-danger-text)" : undefined,
          }}
        >
          {row.excessAssigned > 0 && <Indicator variant="icon" status="danger" icon="warning" />}
          <span style={{ flex: 1, textAlign: "right" }}>
            {formatCountWithPercent(row.assigned, row.purchased)}
          </span>
        </span>
      ) : (
        EM_DASH
      ),
  },
  {
    key: "utilization",
    label: "Utilization",
    width: "auto",
    sortable: true,
    tooltip: utilizationTooltip,
    render: (row) =>
      row.seatBased ? (
        <Tag status={utilizationStatus(row.utilization)}>{row.utilization}%</Tag>
      ) : (
        EM_DASH
      ),
  },
  {
    key: "renewalDate",
    label: "Renewal",
    width: "auto",
    sortable: true,
    tooltip: renewalTooltip,
    // The date shows on hover, keeping the column to the countdown tag.
    render: (row) => (
      <MiniTooltip label={formatDate(row.renewalDate)} placement="top">
        <Tag status={renewalStatus(row.renewalDays)}>{formatRenewalDuration(row.renewalDays)}</Tag>
      </MiniTooltip>
    ),
  },
  {
    key: "totalSpend",
    label: "Total Spend",
    width: "auto",
    align: "right",
    sortable: true,
    render: (row) => formatCurrency(row.totalSpend),
  },
  {
    key: "purchased",
    label: "Purchased",
    width: "auto",
    align: "right",
    sortable: true,
    render: (row) => (row.seatBased ? formatCount(row.purchased) : EM_DASH),
  },
];

// Reads as: who charges you → by when → owned, handed out, unused, the resulting
// rate → what's reclaimable, what else is wasted, against what's paid.
// Category is hidden (definition kept).
const COLUMN_ORDER = [
  "name",
  "reseller",
  "renewalDate",
  "purchased",
  "assigned",
  "inactive",
  "utilization",
  "inactiveWaste",
  "unassignedWaste",
  "opportunity",
  "totalSpend",
];

export const softwareColumns: Column<ProductSummary>[] = COLUMN_ORDER.map(
  (key) => columnDefinitions.find((column) => column.key === key)!,
);

const regionOptions: FilterTabOption[] = [
  { value: "global", label: "Global" },
  { value: "na", label: "NA" },
  { value: "apac", label: "APAC" },
  { value: "latam", label: "LATAM" },
  { value: "emea", label: "EMEA" },
];

// Named screen component. `onNavigate` is only supplied when rendered inside the
// case-study hero embed (SoftwareExperienceEmbed) — on its own route it's
// undefined and the Sidebar falls back to real next/link navigation. Kept
// separate from the route default export so Next's PageProps type-gen stays clean.
export function AllSoftwareScreen({
  onNavigate,
  embedded = false,
  hideRegionFilter = false,
  dataset,
}: {
  /** Case study only: every figure and table reads this in place of the full dataset. */
  dataset?: Dataset;
  onNavigate?: (screen: SoftwareSubKey) => void;
  /** Case study only: hides the region FilterTabs (Global/NA/EMEA/…), leaving the
   *  Add Filter button. */
  hideRegionFilter?: boolean;
  /** True when rendered inside SoftwareExperienceEmbed's scaled LiveEmbed canvas —
   *  content sizes naturally (minHeight) so LiveEmbed's own scroll wrapper handles
   *  scrolling, same as OverviewScreen already does. False (default, the standalone
   *  route) keeps the real fixed-viewport shell with Table scrolling internally —
   *  height:100vh there doesn't respect an ancestor's scale transform, which is what
   *  caused the embed's height/radius jump when this screen mounted. */
  embedded?: boolean;
}) {
  const ds = useMemo(() => dataset ?? getDataset(), [dataset]);
  // Default view: ranked by Inactive Cost (dollars reclaimable), descending — the
  // standard SAM triage order. Non-seat-based rows (cost is not meaningful,
  // rendered "—") sort after all seat-based rows rather than by their raw number.
  const summaries = useMemo(() => {
    // SaaS focus: perpetual titles are left out of this view.
    return productSummaries(ds).filter((row) => row.licenseModel !== "perpetual").sort((a, b) => {
      if (a.seatBased !== b.seatBased) return a.seatBased ? -1 : 1;
      if (!a.seatBased) return 0;
      return b.inactiveWaste - a.inactiveWaste;
    });
  }, [ds]);

  const overAssignedTotal = summaries.reduce((sum, row) => sum + row.excessAssigned, 0);
  const overAssignedProducts = summaries.filter((row) => row.excessAssigned > 0).length;

  const [region, setRegion] = useState("global");
  const [sortKey, setSortKey] = useState<string | undefined>("inactiveWaste");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [selectedRowId, setSelectedRowId] = useState<string | undefined>(undefined);
  const [profileOpen, setProfileOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [panelView, setPanelView] = useState<"profile" | "inactive-employees" | "terminated-employees">(
    "profile",
  );
  const [employeeBreakdownContext, setEmployeeBreakdownContext] = useState<EmployeeBreakdownContext | null>(
    null,
  );
  const [viewBy, setViewBy] = useState<string>("top-departments");

  const selectedRow = summaries.find((row) => row.sku === selectedRowId);

  const handleSortChange = (key: string) => {
    if (key === sortKey) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  const pagedRows = summaries.slice((page - 1) * pageSize, page * pageSize);

  const inactiveDrillRows: InactiveEmployeeRow[] =
    selectedRow && employeeBreakdownContext
      ? inactiveEmployees(
          ds,
          selectedRow.sku,
          employeeBreakdownContext.unitId,
          employeeBreakdownContext.groupBy,
        ).map((e) => ({
          name: e.name,
          daysInactive: e.daysInactive,
          lastActivity: e.lastActivity ? formatDate(e.lastActivity) : "Never signed in",
          status: e.workerStatus,
        }))
      : [];

  const terminatedDrillRows: TerminatedEmployeeRow[] =
    selectedRow && employeeBreakdownContext
      ? terminatedEmployees(
          ds,
          selectedRow.sku,
          employeeBreakdownContext.unitId,
          employeeBreakdownContext.groupBy,
        ).map((e) => ({
          name: e.name,
          terminationDate: formatDate(e.terminationDate),
          daysSinceTermination: e.daysSinceTermination,
          licenseStatus: e.licenseStatus,
        }))
      : [];

  const groupBy: "department" | "costCenter" = viewBy === "cost-center" ? "costCenter" : "department";

  const departmentBreakdown: DepartmentBreakdown[] = selectedRow
    ? (groupBy === "costCenter" ? inactiveByCostCenter(ds, selectedRow.sku) : inactiveByDepartment(ds, selectedRow.sku)).map(
        (r) => ({
          id: r.unitId,
          label: r.label,
          count: r.count,
          cost: r.cost,
        }),
      )
    : [];

  const terminatedEmployeesBreakdown: DepartmentBreakdown[] = selectedRow
    ? (
        groupBy === "costCenter" ? terminatedByCostCenter(ds, selectedRow.sku) : terminatedByDepartment(ds, selectedRow.sku)
      ).map((r) => ({
        id: r.unitId,
        label: r.label,
        count: r.count,
        cost: r.cost,
      }))
    : [];

  return (
    <div
      style={{
        display: "flex",
        ...(embedded ? { minHeight: "100vh" } : { height: "100vh" }),
        overflow: "hidden",
        backgroundColor: "var(--xops-grey-50)",
      }}
    >
      <Sidebar activeSoftwareItem="all-software" onNavigate={onNavigate} />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minWidth: 0,
          minHeight: 0,
        }}
      >
        <GlobalHeader userName="John Doe" notificationCount={19} />
        <main
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            minHeight: 0,
            gap: "var(--xops-spacing-24)",
            padding: "var(--xops-grid-margin)",
            paddingBottom: "var(--xops-spacing-8)",
            backgroundColor: "var(--xops-surface-page)",
          }}
        >
          {overAssignedTotal > 1 && (
            <Banner
              status="danger"
              icon="warning"
              title={
                <>
                  {formatCount(overAssignedTotal)} Licenses Over-Assigned{" "}
                  <span style={{ fontWeight: "var(--xops-font-weight-regular)" }}>across</span>{" "}
                  {formatCount(overAssignedProducts)} Products
                </>
              }
              description={
                <>
                  Over-assigned licenses are included within{" "}
                  <BannerEmphasis>Active</BannerEmphasis> and{" "}
                  <BannerEmphasis>Inactive</BannerEmphasis> license counts.
                </>
              }
              action={<Button variant="primary">View</Button>}
            />
          )}
          <PageHeader
            title="All Software"
            count={summaries.length}
            metaIcon="cloud_download"
            metaText="Data last updated Jan 14, 2025 at 02:06PM"
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "var(--xops-spacing-16)",
              flexShrink: 0,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "var(--xops-spacing-16)" }}>
              {!hideRegionFilter && (
                <FilterTabs
                  options={regionOptions}
                  value={region}
                  onChange={setRegion}
                  ariaLabel="Filter by region"
                />
              )}
              <Button icon={<Icon name="add_circle" color="var(--xops-text-secondary)" />}>
                Add Filter
              </Button>
            </div>
            <Button iconOnly icon={<Icon name="settings" color="var(--xops-text-secondary)" />} ariaLabel="Settings" />
          </div>
          <Grid style={{ flex: 1, minHeight: 0, gridAutoRows: "1fr" }}>
            <GridItem colSpan={12} style={{ display: "flex", flexDirection: "column", minHeight: 0 }}>
              <Table
                columns={softwareColumns}
                data={pagedRows}
                rowKey={(row) => row.sku}
                sortKey={sortKey}
                sortDirection={sortDirection}
                onSortChange={handleSortChange}
                selectedRowKey={selectedRowId}
                onRowClick={(row) => {
                  setSelectedRowId(row.sku);
                  setProfileOpen(true);
                  setPanelView("profile");
                }}
                pagination={
                  <Pagination
                    page={page}
                    pageSize={pageSize}
                    pageSizeOptions={[10, 20, 50]}
                    totalItems={summaries.length}
                    onPageChange={setPage}
                    onPageSizeChange={(size) => {
                      setPageSize(size);
                      setPage(1);
                    }}
                  />
                }
              />
            </GridItem>
          </Grid>
        </main>
      </div>
      <SidePanel
        isOpen={profileOpen}
        onClose={() => {
          setProfileOpen(false);
          setPanelView("profile");
        }}
        contentKey={panelView}
      >
        {selectedRow && panelView === "inactive-employees" && employeeBreakdownContext && (
          <EmployeeBreakdownView
            mode="inactive"
            unitLabel={employeeBreakdownContext.unitLabel}
            unitValue={employeeBreakdownContext.unitValue}
            metricLabel="Inactive Licenses"
            metricValue={employeeBreakdownContext.metricValue}
            metricPercent={employeeBreakdownContext.metricPercent}
            metricTooltip={inactiveLicensesMetricTooltip}
            opportunityValue={employeeBreakdownContext.opportunityValue}
            inactiveRows={inactiveDrillRows}
            onBack={() => setPanelView("profile")}
            onExportCsv={() => console.log("Export CSV:", employeeBreakdownContext.unitValue)}
            onEmployeeClick={(name) => console.log("View employee:", name)}
          />
        )}
        {selectedRow && panelView === "terminated-employees" && employeeBreakdownContext && (
          <EmployeeBreakdownView
            mode="terminated"
            unitLabel={employeeBreakdownContext.unitLabel}
            unitValue={employeeBreakdownContext.unitValue}
            metricLabel="Terminated Employees"
            metricValue={employeeBreakdownContext.metricValue}
            metricPercent={employeeBreakdownContext.metricPercent}
            metricTooltip={terminatedEmployeesMetricTooltip}
            opportunityValue={employeeBreakdownContext.opportunityValue}
            terminatedRows={terminatedDrillRows}
            onBack={() => setPanelView("profile")}
            onExportCsv={() => console.log("Export CSV:", employeeBreakdownContext.unitValue)}
            onEmployeeClick={(name) => console.log("View employee:", name)}
          />
        )}
        {selectedRow && panelView === "profile" && (
          <SoftwareProfile
            logo={selectedRow.logo ?? ""}
            name={selectedRow.name}
            fullName={selectedRow.publisher}
            vendor={selectedRow.reseller}
            vendorContactName={selectedRow.vendorContactName}
            vendorContactEmail={selectedRow.vendorContactEmail}
            description={selectedRow.description ?? "No description available yet."}
            renewalDate={formatDate(selectedRow.renewalDate)}
            renewalLabel={formatRenewalDuration(selectedRow.renewalDays)}
            renewalStatus={renewalStatus(selectedRow.renewalDays)}
            renewalTooltip={renewalTooltip}
            opportunityTotal={formatCurrency(selectedRow.opportunity)}
            opportunityTooltip={opportunityTooltip}
            inactiveWasteAmount={formatCurrency(selectedRow.inactiveWaste)}
            inactiveWastePercent={formatPercent(selectedRow.inactiveWaste, selectedRow.opportunity)}
            unassignedWasteAmount={formatCurrency(selectedRow.unassignedWaste)}
            unassignedWastePercent={formatPercent(selectedRow.unassignedWaste, selectedRow.opportunity)}
            licensesPurchasedTotal={formatCount(selectedRow.purchased, { compact: true })}
            assignedValue={formatCount(selectedRow.assigned, { compact: true })}
            assignedPercent={formatPercent(selectedRow.assigned, selectedRow.purchased)}
            assignedIsOverAssigned={selectedRow.excessAssigned > 0}
            excessAssignedLabel={formatCount(selectedRow.excessAssigned)}
            assignedTooltip={assignedTooltip}
            unassignedLicensesValue={formatCount(selectedRow.unassigned, { compact: true })}
            unassignedLicensesPercent={formatPercent(selectedRow.unassigned, selectedRow.purchased)}
            unassignedTooltip={unassignedTooltip}
            utilizationRateValue={`${selectedRow.utilization}%`}
            utilizationRateLabel={utilizationLabel(selectedRow.utilization)}
            utilizationRateStatus={utilizationStatus(selectedRow.utilization)}
            utilizationTooltip={utilizationTooltip}
            activeCount={selectedRow.active}
            activeValue={formatCount(selectedRow.active, { compact: true })}
            activePercent={formatPercent(selectedRow.active, selectedRow.purchased)}
            activeTooltip={activeTooltip}
            inactiveCount={selectedRow.inactive}
            inactiveValue={formatCount(selectedRow.inactive, { compact: true })}
            inactivePercent={formatPercent(selectedRow.inactive, selectedRow.purchased)}
            inactiveTooltip={inactiveTooltip}
            licensesPurchasedCount={selectedRow.purchased}
            unusedLicensesValue={formatCount(selectedRow.inactive + selectedRow.unassigned, { compact: true })}
            unusedLicensesPercent={formatPercent(
              selectedRow.inactive + selectedRow.unassigned,
              selectedRow.purchased,
            )}
            departmentBreakdown={departmentBreakdown}
            terminatedEmployeesBreakdown={terminatedEmployeesBreakdown}
            distributionTooltip={distributionTooltip}
            viewBy={viewBy}
            onViewByChange={setViewBy}
            onViewInactiveEmployees={(context) => {
              setEmployeeBreakdownContext(context);
              setPanelView("inactive-employees");
            }}
            onViewTerminatedEmployees={(context) => {
              setEmployeeBreakdownContext(context);
              setPanelView("terminated-employees");
            }}
          />
        )}
      </SidePanel>
    </div>
  );
}
