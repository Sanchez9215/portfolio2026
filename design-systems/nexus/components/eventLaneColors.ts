// Swim-lane colors, shared by the EventLog (and later the orchestration graph) — keyed by the
// kind of work, not by position, so the same color means the same thing on every request.
// Offboarding runbooks reuse their onboarding counterpart's domain (and so its color).
// Chart-palette tokens, confirmed.
import type { RunbookDomain } from "../data/requests/types";

export const EMPLOYEE_LANE_COLOR = "var(--nexus-brand-primary)";

export const DOMAIN_LANE_COLOR: Record<RunbookDomain, string> = {
  device: "var(--nexus-chart-7)",
  badge: "var(--nexus-chart-9)",
  software: "var(--nexus-chart-10)",
  mobile: "var(--nexus-chart-3)",
  email: "var(--nexus-chart-4)",
  "remote-access": "var(--nexus-chart-5)",
  payroll: "var(--nexus-chart-11)",
  training: "var(--nexus-chart-3)",
};
