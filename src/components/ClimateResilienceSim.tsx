"use client";

import { T, useLang } from "./lang";
import type { Bi } from "./lang";
import { useState, useEffect, useRef, useMemo } from "react";
import { CLIMATE_SHOCKS, type ClimateShock } from "./content";

// ── types ────────────────────────────────────────────────────────────────────
type Mode = "manual" | "season";
type SeasonEvent = { field: number; cea: number; shockKey: string; t: number };

// ── helpers ──────────────────────────────────────────────────────────────────
function clamp(v: number, lo = 0, hi = 100) {
  return Math.max(lo, Math.min(hi, v));
}

function yieldColor(pct: number): string {
  if (pct >= 80) return "#37e08a";   // leaf-green — healthy
  if (pct >= 55) return "#f5b329";   // solar-gold — stressed
  if (pct >= 30) return "#ff8c42";   // amber — critical
  return "#ff3a4e";                  // red — collapse
}

// ── sub-components ───────────────────────────────────────────────────────────
function YieldGauge({
  pct,
  label,
  sublabel,
  accent,
  shake,
}: {
  pct: number;
  label: Bi;
  sublabel: Bi;
  accent: string;
  shake: boolean;
}) {
  const displayColor = accent === "#f5b329" ? yieldColor(pct) : "#37e08a";
  const barColor = accent === "#f5b329" ? yieldColor(pct) : "#37e08a";

  return (
    <div
      className={`flex flex-col items-center gap-3 flex-1 min-w-0 transition-all duration-300${shake ? " animate-shake" : ""}`}
      style={{ animation: shake ? "shake 0.4s ease" : undefined }}
    >
      {/* label */}
      <div className="text-center">
        <div className="label-mono text-[0.65rem] tracking-widest mb-0.5" style={{ color: accent }}>
          <T v={label} />
        </div>
        <div className="text-ghost-500 text-[0.6rem]">
          <T v={sublabel} />
        </div>
      </div>

      {/* vertical bar gauge */}
      <div className="relative w-20 h-56 rounded-xl overflow-hidden border border-ghost-700/40 bg-ink-900">
        {/* glow track */}
        <div
          className="absolute inset-0 opacity-10 rounded-xl"
          style={{ background: `linear-gradient(to bottom, ${barColor}44, transparent)` }}
        />
        {/* fill */}
        <div
          className="absolute bottom-0 left-0 right-0 rounded-xl transition-all duration-700 ease-out"
          style={{
            height: `${pct}%`,
            background: `linear-gradient(to top, ${barColor}, ${barColor}99)`,
            boxShadow: `0 0 24px ${barColor}66`,
          }}
        />
        {/* tick lines */}
        {[25, 50, 75].map((t) => (
          <div
            key={t}
            className="absolute left-0 right-0 border-t border-ghost-700/30"
            style={{ bottom: `${t}%` }}
          />
        ))}
      </div>

      {/* big % readout */}
      <div
        className="mono tnum text-4xl font-bold tabular-nums transition-all duration-700"
        style={{ color: displayColor, textShadow: `0 0 20px ${displayColor}88` }}
      >
        {Math.round(pct)}
        <span className="text-xl font-normal opacity-60">%</span>
      </div>

      {/* yield label */}
      <div className="label-mono text-[0.6rem] text-ghost-500">
        <T v={{ en: "yield remaining", zh: "剩余产量" }} />
      </div>
    </div>
  );
}

// ── tiny SVG timeline ─────────────────────────────────────────────────────────
function SeasonTimeline({ events }: { events: SeasonEvent[] }) {
  const W = 320;
  const H = 100;
  const maxEvents = 12;
  const pad = { l: 28, r: 10, t: 10, b: 22 };
  const innerW = W - pad.l - pad.r;
  const innerH = H - pad.t - pad.b;

  if (events.length < 2) {
    return (
      <div className="flex items-center justify-center h-24 text-ghost-600 text-xs">
        <T v={{ en: "Awaiting season events…", zh: "等待季节事件…" }} />
      </div>
    );
  }

  const pts = events.slice(-maxEvents);
  const n = pts.length;

  const xOf = (i: number) => pad.l + (i / Math.max(n - 1, 1)) * innerW;
  const yOf = (v: number) => pad.t + (1 - v / 100) * innerH;

  const fieldPath = pts
    .map((e, i) => `${i === 0 ? "M" : "L"}${xOf(i).toFixed(1)},${yOf(e.field).toFixed(1)}`)
    .join(" ");

  const ceaPath = pts
    .map((e, i) => `${i === 0 ? "M" : "L"}${xOf(i).toFixed(1)},${yOf(e.cea).toFixed(1)}`)
    .join(" ");

  // y-axis ticks
  const ticks = [0, 50, 100];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      style={{ maxWidth: W, height: H }}
      aria-label="Season yield timeline"
    >
      {/* grid */}
      {ticks.map((tk) => (
        <g key={tk}>
          <line
            x1={pad.l}
            x2={W - pad.r}
            y1={yOf(tk)}
            y2={yOf(tk)}
            stroke="#ffffff10"
            strokeWidth="1"
          />
          <text x={pad.l - 4} y={yOf(tk) + 3.5} textAnchor="end" fontSize="7" fill="#6b7280">
            {tk}
          </text>
        </g>
      ))}

      {/* field line */}
      <path
        d={fieldPath}
        fill="none"
        stroke="#f5b329"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
        opacity="0.85"
      />
      {/* cea line */}
      <path
        d={ceaPath}
        fill="none"
        stroke="#37e08a"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* dots */}
      {pts.map((e, i) => (
        <g key={i}>
          <circle cx={xOf(i)} cy={yOf(e.field)} r="2.5" fill="#f5b329" opacity="0.9" />
          <circle cx={xOf(i)} cy={yOf(e.cea)} r="2.5" fill="#37e08a" opacity="0.9" />
        </g>
      ))}

      {/* legend */}
      <g transform={`translate(${pad.l}, ${H - 6})`}>
        <rect width="8" height="3" fill="#f5b329" rx="1" />
        <text x="10" y="3" fontSize="6" fill="#9ca3af">
          Field 露天
        </text>
        <rect x="55" width="8" height="3" fill="#37e08a" rx="1" />
        <text x="65" y="3" fontSize="6" fill="#9ca3af">
          CEA 受控
        </text>
      </g>
    </svg>
  );
}

// ── verdict logic ─────────────────────────────────────────────────────────────
function verdictText(fieldPct: number, ceaPct: number): Bi {
  const diff = ceaPct - fieldPct;
  if (diff >= 70)
    return {
      en: "The field shares one sky — and that sky just turned hostile. The sealed farm has no sky at all.",
      zh: "露天田地共享同一片天空——而那片天空刚刚变得敌意凛然。密封农场没有天空。",
    };
  if (diff >= 40)
    return {
      en: "Weather is a setting inside; outside, it is still a sovereign.",
      zh: "在内部，天气是一项设置；在外部，它依然是一个主权者。",
    };
  if (diff >= 15)
    return {
      en: "The field absorbs the blow; the sealed farm barely notices.",
      zh: "田地承受这一击；密封农场几乎浑然未觉。",
    };
  return {
    en: "All systems nominal — select a shock to stress-test the contrast.",
    zh: "所有系统运行正常——请选择一种冲击，以压力测试这一对比。",
  };
}

// ── main component ────────────────────────────────────────────────────────────
export default function ClimateResilienceSim() {
  const { lang } = useLang();

  // mode
  const [mode, setMode] = useState<Mode>("manual");

  // manual mode state
  const [activeShock, setActiveShock] = useState<ClimateShock | null>(null);
  const [intensity, setIntensity] = useState(70);
  const [fieldYield, setFieldYield] = useState(100);
  const [ceaYield, setCeaYield] = useState(100);
  const [shaking, setShaking] = useState(false);

  // season mode state
  const [running, setRunning] = useState(false);
  const [seasonEvents, setSeasonEvents] = useState<SeasonEvent[]>([]);
  const [seasonField, setSeasonField] = useState(100);
  const [seasonCea, setSeasonCea] = useState(100);
  const [seasonCount, setSeasonCount] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const MAX_EVENTS = 10;

  // ── manual mode: compute on shock/intensity change ────────────────────────
  useEffect(() => {
    if (mode !== "manual") return;
    if (!activeShock) {
      setFieldYield(100);
      setCeaYield(100);
      return;
    }
    const fi = clamp(100 - activeShock.fieldImpact * (intensity / 100));
    const ci = clamp(100 - activeShock.ceaImpact * (intensity / 100));
    setFieldYield(fi);
    setCeaYield(ci);

    // shake when field drops hard
    if (fi < 50) {
      setShaking(true);
      const t = setTimeout(() => setShaking(false), 500);
      return () => clearTimeout(t);
    }
  }, [activeShock, intensity, mode]);

  // ── season mode: interval ─────────────────────────────────────────────────
  useEffect(() => {
    if (mode !== "season" || !running) return;

    intervalRef.current = setInterval(() => {
      setSeasonCount((prev) => {
        const next = prev + 1;
        if (next >= MAX_EVENTS) {
          setRunning(false);
        }

        // pick random shock + intensity
        const shock = CLIMATE_SHOCKS[Math.floor(Math.random() * CLIMATE_SHOCKS.length)];
        const rnd = 30 + Math.random() * 70; // 30–100%

        setSeasonField((f) => {
          const newF = clamp(f - shock.fieldImpact * (rnd / 100) * 0.45);
          setSeasonCea((c) => {
            const newC = clamp(c - shock.ceaImpact * (rnd / 100) * 0.45);
            setSeasonEvents((evs) => [
              ...evs,
              { field: newF, cea: newC, shockKey: shock.key, t: Date.now() },
            ]);
            return newC;
          });
          return newF;
        });

        return next;
      });
    }, 1200);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [mode, running]);

  // ── reset season ──────────────────────────────────────────────────────────
  function resetSeason() {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setRunning(false);
    setSeasonEvents([]);
    setSeasonField(100);
    setSeasonCea(100);
    setSeasonCount(0);
  }

  // cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // ── derived display values ────────────────────────────────────────────────
  const displayField = mode === "season" ? seasonField : fieldYield;
  const displayCea = mode === "season" ? seasonCea : ceaYield;
  const verdict = useMemo(() => verdictText(displayField, displayCea), [displayField, displayCea]);

  const shakeField = shaking && mode === "manual" && displayField < 50;

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          15% { transform: translateX(-4px) rotate(-1deg); }
          30% { transform: translateX(4px) rotate(1deg); }
          45% { transform: translateX(-3px); }
          60% { transform: translateX(3px); }
          75% { transform: translateX(-2px); }
          90% { transform: translateX(2px); }
        }
        .animate-shake {
          animation: shake 0.45s ease;
        }
        input[type="range"].slider-leaf {
          accent-color: #37e08a;
        }
      `}</style>

      {/* ── header ────────────────────────────────────────────────────────── */}
      <div className="mb-6">
        <div className="label-mono text-[0.65rem] tracking-widest leaf-text mb-1">
          <T v={{ en: "CLIMATE RESILIENCE SIMULATOR", zh: "气候韧性模拟器" }} />
        </div>
        <h2 className="display text-xl md:text-2xl text-ghost-100 leading-snug">
          <T v={{ en: "Field vs. Sealed Farm", zh: "露天田地 vs. 密封农场" }} />
        </h2>
        <p className="text-ghost-400 text-sm mt-1.5 leading-relaxed max-w-xl">
          <T
            v={{
              en: "Every open field shares the same sky — one bad season wipes out an entire region at once. A sealed environment turns weather from a threat into a setting: insurance against a destabilizing planet.",
              zh: "每一片露天田地，共享着同一片天空——一个坏季节，就能一次抹去整个地区的收成。密封环境把天气从威胁变成一项设置：抵御失稳星球的保险。",
            }}
          />
        </p>
      </div>

      {/* ── mode toggle ───────────────────────────────────────────────────── */}
      <div className="flex gap-2 mb-6">
        {(["manual", "season"] as Mode[]).map((m) => (
          <button
            key={m}
            onClick={() => {
              setMode(m);
              if (m === "manual") {
                resetSeason();
                setActiveShock(null);
                setFieldYield(100);
                setCeaYield(100);
              } else {
                resetSeason();
              }
            }}
            className={`label-mono text-[0.65rem] tracking-widest px-4 py-2 rounded-lg border transition-all duration-200 ${
              mode === m
                ? "border-leaf-500/60 bg-leaf-500/10 leaf-text"
                : "border-ghost-700/40 text-ghost-500 hover:border-ghost-600/60 hover:text-ghost-300"
            }`}
          >
            {m === "manual" ? (
              <T v={{ en: "MANUAL SHOCK", zh: "手动冲击" }} />
            ) : (
              <T v={{ en: "RUN A SEASON", zh: "运行季节" }} />
            )}
          </button>
        ))}
      </div>

      {/* ── dual yield meters ─────────────────────────────────────────────── */}
      <div className="flex gap-6 justify-center mb-6">
        <YieldGauge
          pct={displayField}
          label={{ en: "Open Field", zh: "露天田地" }}
          sublabel={{ en: "露天田地", zh: "Open Field" }}
          accent="#f5b329"
          shake={shakeField}
        />

        {/* VS divider */}
        <div className="flex flex-col items-center justify-center gap-2 text-ghost-600">
          <div className="w-px flex-1 bg-ghost-700/30" />
          <span className="label-mono text-[0.6rem] tracking-widest">VS</span>
          <div className="w-px flex-1 bg-ghost-700/30" />
        </div>

        <YieldGauge
          pct={displayCea}
          label={{ en: "Sealed CEA", zh: "密封受控农场" }}
          sublabel={{ en: "密封受控农场", zh: "Sealed CEA" }}
          accent="#37e08a"
          shake={false}
        />
      </div>

      {/* ── verdict banner ────────────────────────────────────────────────── */}
      <div
        className="rounded-xl border border-ghost-700/30 bg-ink-900/60 px-4 py-3 mb-6 text-center transition-all duration-500"
        style={{
          borderColor:
            displayField < 50
              ? "#ff3a4e44"
              : displayField < 75
              ? "#f5b32944"
              : "#37e08a22",
        }}
      >
        <p
          className="text-sm leading-relaxed italic"
          style={{
            color:
              displayField < 50
                ? "#ff8c84"
                : displayField < 75
                ? "#f5c85c"
                : "#9ca3af",
          }}
        >
          <T v={verdict} />
        </p>
      </div>

      {/* ── MANUAL MODE controls ──────────────────────────────────────────── */}
      {mode === "manual" && (
        <div className="space-y-5">
          {/* shock selector */}
          <div>
            <div className="label-mono text-[0.6rem] tracking-widest text-ghost-500 mb-2">
              <T v={{ en: "SELECT SHOCK", zh: "选择冲击类型" }} />
            </div>
            <div className="flex flex-wrap gap-2">
              {CLIMATE_SHOCKS.map((shock) => (
                <button
                  key={shock.key}
                  onClick={() =>
                    setActiveShock(activeShock?.key === shock.key ? null : shock)
                  }
                  className={`label-mono text-[0.6rem] tracking-widest px-3 py-1.5 rounded-lg border transition-all duration-200 ${
                    activeShock?.key === shock.key
                      ? "text-ink-950 font-bold"
                      : "border-ghost-700/40 text-ghost-400 hover:text-ghost-200 hover:border-ghost-600/50"
                  }`}
                  style={
                    activeShock?.key === shock.key
                      ? { background: shock.accent, borderColor: shock.accent }
                      : {}
                  }
                >
                  <T v={shock.name} />
                </button>
              ))}
            </div>
          </div>

          {/* gloss */}
          {activeShock && (
            <div
              className="rounded-lg border px-4 py-2.5 text-sm text-ghost-300 italic transition-all duration-300"
              style={{
                borderColor: `${activeShock.accent}44`,
                background: `${activeShock.accent}0a`,
              }}
            >
              <T v={activeShock.gloss} />
            </div>
          )}

          {/* intensity slider */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="label-mono text-[0.6rem] tracking-widest text-ghost-500">
                <T v={{ en: "SHOCK INTENSITY", zh: "冲击强度" }} />
              </span>
              <span className="mono tnum text-sm text-ghost-200">
                {intensity}
                <span className="text-ghost-500">%</span>
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              className="w-full slider-leaf h-1.5 rounded-full appearance-none bg-ink-700 cursor-pointer"
              style={{ accentColor: activeShock?.accent ?? "#37e08a" }}
            />
            <div className="flex justify-between mt-1">
              <span className="label-mono text-[0.55rem] text-ghost-600">
                <T v={{ en: "minimal", zh: "轻微" }} />
              </span>
              <span className="label-mono text-[0.55rem] text-ghost-600">
                <T v={{ en: "catastrophic", zh: "灾难性" }} />
              </span>
            </div>
          </div>

          {/* impact table */}
          {activeShock && (
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-ink-900/80 border border-solar-600/20 p-3 text-center">
                <div className="label-mono text-[0.55rem] text-ghost-500 mb-1">
                  <T v={{ en: "Field impact", zh: "田地影响" }} />
                </div>
                <div
                  className="mono tnum text-2xl font-bold"
                  style={{ color: yieldColor(100 - activeShock.fieldImpact) }}
                >
                  −{Math.round(activeShock.fieldImpact * (intensity / 100))}
                  <span className="text-base font-normal opacity-60">%</span>
                </div>
              </div>
              <div className="rounded-xl bg-ink-900/80 border border-leaf-500/20 p-3 text-center">
                <div className="label-mono text-[0.55rem] text-ghost-500 mb-1">
                  <T v={{ en: "CEA impact", zh: "受控农场影响" }} />
                </div>
                <div className="mono tnum text-2xl font-bold leaf-text">
                  −{Math.round(activeShock.ceaImpact * (intensity / 100))}
                  <span className="text-base font-normal opacity-60">%</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── SEASON MODE controls ──────────────────────────────────────────── */}
      {mode === "season" && (
        <div className="space-y-4">
          {/* controls row */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (running) {
                  setRunning(false);
                } else if (seasonCount >= MAX_EVENTS) {
                  resetSeason();
                } else {
                  if (seasonEvents.length === 0) {
                    setSeasonEvents([{ field: 100, cea: 100, shockKey: "start", t: Date.now() }]);
                  }
                  setRunning(true);
                }
              }}
              className={`label-mono text-[0.65rem] tracking-widest px-5 py-2.5 rounded-lg border transition-all duration-200 ${
                running
                  ? "border-spectrum-500/50 text-spectrum-300 bg-spectrum-500/10 hover:bg-spectrum-500/20"
                  : seasonCount >= MAX_EVENTS
                  ? "border-ghost-600/40 text-ghost-400 hover:text-ghost-200"
                  : "border-leaf-500/50 leaf-text bg-leaf-500/10 hover:bg-leaf-500/20"
              }`}
            >
              {running ? (
                <T v={{ en: "⏸ PAUSE", zh: "⏸ 暂停" }} />
              ) : seasonCount >= MAX_EVENTS ? (
                <T v={{ en: "SEASON DONE", zh: "季节结束" }} />
              ) : (
                <T v={{ en: "▶ RUN SEASON", zh: "▶ 运行季节" }} />
              )}
            </button>
            <button
              onClick={resetSeason}
              className="label-mono text-[0.65rem] tracking-widest px-4 py-2.5 rounded-lg border border-ghost-700/40 text-ghost-500 hover:text-ghost-300 hover:border-ghost-600/60 transition-all duration-200"
            >
              <T v={{ en: "RESET", zh: "重置" }} />
            </button>
            <div className="ml-auto label-mono text-[0.6rem] text-ghost-600">
              <T v={{ en: "events:", zh: "事件：" }} />
              <span className="ml-1 text-ghost-400">{seasonCount}/{MAX_EVENTS}</span>
            </div>
          </div>

          {/* progress bar */}
          <div className="h-1 rounded-full bg-ink-800 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${(seasonCount / MAX_EVENTS) * 100}%`,
                background: running ? "#37e08a" : "#4b5563",
              }}
            />
          </div>

          {/* timeline chart */}
          <div className="rounded-xl bg-ink-900/70 border border-ghost-700/30 p-3">
            <div className="label-mono text-[0.55rem] tracking-widest text-ghost-600 mb-2">
              <T v={{ en: "SEASON YIELD TIMELINE  (% remaining)", zh: "季节产量时间线（剩余 %）" }} />
            </div>
            <SeasonTimeline events={seasonEvents} />
          </div>

          {/* summary readout */}
          {seasonEvents.length > 0 && (
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-ink-900/80 border border-solar-600/20 p-3 text-center">
                <div className="label-mono text-[0.55rem] text-ghost-500 mb-1">
                  <T v={{ en: "Field at season end", zh: "季末田地产量" }} />
                </div>
                <div
                  className="mono tnum text-2xl font-bold tabular-nums transition-colors duration-500"
                  style={{ color: yieldColor(seasonField) }}
                >
                  {Math.round(seasonField)}
                  <span className="text-base font-normal opacity-60">%</span>
                </div>
              </div>
              <div className="rounded-xl bg-ink-900/80 border border-leaf-500/20 p-3 text-center">
                <div className="label-mono text-[0.55rem] text-ghost-500 mb-1">
                  <T v={{ en: "CEA at season end", zh: "季末受控农场产量" }} />
                </div>
                <div className="mono tnum text-2xl font-bold tabular-nums leaf-text transition-colors duration-500">
                  {Math.round(seasonCea)}
                  <span className="text-base font-normal opacity-60">%</span>
                </div>
              </div>
            </div>
          )}

          {/* season tip */}
          <p className="text-ghost-500 text-xs italic leading-relaxed">
            <T
              v={{
                en: "10 random shocks fire in sequence at ~1.2 s each. Field yield collapses and stays volatile; the sealed farm holds near the top — because there are no seasons inside.",
                zh: "10 次随机冲击依次触发，每次约 1.2 秒。田地产量崩落、持续波动；密封农场保持在顶部附近——因为内部没有季节。",
              }}
            />
          </p>
        </div>
      )}

      {/* ── bottom rule ───────────────────────────────────────────────────── */}
      <div className="rule-leaf mt-7" />

      {/* ── caption ───────────────────────────────────────────────────────── */}
      <div className="mt-4 grid md:grid-cols-2 gap-3">
        <div className="text-ghost-400 text-xs leading-relaxed">
          <span className="leaf-text font-semibold">
            <T v={{ en: "Sealed CEA:", zh: "密封受控农业：" }} />
          </span>{" "}
          <T
            v={{
              en: "No drought because the water recirculates. No heatwave because the air is conditioned. No pests because the doors are closed. No failed season because there are no seasons.",
              zh: "没有干旱，因为水在循环。没有热浪，因为空气被调节。没有害虫，因为门是关着的。没有歉收的季节，因为根本没有季节。",
            }}
          />
        </div>
        <div className="text-ghost-400 text-xs leading-relaxed">
          <span className="solar-gold font-semibold" style={{ color: "#f5b329" }}>
            <T v={{ en: "Open Field:", zh: "露天田地：" }} />
          </span>{" "}
          <T
            v={{
              en: "Every field shares the same sky, so one bad season wipes out a whole region at once. As shocks grow more frequent, the just-in-time food system has little slack to absorb them.",
              zh: "每一片田地共享同一片天空，一个坏季节就能一次抹去整个地区的收成。随着冲击日趋频繁，准时制食物系统几乎没有余裕来吸收它们。",
            }}
          />
        </div>
      </div>
    </div>
  );
}
