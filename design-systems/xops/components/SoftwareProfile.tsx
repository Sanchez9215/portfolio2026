import React, { useLayoutEffect, useRef, useState } from "react";
import { LogoTile } from "./LogoTile";
import { Stat } from "./Stat";
import { Legend } from "./Legend";
import { BarChart } from "./BarChart";
import { RankedBarChart } from "./RankedBarChart";
import { Card } from "./Card";
import { Dropdown, DropdownOption } from "./Dropdown";
import { Toggle, ToggleOption } from "./Toggle";
import Icon from "./Icon";
import { Tooltip, TooltipProps } from "./Tooltip";
import { TagStatus } from "./Tag";
import { MagicSurface } from "./MagicSurface";
import { Banner, BannerEmphasis } from "./Banner";
import { Section } from "./Section";
import { SectionStack } from "./SectionStack";
import { formatCount, formatCurrency, formatPercent } from "../lib/format";
import styles from "./SoftwareProfile.module.css";

const viewByOptions: DropdownOption[] = [
  { value: "top-departments", label: "Top Departments" },
  { value: "cost-center", label: "Cost Center" },
];

const metricOptions: ToggleOption<"count" | "opportunity">[] = [
  { value: "count", label: "Count" },
  { value: "opportunity", label: "Cost" },
];

// Cycled by index — matches RankedBarChart's chart-library color convention (established
// in the Storybook story) for lists longer than the 8-color chart palette.
const departmentChartColors = [
  "var(--xops-chart-1)",
  "var(--xops-chart-2)",
  "var(--xops-chart-3)",
  "var(--xops-chart-4)",
  "var(--xops-chart-5)",
  "var(--xops-chart-6)",
  "var(--xops-chart-7)",
  "var(--xops-chart-8)",
];

export type DepartmentBreakdown = {
  id: string; // departmentId — the join key the drill-down fetches employees by
  label: string;
  count: number;
  cost: number;
};

export type EmployeeBreakdownContext = {
  unitId: string; // departmentId or cost-center code, for fetching the unit's employee rows
  unitLabel: string;
  unitValue: string;
  metricValue: string;
  metricPercent: string;
  opportunityValue: string;
  groupBy: "department" | "costCenter"; // which axis unitId is keyed on
};

export type SoftwareProfileProps = {
  logo: string;
  name: string;
  fullName: string;
  vendor: string;
  vendorContactName: string;
  vendorContactEmail: string;
  description: string;
  renewalDate: string;
  renewalLabel: string;
  renewalStatus: TagStatus;
  renewalTooltip: Omit<TooltipProps, "children" | "className">;
  opportunityTotal: string;
  opportunityTooltip: Omit<TooltipProps, "children" | "className">;
  inactiveWasteAmount: string;
  inactiveWastePercent: string;
  unassignedWasteAmount: string;
  unassignedWastePercent: string;
  licensesPurchasedTotal: string;
  assignedValue: string;
  assignedPercent: string;
  assignedIsOverAssigned: boolean;
  excessAssignedLabel: string;
  assignedTooltip: Omit<TooltipProps, "children" | "className">;
  unassignedLicensesValue: string;
  unassignedLicensesPercent: string;
  unassignedTooltip: Omit<TooltipProps, "children" | "className">;
  utilizationRateValue: string;
  utilizationRateLabel: string;
  utilizationRateStatus: TagStatus;
  utilizationTooltip: Omit<TooltipProps, "children" | "className">;
  activeCount: number;
  activeValue: string;
  activePercent: string;
  activeTooltip: Omit<TooltipProps, "children" | "className">;
  inactiveCount: number;
  inactiveValue: string;
  inactivePercent: string;
  inactiveTooltip: Omit<TooltipProps, "children" | "className">;
  licensesPurchasedCount: number;
  unusedLicensesValue: string;
  unusedLicensesPercent: string;
  departmentBreakdown: DepartmentBreakdown[];
  distributionTooltip: Omit<TooltipProps, "children" | "className">;
  terminatedEmployeesBreakdown: DepartmentBreakdown[];
  viewBy: string;
  onViewByChange: (viewBy: string) => void;
  onViewInactiveEmployees?: (context: EmployeeBreakdownContext) => void;
  onViewTerminatedEmployees?: (context: EmployeeBreakdownContext) => void;
  /** Case study only: renders just the Inactive License Distribution section
   *  (as if the panel were scrolled down to it), dropping the header and the
   *  opportunity/licenses/utilization cards above it. */
  distributionOnly?: boolean;
  /** Case study only: drops the Inactive License Distribution section (both
   *  ranked-bar cards and its View By / Metric controls). */
  hideDistribution?: boolean;
  /** Case study only: renders just the Utilization Status card (no header, no
   *  opportunity/licenses cards, no distribution). */
  utilizationOnly?: boolean;
  /** Case study only, with `distributionOnly`: shows the bottom third of the
   *  Utilization Status card above the distribution — faded, non-interactive —
   *  as context for where the inactive count comes from. */
  utilizationPeek?: boolean;
};

// Fraction of the card's height kept (its bottom three quarters), the opacity it's shown at,
// and where along it the fade to the panel's white begins.
const PEEK_FRACTION = 0.75;
const PEEK_OPACITY = 0.4;
const PEEK_FADE_START = "75%";

function UtilizationPeek({ children }: { children: React.ReactNode }) {
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | undefined>(undefined);
  useLayoutEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    const measure = () => setHeight(el.offsetHeight * PEEK_FRACTION);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    document.fonts?.ready?.then(measure);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      aria-hidden="true"
      style={{
        position: "relative",
        height,
        overflow: "hidden",
        opacity: PEEK_OPACITY,
        pointerEvents: "none",
        maskImage: `linear-gradient(to bottom, #000 ${PEEK_FADE_START}, transparent)`,
        WebkitMaskImage: `linear-gradient(to bottom, #000 ${PEEK_FADE_START}, transparent)`,
      }}
    >
      {/* Bottom-aligned, so the clip keeps the card's bottom third. */}
      <div ref={innerRef} style={{ position: "absolute", left: 0, right: 0, bottom: 0 }}>
        {children}
      </div>
    </div>
  );
}

export function SoftwareProfile({
  logo,
  name,
  fullName,
  vendor,
  vendorContactName,
  vendorContactEmail,
  description,
  renewalDate,
  renewalLabel,
  renewalStatus,
  renewalTooltip,
  opportunityTotal,
  opportunityTooltip,
  inactiveWasteAmount,
  inactiveWastePercent,
  unassignedWasteAmount,
  unassignedWastePercent,
  licensesPurchasedTotal,
  assignedValue,
  assignedPercent,
  assignedIsOverAssigned,
  excessAssignedLabel,
  assignedTooltip,
  unassignedLicensesValue,
  unassignedLicensesPercent,
  unassignedTooltip,
  utilizationRateValue,
  utilizationRateLabel,
  utilizationRateStatus,
  utilizationTooltip,
  activeCount,
  activeValue,
  activePercent,
  activeTooltip,
  inactiveCount,
  inactiveValue,
  inactivePercent,
  inactiveTooltip,
  licensesPurchasedCount,
  unusedLicensesValue,
  unusedLicensesPercent,
  departmentBreakdown,
  distributionTooltip,
  terminatedEmployeesBreakdown,
  viewBy,
  onViewByChange,
  onViewInactiveEmployees,
  onViewTerminatedEmployees,
  distributionOnly,
  hideDistribution,
  utilizationOnly,
  utilizationPeek,
}: SoftwareProfileProps) {
  const [metric, setMetric] = useState<"count" | "opportunity">("count");

  const formatBreakdownTotal = (rows: DepartmentBreakdown[]) => {
    const total = rows.reduce((sum, row) => sum + row[metric === "opportunity" ? "cost" : "count"], 0);
    return metric === "opportunity" ? formatCurrency(total, { compact: true }) : formatCount(total, { compact: true });
  };

  // Tooltip's "% of Total" is always count-based, independent of the Count/Opportunity toggle.
  const formatSharePercent = (count: number, rows: DepartmentBreakdown[]) => {
    const totalCount = rows.reduce((sum, row) => sum + row.count, 0);
    return formatPercent(count, totalCount);
  };

  const groupBy: "department" | "costCenter" = viewBy === "cost-center" ? "costCenter" : "department";
  const distributionUnitLabel = groupBy === "costCenter" ? "Cost Center" : "Department";
  const rankedBarValueFormat = (value: number) =>
    metric === "opportunity" ? formatCurrency(value, { compact: true }) : formatCount(value, { compact: true });

  const utilizationSection = (
        <Section className={styles.utilizationCard} hotspotId="utilization-status">
          <p className={styles.summaryCardTitle}>Utilization Status</p>
          <BarChart
            total={licensesPurchasedCount}
            segments={[
              { value: activeCount, color: "var(--xops-status-success-solid)" },
              { value: inactiveCount, color: "var(--xops-status-warning-solid)" },
            ]}
          />
          <Legend
            items={[
              {
                label: "Active",
                value: activeValue,
                meta: activePercent,
                color: "var(--xops-status-success-solid)",
                tooltip: activeTooltip,
              },
              {
                label: "Inactive",
                value: inactiveValue,
                meta: inactivePercent,
                color: "var(--xops-status-warning-solid)",
                tooltip: inactiveTooltip,
              },
              {
                label: "Unassigned",
                value: unassignedLicensesValue,
                meta: unassignedLicensesPercent,
                color: "var(--xops-grey-500)",
                tooltip: unassignedTooltip,
              },
            ]}
          />
          <div className={styles.unusedLicensesRow} data-hotspot="reclaimable-total">
            <p className={styles.unusedLicensesLabel}>Unused Licenses (Inactive + Unassigned)</p>
            <div className={styles.unusedLicensesValueGroup}>
              <span className={styles.unusedLicensesValue}>{unusedLicensesValue}</span>
              <span className={styles.unusedLicensesMeta}>{unusedLicensesPercent}</span>
            </div>
          </div>
        </Section>
  );

  return (
    <SectionStack className={styles.profile}>
      {!distributionOnly && !utilizationOnly && (
      <Section className={styles.headerSection}>
        <div className={styles.appHeader}>
          <div className={styles.identity}>
            <LogoTile src={logo} alt={name} size="large" />
            <div className={styles.identityText} data-hotspot="vendor-contact">
              <p className={styles.name} title={name}>
                {name}
              </p>
              {/* fullName (publisher) intentionally hidden for now — kept wired for a future re-enable */}
              <div className={styles.metaRow}>
                <span className={styles.metaText}>Vendor: {vendor}</span>
                <span className={styles.metaItem}>
                  <Icon name="id_card" color="var(--xops-text-secondary)" className={styles.metaIcon} />
                  <a href={`mailto:${vendorContactEmail}`} className={styles.contactLink}>
                    {vendorContactName}
                  </a>
                </span>
              </div>
            </div>
          </div>
          <div className={styles.renewalStat} data-hotspot="renewal">
            <Stat
              label="Renewal"
              icon
              value={renewalDate}
              tag={{ status: renewalStatus, label: renewalLabel }}
              valueSize="small"
              spaceBetween
              tooltip={renewalTooltip}
            />
          </div>
        </div>
        {assignedIsOverAssigned && (
          <Banner
            status="danger"
            icon="warning"
            title={`${excessAssignedLabel} Licenses Over-Assigned`}
            description={
              <>
                Over-assigned licenses are included within <BannerEmphasis>Active</BannerEmphasis> and{" "}
                <BannerEmphasis>Inactive</BannerEmphasis> license counts.
              </>
            }
          />
        )}
        {/* Hidden until all 40 authored descriptions are in */}
        {/* <p className={styles.description}>{description}</p> */}
      </Section>
      )}
      <SectionStack className={styles.content}>
        {!distributionOnly && (
        <>
        {!utilizationOnly && (
        <>
        <Section hotspotId="opportunity-summary">
          <MagicSurface className={styles.summaryCard}>
            <div className={styles.summaryCardContent}>
              <div className={styles.summaryCardHeader}>
                <div className={styles.summaryCardTitleRow}>
                  <p className={styles.summaryCardTitle}>Total Unused Cost</p>
                  <Tooltip {...opportunityTooltip}>
                    <Icon name="InfoCircle" color="var(--xops-text-secondary)" className={styles.summaryCardIcon} />
                  </Tooltip>
                </div>
                <p className={styles.summaryCardValue}>{opportunityTotal}</p>
              </div>
              <div className={styles.summaryCardTiles} data-hotspot="opportunity-breakdown">
                <Stat
                  label="Inactive Cost"
                  value={inactiveWasteAmount}
                  meta={inactiveWastePercent}
                  surface="white"
                />
                <Stat
                  label="Unassigned Cost"
                  value={unassignedWasteAmount}
                  meta={unassignedWastePercent}
                  surface="white"
                />
              </div>
            </div>
          </MagicSurface>
        </Section>
        <Section className={styles.licensesCard} hotspotId="licenses-purchased">
          <div className={styles.summaryCardHeader}>
            <p className={styles.summaryCardTitle}>Licenses Purchased</p>
            <p className={styles.summaryCardValue}>{licensesPurchasedTotal}</p>
          </div>
          <div className={styles.summaryCardTiles} data-hotspot="status-tags">
            <Stat
              label="Assigned"
              value={assignedValue}
              {...(assignedIsOverAssigned
                ? { tag: { status: "danger" as const, label: assignedPercent } }
                : { meta: assignedPercent })}
              tooltip={assignedTooltip}
            />
            <Stat
              label="Unassigned"
              value={unassignedLicensesValue}
              meta={unassignedLicensesPercent}
              tooltip={unassignedTooltip}
            />
            <Stat
              label="Utilization Rate"
              value={utilizationRateValue}
              tag={{ status: utilizationRateStatus, label: utilizationRateLabel }}
              tooltip={utilizationTooltip}
            />
          </div>
        </Section>
        </>
        )}
        {utilizationSection}
        </>
        )}
        {distributionOnly && utilizationPeek && (
          <UtilizationPeek>{utilizationSection}</UtilizationPeek>
        )}
        {!hideDistribution && !utilizationOnly && (
        <Section className={styles.detailContainer}>
          <div className={styles.detailHeader}>
            <div className={styles.summaryCardTitleRow}>
              <p className={styles.summaryCardTitle}>Inactive License Distribution</p>
              <Tooltip {...distributionTooltip}>
                <Icon name="InfoCircle" color="var(--xops-text-secondary)" className={styles.summaryCardIcon} />
              </Tooltip>
            </div>
            <div className={styles.breakdownOptions}>
              <div className={styles.viewByGroup} data-hotspot="view-by-toggle">
                <span className={styles.breakdownLabel}>View By</span>
                <Dropdown
                  value={viewBy}
                  options={viewByOptions}
                  onChange={onViewByChange}
                  ariaLabel="View by"
                  openDirection="down"
                />
              </div>
              <div className={styles.metricGroup} data-hotspot="metric-toggle">
                <span className={styles.breakdownLabel}>Metric</span>
                <Toggle value={metric} options={metricOptions} onChange={setMetric} ariaLabel="Metric" />
              </div>
            </div>
          </div>
          <div data-hotspot="department-breakdown-chart">
            <Card
              title={`Inactive Licenses by ${distributionUnitLabel}`}
              titleSize="subheading-14"
              headerValue={formatBreakdownTotal(departmentBreakdown)}
            >
              <RankedBarChart
                valueFormat={rankedBarValueFormat}
                rows={departmentBreakdown.map((department, index) => ({
                  label: department.label,
                  value: metric === "count" ? department.count : department.cost,
                  color: departmentChartColors[index % departmentChartColors.length],
                  code: groupBy === "costCenter" ? department.id : undefined,
                  tooltip: {
                    rows: [
                      { label: "Inactive Licenses", value: formatCount(department.count, { compact: true }) },
                      {
                        label: "% of Total Inactive",
                        value: formatSharePercent(department.count, departmentBreakdown),
                      },
                    ],
                    opportunity: { label: "Inactive Cost", value: formatCurrency(department.cost, { compact: true }) },
                    action: {
                      label: "View Inactive Employees",
                      icon: <Icon name="person" color="var(--xops-text-secondary)" />,
                      onClick: () =>
                        onViewInactiveEmployees?.({
                          unitId: department.id,
                          unitLabel: distributionUnitLabel,
                          unitValue: department.label,
                          metricValue: formatCount(department.count, { compact: true }),
                          metricPercent: formatSharePercent(department.count, departmentBreakdown),
                          opportunityValue: formatCurrency(department.cost, { compact: true }),
                          groupBy,
                        }),
                    },
                  },
                }))}
              />
            </Card>
          </div>
          <div data-hotspot="terminated-breakdown-chart">
            <Card
              title={`Licenses Assigned to Terminated Employees by ${distributionUnitLabel}`}
              titleSize="subheading-14"
              headerValue={formatBreakdownTotal(terminatedEmployeesBreakdown)}
            >
              <RankedBarChart
                valueFormat={rankedBarValueFormat}
                rows={terminatedEmployeesBreakdown.map((department, index) => ({
                  label: department.label,
                  value: metric === "count" ? department.count : department.cost,
                  color: departmentChartColors[index % departmentChartColors.length],
                  code: groupBy === "costCenter" ? department.id : undefined,
                  tooltip: {
                    rows: [
                      { label: "Terminated Employees", value: formatCount(department.count, { compact: true }) },
                      {
                        label: "% of Total Terminated",
                        value: formatSharePercent(department.count, terminatedEmployeesBreakdown),
                      },
                    ],
                    opportunity: { label: "Terminated Cost", value: formatCurrency(department.cost, { compact: true }) },
                    action: {
                      label: "View Terminated Employees",
                      icon: <Icon name="person" color="var(--xops-text-secondary)" />,
                      onClick: () =>
                        onViewTerminatedEmployees?.({
                          unitId: department.id,
                          unitLabel: distributionUnitLabel,
                          unitValue: department.label,
                          metricValue: formatCount(department.count, { compact: true }),
                          metricPercent: formatSharePercent(department.count, terminatedEmployeesBreakdown),
                          opportunityValue: formatCurrency(department.cost, { compact: true }),
                          groupBy,
                        }),
                    },
                  },
                }))}
              />
            </Card>
          </div>
        </Section>
        )}
      </SectionStack>
    </SectionStack>
  );
}

export default SoftwareProfile;
