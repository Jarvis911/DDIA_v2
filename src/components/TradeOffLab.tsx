"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Sliders,
  Sparkles,
  AlertCircle,
  RotateCcw,
} from "lucide-react";
import { LAB_SCENARIOS, type LabScenario } from "@/data/chapter1";
import { LAB_SCENARIOS_VI } from "@/data/chapter1.vi";
import { UI_STRINGS, type Lang } from "@/data/i18n";

type ArchConfig = LabScenario["idealConfig"];

export function TradeOffLab({ lang }: { lang: Lang }) {
  const scenarios = lang === "vi" ? LAB_SCENARIOS_VI : LAB_SCENARIOS;
  const t = UI_STRINGS[lang].lab;

  const [selectedId, setSelectedId] = useState<string>(scenarios[0].id);
  const [config, setConfig] = useState<ArchConfig>({
    workloadSplit: "shared-db",
    dataStrategy: "direct-reads",
    hosting: "cloud-managed",
    topology: "single-node",
  });
  const [showSolution, setShowSolution] = useState(false);

  const scenario = scenarios.find((s) => s.id === selectedId) ?? scenarios[0];

  const handleSelectScenario = (id: string) => {
    setSelectedId(id);
    setShowSolution(false);
  };

  const computeMetrics = (c: ArchConfig) => {
    let simplicity = 95;
    let readLatencyScore = 55;
    let costEfficiency = 85;
    let faultTolerance = 45;
    let analyticsSafety = 40;

    if (c.workloadSplit === "separate-olap") {
      analyticsSafety += 55;
      simplicity -= 18;
      costEfficiency -= 10;
    }
    if (c.dataStrategy === "sor-plus-derived") {
      readLatencyScore += 40;
      simplicity -= 22;
      costEfficiency -= 12;
    }
    if (c.hosting === "self-hosted") {
      simplicity -= 25;
      costEfficiency += scenario.id === "steady-telemetry" ? 20 : -20;
    } else {
      simplicity += 5;
      costEfficiency += scenario.id === "steady-telemetry" ? -28 : 10;
    }
    if (c.topology === "distributed") {
      faultTolerance += 50;
      simplicity -= 28;
      costEfficiency -= 12;
      readLatencyScore += 5;
    }

    const clamp = (n: number) => Math.max(12, Math.min(98, n));
    return [
      { label: t.metrics.simplicity, value: clamp(simplicity), color: "var(--g-blue)" },
      { label: t.metrics.readSpeed, value: clamp(readLatencyScore), color: "var(--g-green)" },
      { label: t.metrics.faultTolerance, value: clamp(faultTolerance), color: "var(--g-purple)" },
      { label: t.metrics.analyticsSafety, value: clamp(analyticsSafety), color: "var(--g-yellow)" },
      { label: t.metrics.costFit, value: clamp(costEfficiency), color: "var(--g-blue)" },
    ];
  };

  const metrics = computeMetrics(config);

  const matchesCount = (
    Object.keys(scenario.idealConfig) as Array<keyof ArchConfig>
  ).filter((k) => config[k] === scenario.idealConfig[k]).length;

  const isPerfectMatch = matchesCount === 4;

  const toggleGroups: Array<{
    key: keyof ArchConfig;
    title: string;
    subtitle: string;
    options: Array<{ value: string; label: string; hint: string }>;
  }> = [
    {
      key: "workloadSplit",
      title: t.groups.workloadSplit.title,
      subtitle: t.groups.workloadSplit.subtitle,
      options: [
        {
          value: "shared-db",
          label: t.groups.workloadSplit.optA,
          hint: t.groups.workloadSplit.hintA,
        },
        {
          value: "separate-olap",
          label: t.groups.workloadSplit.optB,
          hint: t.groups.workloadSplit.hintB,
        },
      ],
    },
    {
      key: "dataStrategy",
      title: t.groups.dataStrategy.title,
      subtitle: t.groups.dataStrategy.subtitle,
      options: [
        {
          value: "direct-reads",
          label: t.groups.dataStrategy.optA,
          hint: t.groups.dataStrategy.hintA,
        },
        {
          value: "sor-plus-derived",
          label: t.groups.dataStrategy.optB,
          hint: t.groups.dataStrategy.hintB,
        },
      ],
    },
    {
      key: "hosting",
      title: t.groups.hosting.title,
      subtitle: t.groups.hosting.subtitle,
      options: [
        {
          value: "cloud-managed",
          label: t.groups.hosting.optA,
          hint: t.groups.hosting.hintA,
        },
        {
          value: "self-hosted",
          label: t.groups.hosting.optB,
          hint: t.groups.hosting.hintB,
        },
      ],
    },
    {
      key: "topology",
      title: t.groups.topology.title,
      subtitle: t.groups.topology.subtitle,
      options: [
        {
          value: "single-node",
          label: t.groups.topology.optA,
          hint: t.groups.topology.hintA,
        },
        {
          value: "distributed",
          label: t.groups.topology.optB,
          hint: t.groups.topology.hintB,
        },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="m3-card p-6 bg-gradient-to-br from-[var(--g-blue-bg)]/55 via-[var(--surface-elevated)] to-[var(--surface-elevated)]">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--g-blue)] text-[var(--g-on-primary)] flex items-center justify-center shrink-0">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              {t.title}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] mt-1">{t.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {scenarios.map((item) => {
          const active = item.id === scenario.id;
          return (
            <button
              key={item.id}
              onClick={() => handleSelectScenario(item.id)}
              className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                active
                  ? "border-[var(--g-blue)] bg-[var(--g-blue-bg)]/50 shadow-sm"
                  : "border-[var(--border-hairline)] bg-[var(--surface-elevated)] hover:border-[var(--border-strong)]"
              }`}
            >
              <div className="font-display font-semibold text-sm text-[var(--text-primary)]">
                {item.name}
              </div>
              <div className="text-xs text-[var(--text-secondary)] mt-1">{item.tagline}</div>
            </button>
          );
        })}
      </div>

      <div className="m3-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--g-blue)]">
            {t.activeChallenge}
          </div>
          <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mt-0.5">
            {scenario.name}
          </h3>
          <p className="text-sm text-[var(--text-secondary)] mt-1">{scenario.description}</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <div className="px-3.5 py-2 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-center">
            <div className="text-[11px] text-[var(--text-muted)]">{t.traffic}</div>
            <div className="font-mono text-xs font-bold text-[var(--text-primary)]">
              {scenario.userLoad}
            </div>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-center">
            <div className="text-[11px] text-[var(--text-muted)]">{t.dataset}</div>
            <div className="font-mono text-xs font-bold text-[var(--text-primary)]">
              {scenario.dataVolume}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-6">
        <div className="space-y-4">
          {toggleGroups.map((group) => (
            <div key={group.key} className="m3-card p-4 sm:p-5">
              <div className="mb-3">
                <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                  {group.title}
                </h4>
                <p className="text-xs text-[var(--text-secondary)]">{group.subtitle}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {group.options.map((opt) => {
                  const selected = config[group.key] === opt.value;
                  const isIdeal =
                    showSolution && scenario.idealConfig[group.key] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() =>
                        setConfig((prev) => ({
                          ...prev,
                          [group.key]: opt.value,
                        }))
                      }
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        selected
                          ? "border-[var(--g-blue)] bg-[var(--g-blue-bg)]/60"
                          : "border-[var(--border-hairline)] bg-[var(--surface-subtle)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[var(--text-primary)]">
                          {opt.label}
                        </span>
                        {isIdeal && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--g-green-bg)] text-[var(--g-green-text)]">
                            {t.idealBadge}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                        {opt.hint}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <div className="m3-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-display text-sm font-bold text-[var(--text-primary)]">
                {t.liveProfile}
              </h4>
              <button
                onClick={() =>
                  setConfig({
                    workloadSplit: "shared-db",
                    dataStrategy: "direct-reads",
                    hosting: "cloud-managed",
                    topology: "single-node",
                  })
                }
                className="text-xs text-[var(--text-secondary)] hover:text-[var(--g-blue)] flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> {t.reset}
              </button>
            </div>

            <div className="space-y-3.5">
              {metrics.map((m) => (
                <div key={m.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium text-[var(--text-primary)]">{m.label}</span>
                    <span className="font-mono text-[var(--text-secondary)]">{m.value}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[var(--surface-container)] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${m.value}%`, backgroundColor: m.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`m3-card p-5 border-2 transition-colors ${
              isPerfectMatch
                ? "border-[var(--g-green)] bg-[var(--g-green-bg)]/40"
                : "border-[var(--border-hairline)]"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 text-[var(--text-primary)]">
                {isPerfectMatch ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[var(--g-green)]" />
                    {t.architectMatch} ({matchesCount}/4)
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 text-[var(--g-blue)]" />
                    {t.currentFit} {matchesCount}/4 {t.decisionsUnit}
                  </>
                )}
              </span>
              <button
                onClick={() => setShowSolution((s) => !s)}
                className="text-xs font-semibold text-[var(--g-blue)] hover:underline cursor-pointer"
              >
                {showSolution ? t.hideAnswer : t.revealAnswer}
              </button>
            </div>

            {isPerfectMatch || showSolution ? (
              <div className="mt-2 space-y-3">
                <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                  {scenario.idealReasoning}
                </p>
                {!isPerfectMatch && (
                  <button
                    onClick={() => setConfig(scenario.idealConfig)}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[var(--g-blue)] text-[var(--g-on-primary)] hover:bg-[var(--g-blue-hover)] cursor-pointer flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" /> {t.applyRecommended}
                  </button>
                )}
              </div>
            ) : (
              <p className="text-xs text-[var(--text-secondary)]">
                {t.hintPrefix} <strong>{scenario.name}</strong>, {t.hintSuffix}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
