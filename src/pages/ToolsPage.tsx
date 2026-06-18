import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCases } from "../data/useCases";

interface ToolEntry {
  name: string;
  ucCount: number;
  stepCount: number;
  scenarioStepCount: number;
  useCases: Array<{ id: string; title: string }>;
}

export default function ToolsPage() {
  const tools = useMemo<ToolEntry[]>(() => {
    const map = new Map<string, ToolEntry>();
    for (const uc of useCases) {
      // Top-level "tools" list
      for (const t of uc.tools) {
        if (!map.has(t)) {
          map.set(t, {
            name: t,
            ucCount: 0,
            stepCount: 0,
            scenarioStepCount: 0,
            useCases: [],
          });
        }
        const e = map.get(t)!;
        if (!e.useCases.some((u) => u.id === uc.id)) {
          e.useCases.push({ id: uc.id, title: uc.title });
          e.ucCount += 1;
        }
      }
      // Tools mentioned inside step.tool
      for (const step of uc.workflow) {
        const t = step.tool;
        if (!t) continue;
        if (!map.has(t)) {
          map.set(t, {
            name: t,
            ucCount: 1,
            stepCount: 0,
            scenarioStepCount: 0,
            useCases: [{ id: uc.id, title: uc.title }],
          });
        }
        map.get(t)!.stepCount += 1;
      }
      for (const sc of uc.scenarios ?? []) {
        for (const step of sc.workflow) {
          const t = step.tool;
          if (!t) continue;
          if (!map.has(t)) {
            map.set(t, {
              name: t,
              ucCount: 1,
              stepCount: 0,
              scenarioStepCount: 0,
              useCases: [{ id: uc.id, title: uc.title }],
            });
          }
          map.get(t)!.scenarioStepCount += 1;
        }
      }
    }
    return Array.from(map.values()).sort(
      (a, b) =>
        b.ucCount - a.ucCount ||
        b.stepCount + b.scenarioStepCount - (a.stepCount + a.scenarioStepCount),
    );
  }, []);

  const [query, setQuery] = useState("");

  const filtered = query
    ? tools.filter((t) => t.name.toLowerCase().includes(query.toLowerCase()))
    : tools;

  return (
    <div className="space-y-6">
      <header>
        <Link to="/" className="text-muted hover:text-white text-sm">
          ← Back to overview
        </Link>
        <h1 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight mt-2">
          Tool catalogue
        </h1>
        <p className="text-sm text-muted mt-2 max-w-3xl">
          Every AI platform / data tool referenced across the simulation, with
          a count of use cases and workflow steps that depend on it (default +
          adversarial scenarios).
        </p>
      </header>

      <input
        type="text"
        placeholder={`Filter ${tools.length} tools…`}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full max-w-md rounded-lg border border-border bg-panel-2 px-3 py-2 text-sm placeholder:text-muted focus:outline-none focus:border-accent"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((t) => (
          <div
            key={t.name}
            className="rounded-xl border border-border bg-panel p-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="font-semibold text-white">{t.name}</div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-accent/40 bg-accent/15 text-accent-2">
                {t.ucCount} UC
              </span>
            </div>
            <div className="flex gap-3 mt-2 text-xs text-muted">
              <span>
                <span className="text-white">{t.stepCount}</span> default steps
              </span>
              <span>
                <span className="text-white">{t.scenarioStepCount}</span>{" "}
                scenario steps
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1">
              {t.useCases.map((u) => (
                <Link
                  key={u.id}
                  to={`/uc/${u.id}`}
                  className="text-[10px] font-mono rounded border border-border-soft bg-panel-2 hover:bg-panel-2/80 px-1.5 py-0.5 text-muted hover:text-white"
                  title={u.title}
                >
                  {u.id}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center text-muted text-sm py-12">
          No tool matches "{query}".
        </div>
      )}
    </div>
  );
}
