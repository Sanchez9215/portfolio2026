// Scoped view of the dataset — Region / Business Unit / Department / Cost Center filters.
//
// Returns a smaller Dataset, so every existing metric (productSummaries, orgTotals,
// complianceTotals, ...) works on a slice with no changes. With no filter set it returns
// the original dataset object untouched, so unfiltered screens are exactly as before.
//
// Rules (see xops PLAN.md 22):
//   - people-linked rows (assignments, activity, installs) stay only when their employee is in scope
//   - installs with no owner get a made-up, fixed owner (prototype), so they follow filters too;
//     usage-billed (consumption) products have no people, so they only count unfiltered
//   - purchased seats and spend are split by each product's share of assignments ("allocated")
//   - an evaluation belongs to a requester; open-source users scale by the in-scope share

import type { Dataset, HrRow, ProcurementRow } from "./types";
import { createRng, hashString } from "./generate";

export const ALL = "all";

// Keeps only the named publishers' products (purchased, in evaluation, open source).
// No list returns the original dataset untouched.
export function publisherDataset(ds: Dataset, publishers?: readonly string[]): Dataset {
  if (!publishers) return ds;
  const keep = (row: { publisher: string }) => publishers.includes(row.publisher);
  const skus = new Set(ds.catalog.filter(keep).map((p) => p.sku));
  return {
    ...ds,
    procurement: ds.procurement.filter((p) => skus.has(p.productSku)),
    evaluation: ds.evaluation.filter(keep),
    openSource: ds.openSource.filter(keep),
  };
}

export type Scope = {
  region: string; // region code
  businessUnit: string; // parentOrg name
  department: string; // departmentId
  costCenter: string; // cost-center code
};

export const NO_SCOPE: Scope = { region: ALL, businessUnit: ALL, department: ALL, costCenter: ALL };

export const isScoped = (s: Scope) =>
  s.region !== ALL || s.businessUnit !== ALL || s.department !== ALL || s.costCenter !== ALL;

export type ScopeOption = { value: string; label: string };

export interface ScopeOptions {
  regions: ScopeOption[];
  businessUnits: ScopeOption[];
  departments: ScopeOption[];
  costCenters: ScopeOption[];
}

// Org filters depend on each other (business unit → department → cost center): each list
// only offers what the picks above it allow. Region is geography, so it stands alone.
export function scopeOptions(ds: Dataset, scope: Scope): ScopeOptions {
  const { regions, departments, costCenters } = ds.config;
  const businessUnitNames = Array.from(new Set(departments.map((d) => d.parentOrg)));

  const deptChoices = departments.filter((d) => scope.businessUnit === ALL || d.parentOrg === scope.businessUnit);
  const deptIds = new Set(deptChoices.map((d) => d.departmentId));
  const ccChoices = costCenters.filter((c) =>
    scope.department !== ALL ? c.departmentId === scope.department : deptIds.has(c.departmentId),
  );

  return {
    regions: [{ value: ALL, label: "Global" }, ...regions.map((r) => ({ value: r.code, label: r.code }))],
    businessUnits: [{ value: ALL, label: "All" }, ...businessUnitNames.map((n) => ({ value: n, label: n }))],
    departments: [{ value: ALL, label: "All" }, ...deptChoices.map((d) => ({ value: d.departmentId, label: d.departmentName }))],
    costCenters: [{ value: ALL, label: "All" }, ...ccChoices.map((c) => ({ value: c.code, label: c.name }))],
  };
}

// Picking a parent clears any child pick that no longer fits under it.
export function normalizeScope(ds: Dataset, scope: Scope): Scope {
  const next = { ...scope };
  const options = scopeOptions(ds, next);
  if (!options.departments.some((o) => o.value === next.department)) next.department = ALL;
  const afterDept = scopeOptions(ds, next);
  if (!afterDept.costCenters.some((o) => o.value === next.costCenter)) next.costCenter = ALL;
  return next;
}

const cache = new WeakMap<Dataset, Map<string, Dataset>>();

export function scopedDataset(ds: Dataset, scope: Scope): Dataset {
  if (!isScoped(scope)) return ds;
  const key = [scope.region, scope.businessUnit, scope.department, scope.costCenter].join("|");
  let perDataset = cache.get(ds);
  if (!perDataset) cache.set(ds, (perDataset = new Map()));
  const hit = perDataset.get(key);
  if (hit) return hit;
  const built = build(ds, scope);
  perDataset.set(key, built);
  return built;
}

function build(ds: Dataset, scope: Scope): Dataset {
  const parentOrg = new Map(ds.config.departments.map((d) => [d.departmentId, d.parentOrg]));
  const inScope = (e: HrRow) =>
    (scope.region === ALL || e.region === scope.region) &&
    (scope.businessUnit === ALL || parentOrg.get(e.department) === scope.businessUnit) &&
    (scope.department === ALL || e.department === scope.department) &&
    (scope.costCenter === ALL || e.costCenter === scope.costCenter);

  // Each product's relevant population: its affinity departments, else everyone.
  const catalogBySku = new Map(ds.catalog.map((c) => [c.sku, c]));
  const poolCache = new Map<string, HrRow[]>();
  const poolFor = (sku: string) => {
    let pool = poolCache.get(sku);
    if (!pool) {
      const affinity = catalogBySku.get(sku)?.affinity;
      const filtered = affinity && affinity.length > 0 ? ds.hr.filter((e) => affinity.includes(e.department)) : ds.hr;
      poolCache.set(sku, (pool = filtered.length > 0 ? filtered : ds.hr));
    }
    return pool;
  };

  const hr = ds.hr.filter(inScope);
  const emails = new Set(hr.map((e) => e.email));

  const publisher = ds.publisher.filter((a) => emails.has(a.userPrincipalName));
  const identity = ds.identity.filter((r) => emails.has(r.userEmail));
  // Owner-less installs: a made-up, fixed owner from the product's population.
  const discovery = ds.discovery.filter((r) => {
    const owner = r.assignedUserEmail ?? createRng(hashString(r.deviceId)).pick(poolFor(r.productSku)).email;
    return emails.has(owner);
  });

  // Purchased seats and spend: split by each product's share of assignments.
  const countBySku = (rows: { skuPartNumber: string }[]) => {
    const m = new Map<string, number>();
    for (const r of rows) m.set(r.skuPartNumber, (m.get(r.skuPartNumber) ?? 0) + 1);
    return m;
  };
  const totalAssigned = countBySku(ds.publisher);
  const scopedAssigned = countBySku(publisher);

  const procurement: ProcurementRow[] = [];
  for (const p of ds.procurement) {
    if (p.quantity <= 0) continue; // usage-billed: no people attached
    const total = totalAssigned.get(p.productSku) ?? 0;
    const mine = scopedAssigned.get(p.productSku) ?? 0;
    if (total === 0 || mine === 0) continue;
    const share = mine / total;
    const scale = (n: number | undefined) => (n === undefined ? undefined : Math.round(n * share));
    procurement.push({
      ...p,
      quantity: Math.max(1, Math.round(p.quantity * share)),
      annualCost: Math.round(p.annualCost * share),
      acquisitionCost: scale(p.acquisitionCost),
      annualMaintenance: scale(p.annualMaintenance),
      totalContractValue: Math.round(p.totalContractValue * share),
    });
  }

  // An evaluation has no people yet, so it gets one deterministic requester from its pool.
  const evaluation = ds.evaluation.filter((e) => {
    const pool = poolFor(e.productSku);
    const requester = createRng(hashString(e.productSku + "|requester")).pick(pool);
    return inScope(requester);
  });

  // Open-source users have no per-person rows; scale by the in-scope share of the pool.
  const openSource = ds.openSource
    .map((o) => {
      const pool = poolFor(o.sku);
      const share = pool.filter(inScope).length / pool.length;
      return { ...o, users: Math.round(o.users * share) };
    })
    .filter((o) => o.users > 0);

  return { ...ds, employeeCount: hr.length, hr, publisher, identity, discovery, procurement, evaluation, openSource };
}
