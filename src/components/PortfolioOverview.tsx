import type { UseCase } from "../data/types";
import {
  formatDurationSec,
  parseManualBaselineSec,
} from "../utils/duration";
import { DonutChart } from "./charts";

const CRIT_BUCKETS: Array<{ match: RegExp; name: string; color: string }> = [
  { match: /critical/i, name: "Critical", color: "#ef4444" },
  { match: /very\s*high/i, name: "Very High", color: "#f97316" },
  { match: /high/i, name: "High", color: "#f59e0b" },
  { match: /medium/i, name: "Medium", color: "#eab308" },
  { match: /low/i, name: "Low / Low–Med", color: "#10b981" },
];

const DEPLOY_BUCKETS: Array<{ match: RegExp; name: string; color: string }> = [
  { match: /on-?prem|sap/i, name: "On-prem / SAP", color: "#ef4444" },
  { match: /private/i, name: "Private cloud / VNet", color: "#a78bfa" },
  { match: /isolated/i, name: "Isolated cloud", color: "#22d3ee" },
  { match: /saas/i, name: "SaaS", color: "#10b981" },
  { match: /cloud/i, name: "Cloud", color: "#3b82f6" },
];

function bucket<T extends { match: RegExp; name: string; color: string }>(
  value: string,
  buckets: T[],
): T | undefined {
  return buckets.find((b) => b.match.test(value));
}

export function PortfolioOverview({ useCases }: { useCases: UseCase[] }) {
  // Aggregate manual-baseline hours saved across the portfolio
  const totalSavedSec = useCases.reduce(
    (s, uc) => s + (parseManualBaselineSec(uc.timeSaved) ?? 0),
    0,
  );

  // Criticality donut
  const critCounts: Record<string, { count: number; color: string }> = {};
  for (const uc of useCases) {
    const b = bucket(uc.riskLevel, CRIT_BUCKETS);
    const key = b?.name ?? uc.riskLevel;
    const color = b?.color ?? "#94a3b8";
    if (!critCounts[key]) critCounts[key] = { count: 0, color };
    critCounts[key].count += 1;
  }
  const critData = Object.entries(critCounts).map(([name, { count, color }]) => ({
    name,
    value: count,
    color,
  }));

  // Deployment donut
  const deployCounts: Record<string, { count: number; color: string }> = {};
  for (const uc of useCases) {
    const b = bucket(uc.deployment, DEPLOY_BUCKETS);
    const key = b?.name ?? uc.deployment;
    const color = b?.color ?? "#94a3b8";
    if (!deployCounts[key]) deployCounts[key] = { count: 0, color };
    deployCounts[key].count += 1;
  }
  const deployData = Object.entries(deployCounts).map(
    ([name, { count, color }]) => ({ name, value: count, color }),
  );

  // Workflow steps + scenarios totals
  const totalSteps = useCases.reduce((s, uc) => s + uc.workflow.length, 0);
  const totalScenarios = useCases.reduce(
    (s, uc) => s + (uc.scenarios?.length ?? 0),
    0,
  );
  const totalScenarioSteps = useCases.reduce(
    (s, uc) =>
      s +
      (uc.scenarios?.reduce((ss, sc) => ss + sc.workflow.length, 0) ?? 0),
    0,
  );

  // Domain donut
  const domainCounts: Record<string, number> = {};
  for (const uc of useCases) {
    domainCounts[uc.domain] = (domainCounts[uc.domain] ?? 0) + 1;
  }
  const domainData = Object.entries(domainCounts).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <section className="rounded-2xl border border-border bg-panel p-6 mb-8">
      <div className="flex items-end justify-between flex-wrap gap-3 mb-5">
        <div>
          <h2 className="text-lg font-semibold text-white">Portfolio at a glance</h2>
          <p className="text-xs text-muted mt-1">
            Aggregated automatically from the use-case data
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <Stat label="Use cases" value={String(useCases.length)} />
        <Stat
          label="Total time saved"
          value={formatDurationSec(totalSavedSec)}
          tone="good"
          sub="approx. manual baseline"
        />
        <Stat
          label="Workflow steps modelled"
          value={String(totalSteps)}
          sub={`+ ${totalScenarioSteps} scenario steps`}
        />
        <Stat
          label="Adversarial scenarios"
          value={String(totalScenarios)}
          tone="warn"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <div className="text-[10px] uppercase tracking-wider text-muted mb-1">
            Criticality mix
          </div>
          <DonutChart data={critData} unit="" />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-muted mb-1">
            Deployment posture
          </div>
          <DonutChart data={deployData} unit="" />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-muted mb-1">
            Domain coverage
          </div>
          <DonutChart data={domainData} unit="" />
        </div>
      </div>

    </section>
  );
}

function Stat({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub?: string;
  tone?: "good" | "warn" | "bad";
}) {
  const toneText =
    tone === "good"
      ? "text-emerald-300"
      : tone === "warn"
        ? "text-amber-300"
        : tone === "bad"
          ? "text-rose-300"
          : "text-white";
  return (
    <div className="rounded-xl border border-border-soft bg-panel-2 p-4">
      <div className="text-[10px] uppercase tracking-wider text-muted">
        {label}
      </div>
      <div className={`text-2xl font-semibold mt-1 ${toneText}`}>{value}</div>
      {sub && <div className="text-xs text-muted mt-0.5">{sub}</div>}
    </div>
  );
}
