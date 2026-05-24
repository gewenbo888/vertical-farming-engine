"use client";

import { T, useLang } from "./lang";
import type { Bi } from "./lang";
import { useState, useEffect, useRef } from "react";
import { SOILLESS_SYSTEMS, RESOURCE_METRICS, type SoillessSystem, type ResourceMetric } from "./content";

/* ─── Hydroponics schematic ─────────────────────────────── */
function HydroSchematic() {
  return (
    <svg viewBox="0 0 280 200" className="w-full h-full" aria-hidden="true">
      {/* trough body */}
      <rect x="20" y="110" width="240" height="28" rx="4" fill="none" stroke="#2ad2dd" strokeWidth="1.5" opacity="0.7" />
      {/* solution fill */}
      <rect x="21" y="117" width="238" height="20" rx="3" fill="#2ad2dd" opacity="0.12" />
      {/* plants */}
      {[50, 100, 150, 200].map((x) => (
        <g key={x}>
          {/* stem */}
          <line x1={x} y1={110} x2={x} y2={78} stroke="#37e08a" strokeWidth="2" />
          {/* leaves */}
          <ellipse cx={x - 9} cy={88} rx="9" ry="5" fill="#37e08a" opacity="0.75" transform={`rotate(-20 ${x - 9} 88)`} />
          <ellipse cx={x + 9} cy={84} rx="9" ry="5" fill="#37e08a" opacity="0.75" transform={`rotate(20 ${x + 9} 84)`} />
          {/* roots */}
          {[-4, 0, 4].map((dx) => (
            <path key={dx} d={`M${x + dx} 110 Q${x + dx + (dx * 1.5)} 122 ${x + dx + dx} 136`} fill="none" stroke="#2ad2dd" strokeWidth="1" opacity="0.5" />
          ))}
        </g>
      ))}
      {/* flow arrows — animated dashed lines along bottom of trough */}
      {/* left-to-right bottom pipe */}
      <path d="M 20 152 Q 140 152 260 152" fill="none" stroke="#2ad2dd" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.6">
        <animate attributeName="stroke-dashoffset" values="100;0" dur="2.4s" repeatCount="indefinite" />
      </path>
      {/* return arrow left */}
      <polyline points="32,148 20,152 32,156" fill="none" stroke="#2ad2dd" strokeWidth="1.2" opacity="0.7" />
      {/* pump icon */}
      <circle cx="140" cy="175" r="10" fill="none" stroke="#2ad2dd" strokeWidth="1.2" opacity="0.55" />
      <text x="140" y="179" textAnchor="middle" fontSize="9" fill="#2ad2dd" opacity="0.7" fontFamily="monospace">P</text>
      {/* label */}
      <text x="140" y="198" textAnchor="middle" fontSize="9" fill="#2ad2dd" opacity="0.45" fontFamily="monospace">nutrient solution</text>
    </svg>
  );
}

/* ─── Aeroponics schematic ──────────────────────────────── */
function AeroSchematic() {
  return (
    <svg viewBox="0 0 280 200" className="w-full h-full" aria-hidden="true">
      {/* chamber walls */}
      <rect x="20" y="80" width="240" height="90" rx="4" fill="none" stroke="#37e08a" strokeWidth="1.5" opacity="0.6" />
      <rect x="21" y="81" width="238" height="88" rx="3" fill="#37e08a" opacity="0.05" />
      {/* plants sitting on net-pots at top of chamber */}
      {[60, 110, 170, 220].map((x) => (
        <g key={x}>
          {/* stem up */}
          <line x1={x} y1={80} x2={x} y2={50} stroke="#37e08a" strokeWidth="2" />
          {/* leaves */}
          <ellipse cx={x - 10} cy={60} rx="10" ry="5" fill="#37e08a" opacity="0.75" transform={`rotate(-25 ${x - 10} 60)`} />
          <ellipse cx={x + 10} cy={56} rx="10" ry="5" fill="#37e08a" opacity="0.75" transform={`rotate(25 ${x + 10} 56)`} />
          {/* root strands hanging in air */}
          {[-5, 0, 5].map((dx) => (
            <path key={dx} d={`M${x + dx} 80 Q${x + dx + dx * 0.8} 105 ${x + dx * 0.5} 130`} fill="none" stroke="#2ad2dd" strokeWidth="1" opacity="0.55" />
          ))}
          {/* net-pot */}
          <path d={`M${x - 7} 80 L${x - 5} 92 L${x + 5} 92 L${x + 7} 80`} fill="none" stroke="#37e08a" strokeWidth="1" opacity="0.4" />
        </g>
      ))}
      {/* mist droplets animated */}
      {[55, 75, 100, 125, 150, 180, 210, 235].map((dx, i) => (
        <circle key={i} cx={dx} cy={100} r="2.5" fill="#2ad2dd" opacity="0">
          <animate
            attributeName="cy"
            values={`${90 + (i % 3) * 8};${130 + (i % 3) * 8}`}
            dur={`${1.2 + (i % 4) * 0.3}s`}
            repeatCount="indefinite"
            begin={`${i * 0.18}s`}
          />
          <animate
            attributeName="opacity"
            values="0;0.7;0"
            dur={`${1.2 + (i % 4) * 0.3}s`}
            repeatCount="indefinite"
            begin={`${i * 0.18}s`}
          />
        </circle>
      ))}
      {/* nozzle markers */}
      <line x1="20" y1="160" x2="260" y2="160" stroke="#37e08a" strokeWidth="1" strokeDasharray="4 6" opacity="0.3" />
      <text x="140" y="176" textAnchor="middle" fontSize="9" fill="#37e08a" opacity="0.45" fontFamily="monospace">roots in air · mist on demand</text>
    </svg>
  );
}

/* ─── Aquaponics schematic ──────────────────────────────── */
function AquaSchematic() {
  // 3-node loop: fish (left) → bacteria (bottom) → plant (right) → back to fish
  const nodes = [
    { x: 60, y: 80, label: "fish", icon: "🐟", color: "#c46bff" },
    { x: 140, y: 160, label: "bacteria", icon: "⚙", color: "#f5b329" },
    { x: 220, y: 80, label: "plant", icon: "🌿", color: "#37e08a" },
  ];
  // arrow paths between nodes
  const arrows = [
    { d: "M 90 88 Q 110 140 120 155", color: "#c46bff", label: "NH₃" },
    { d: "M 160 158 Q 190 140 200 95", color: "#f5b329", label: "NO₃⁻" },
    { d: "M 205 68 Q 140 30 75 68", color: "#37e08a", label: "clean water" },
  ];
  return (
    <svg viewBox="0 0 280 200" className="w-full h-full" aria-hidden="true">
      {/* loop arrows */}
      {arrows.map((a, i) => (
        <g key={i}>
          <path d={a.d} fill="none" stroke={a.color} strokeWidth="1.5" strokeDasharray="5 3" opacity="0.55">
            <animate attributeName="stroke-dashoffset" values="80;0" dur={`${2 + i * 0.5}s`} repeatCount="indefinite" />
          </path>
          {/* animated particle on path */}
          <circle r="3" fill={a.color} opacity="0.8">
            <animateMotion dur={`${2 + i * 0.5}s`} repeatCount="indefinite" begin={`${i * 0.6}s`}>
              <mpath href={`#path-${i}`} />
            </animateMotion>
          </circle>
          <path id={`path-${i}`} d={a.d} fill="none" stroke="none" />
        </g>
      ))}
      {/* nodes */}
      {nodes.map((n) => (
        <g key={n.label}>
          <circle cx={n.x} cy={n.y} r="24" fill={n.color} opacity="0.12" />
          <circle cx={n.x} cy={n.y} r="24" fill="none" stroke={n.color} strokeWidth="1.5" opacity="0.6" />
          <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="16" fill={n.color} opacity="0.85">{n.icon}</text>
          <text x={n.x} y={n.y + 36} textAnchor="middle" fontSize="8.5" fill={n.color} opacity="0.6" fontFamily="monospace">{n.label}</text>
        </g>
      ))}
      {/* arrow labels */}
      <text x="95" y="128" fontSize="7.5" fill="#c46bff" opacity="0.55" fontFamily="monospace">NH₃</text>
      <text x="178" y="128" fontSize="7.5" fill="#f5b329" opacity="0.55" fontFamily="monospace">NO₃⁻</text>
      <text x="136" y="28" fontSize="7.5" fill="#37e08a" opacity="0.55" fontFamily="monospace" textAnchor="middle">clean water</text>
    </svg>
  );
}

/* ─── Schematic switcher ───────────────────────────────── */
function SystemSchematic({ systemKey }: { systemKey: string }) {
  if (systemKey === "hydro") return <HydroSchematic />;
  if (systemKey === "aero") return <AeroSchematic />;
  return <AquaSchematic />;
}

/* ─── Resource bar row ─────────────────────────────────── */
function MetricRow({ metric, animated }: { metric: ResourceMetric; animated: boolean }) {
  const { lang } = useLang();
  const isEnergy = metric.key === "energy";
  const fieldWins =
    metric.better === "low"
      ? metric.field < metric.vertical
      : metric.field > metric.vertical;
  const vertWins = !fieldWins;

  // bar widths — clamp to reasonable display range
  const fieldW = metric.field;
  const vertW = metric.vertical;

  return (
    <div className="grid grid-cols-1 gap-1 py-2.5 border-b border-ghost-700/30 last:border-0">
      {/* label row */}
      <div className="flex items-center justify-between mb-1">
        <span className={`label-mono text-ghost-300 flex items-center gap-1.5 ${lang === "zh" ? "zh" : ""}`}>
          {metric.metric[lang]}
          {isEnergy && (
            <span className="text-solar-400 text-[0.65rem] ml-1">⚠</span>
          )}
        </span>
        <span className={`text-[0.65rem] text-ghost-500 ${lang === "zh" ? "zh" : ""} max-w-[180px] text-right leading-tight`}>
          {metric.note[lang]}
        </span>
      </div>
      {/* open field bar */}
      <div className="flex items-center gap-2">
        <span className="label-mono text-ghost-500 w-[78px] text-right shrink-0">
          <T v={{ en: "Open field", zh: "露天" }} />
        </span>
        <div className="flex-1 h-3 rounded-full bg-ink-800 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${fieldWins ? "bg-solar-400" : "bg-solar-600 opacity-50"}`}
            style={{ width: animated ? `${fieldW}%` : "0%" }}
          />
        </div>
        <span className={`label-mono w-8 text-right ${fieldWins ? "solar-text font-semibold" : "text-ghost-500"}`}>
          {fieldWins && <span className="mr-0.5">✓</span>}{fieldW}
        </span>
      </div>
      {/* vertical bar */}
      <div className="flex items-center gap-2">
        <span className="label-mono text-ghost-500 w-[78px] text-right shrink-0">
          <T v={{ en: "Vertical", zh: "垂直" }} />
        </span>
        <div className="flex-1 h-3 rounded-full bg-ink-800 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${vertWins ? "bg-leaf-500" : isEnergy ? "bg-spectrum-600 opacity-50" : "bg-leaf-700 opacity-50"}`}
            style={{ width: animated ? `${vertW}%` : "0%" }}
          />
        </div>
        <span className={`label-mono w-8 text-right ${vertWins ? "leaf-text font-semibold" : isEnergy ? "spectrum-text" : "text-ghost-500"}`}>
          {vertWins && <span className="mr-0.5">✓</span>}{vertW}
        </span>
      </div>
    </div>
  );
}

/* ─── Main component ───────────────────────────────────── */
export default function SoillessSystems() {
  const [activeKey, setActiveKey] = useState<string>(SOILLESS_SYSTEMS[0].key);
  const [barsAnimated, setBarsAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const active = SOILLESS_SYSTEMS.find((s) => s.key === activeKey) ?? SOILLESS_SYSTEMS[0];

  // Animate bars on intersection
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setBarsAnimated(true); },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="holo rounded-2xl p-5 md:p-7 space-y-10">
      {/* ── PART A — Soilless Systems ─────────────────────────── */}
      <section>
        <div className="mb-5">
          <p className="label-mono aqua-text mb-1">02 /</p>
          <h2 className="display text-ghost-50">
            <T v={{ en: "Soilless Growing Systems", zh: "无土种植系统" }} />
          </h2>
          <p className="text-ghost-400 text-sm mt-1 max-w-xl">
            <T v={{ en: "Soil was only ever a delivery system. Replace it and the farm escapes geography.", zh: "土壤不过是一套递送系统。替换它，农场便挣脱了地理的束缚。" }} />
          </p>
        </div>

        {/* Tab row */}
        <div className="flex flex-wrap gap-2 mb-6" role="tablist">
          {SOILLESS_SYSTEMS.map((sys) => (
            <button
              key={sys.key}
              role="tab"
              aria-selected={sys.key === activeKey}
              onClick={() => setActiveKey(sys.key)}
              className={[
                "px-4 py-2 rounded-full text-sm font-mono border transition-all duration-200",
                sys.key === activeKey
                  ? "border-transparent text-ink-950 font-semibold"
                  : "border-ghost-700/50 text-ghost-400 hover:text-ghost-200 hover:border-ghost-500/60",
              ].join(" ")}
              style={
                sys.key === activeKey
                  ? { background: sys.accent, boxShadow: `0 0 18px ${sys.accent}55` }
                  : {}
              }
            >
              <T v={sys.name} />
            </button>
          ))}
        </div>

        {/* System detail card */}
        <div className="grid md:grid-cols-2 gap-6 items-start">
          {/* Left — info */}
          <div className="space-y-4">
            <div>
              <h3
                className="text-2xl font-semibold tracking-tight mb-1 transition-colors duration-300"
                style={{ color: active.accent }}
              >
                <T v={active.name} />
              </h3>
              <p className="text-ghost-300 text-sm leading-relaxed">
                <T v={active.principle} />
              </p>
            </div>

            <div className="space-y-1">
              <p className="label-mono text-ghost-500">
                <T v={{ en: "Medium", zh: "介质" }} />
              </p>
              <p className="text-ghost-200 text-sm mono">
                <T v={active.medium} />
              </p>
            </div>

            <div
              className="border-l-2 pl-3 py-1"
              style={{ borderColor: "#37e08a" }}
            >
              <p className="label-mono leaf-text mb-0.5">
                <T v={{ en: "Strength", zh: "优势" }} />
              </p>
              <p className="text-ghost-200 text-sm leading-snug">
                <T v={active.strength} />
              </p>
            </div>

            <div
              className="border-l-2 pl-3 py-1"
              style={{ borderColor: active.accent }}
            >
              <p className="label-mono mb-0.5" style={{ color: active.accent }}>
                <T v={{ en: "Trade-off", zh: "取舍" }} />
              </p>
              <p className="text-ghost-300 text-sm leading-snug">
                <T v={active.tradeoff} />
              </p>
            </div>
          </div>

          {/* Right — animated schematic */}
          <div
            className="rounded-xl overflow-hidden flex items-center justify-center"
            style={{
              background: `radial-gradient(ellipse at 50% 60%, ${active.accent}0f 0%, transparent 70%)`,
              border: `1px solid ${active.accent}30`,
              height: "200px",
            }}
          >
            <div className="w-full h-full p-2">
              <SystemSchematic systemKey={active.key} />
            </div>
          </div>
        </div>
      </section>

      {/* rule */}
      <div className="rule-leaf" />

      {/* ── PART B — Resource comparison ─────────────────────── */}
      <section ref={sectionRef}>
        <div className="mb-5">
          <p className="label-mono leaf-text mb-1">
            <T v={{ en: "vs open field", zh: "对比露天田地" }} />
          </p>
          <h2 className="display text-ghost-50">
            <T v={{ en: "Soilless vs the Open Field", zh: "无土种植 vs 露天农业" }} />
          </h2>
          <p className="text-ghost-400 text-sm mt-1 max-w-xl">
            <T v={{
              en: "Scores are relative (0–100). Solar bars are the open field; green bars are vertical. A ✓ marks the winner.",
              zh: "分值为相对值（0–100）。金色为露天，绿色为垂直。✓ 标记获胜方。",
            }} />
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-5 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-2.5 rounded-full bg-solar-400" />
            <span className="label-mono text-solar-300">
              <T v={{ en: "Open field", zh: "露天田地" }} />
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-2.5 rounded-full bg-leaf-500" />
            <span className="label-mono text-leaf-300">
              <T v={{ en: "Vertical farm", zh: "垂直农场" }} />
            </span>
          </div>
        </div>

        <div className="space-y-0">
          {RESOURCE_METRICS.map((m) => (
            <MetricRow key={m.key} metric={m} animated={barsAnimated} />
          ))}
        </div>

        {/* Caption */}
        <p className="mt-5 text-ghost-500 text-[0.78rem] leading-relaxed border-l-2 border-ghost-700 pl-3 italic max-w-2xl">
          <T v={{
            en: "Soil was only ever a delivery system; replacing it frees the farm from geography — at the cost of buying the light.",
            zh: "土壤不过是一套递送系统；替换它，农场便从地理中解放出来——代价是购买光。",
          }} />
        </p>

        {/* Energy callout */}
        <div className="mt-4 flex items-start gap-3 rounded-lg border border-spectrum-600/25 bg-spectrum-600/5 px-4 py-3 max-w-xl">
          <span className="text-solar-400 text-base mt-0.5">⚠</span>
          <p className="text-ghost-300 text-[0.78rem] leading-relaxed">
            <span className="spectrum-text font-semibold">
              <T v={{ en: "The hard trade-off: ", zh: "艰难的取舍：" }} />
            </span>
            <T v={{
              en: "Energy per kg is the one metric vertical farming loses. The sun was free. The lamp is not. Cheap renewable electricity is what closes this gap.",
              zh: "每公斤耗能，是垂直农业唯一落败的指标。太阳是免费的，灯不是。廉价的可再生电力，才是弥合这一差距的答案。",
            }} />
          </p>
        </div>
      </section>
    </div>
  );
}
