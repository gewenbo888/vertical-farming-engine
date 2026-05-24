"use client";

import { T, useLang } from "./lang";
import type { Bi } from "./lang";
import { useState } from "react";
import { URBAN_FORMS, FOOD_CHAIN, type UrbanForm, type FoodChainStep } from "./content";

/* ── pulse keyframes injected once ─────────────────────────────────────── */
const STYLE = `
@keyframes glow-pulse{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes win-blink{0%,100%{opacity:.7}50%{opacity:.25}}
@keyframes drift-up{0%{transform:translateY(0)}100%{transform:translateY(-6px)}}
@keyframes flow-dash{to{stroke-dashoffset:-32}}
.glow-pulse{animation:glow-pulse 3s ease-in-out infinite}
.win-blink{animation:win-blink 2.4s ease-in-out infinite}
.drift-up{animation:drift-up 4s ease-in-out infinite alternate}
.flow-dash{animation:flow-dash 1.4s linear infinite}
`;

/* ── city layout constants ──────────────────────────────────────────────── */
// SVG viewBox: 0 0 800 380
// Hotspot positions in SVG coords [cx, cy]
const HOTSPOT: Record<string, [number, number]> = {
  rooftop:       [148, 82],
  container:     [310, 298],
  "plant-factory": [490, 260],
  tower:         [644, 120],
  grocery:       [760, 290],
};

/* ── helpers ────────────────────────────────────────────────────────────── */
function hexToRgba(hex: string, a: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a})`;
}

/* ── Part A: SVG eco-city cross-section ─────────────────────────────────── */
function EcoCity({
  active,
  onHover,
}: {
  active: string | null;
  onHover: (key: string | null) => void;
}) {
  const W = 800, H = 380;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      style={{ maxHeight: 420 }}
      aria-label="Eco-city cross-section"
    >
      <defs>
        {/* sky gradient */}
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#060d0a" />
          <stop offset="100%" stopColor="#0a160e" />
        </linearGradient>
        {/* ground */}
        <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f1a12" />
          <stop offset="100%" stopColor="#060d0a" />
        </linearGradient>
        {/* glow filters */}
        {URBAN_FORMS.map((f) => (
          <filter key={f.key} id={`glow-${f.key}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        ))}
        <filter id="city-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* background */}
      <rect width={W} height={H} fill="url(#sky)" />

      {/* distant skyline silhouette */}
      <g opacity="0.18" fill="#1a2e20">
        <rect x="0"   y="210" width="60"  height="120" />
        <rect x="55"  y="190" width="45"  height="140" />
        <rect x="95"  y="220" width="35"  height="110" />
        <rect x="240" y="230" width="50"  height="100" />
        <rect x="395" y="205" width="40"  height="125" />
        <rect x="540" y="200" width="55"  height="130" />
        <rect x="700" y="215" width="40"  height="115" />
        <rect x="740" y="200" width="60"  height="130" />
      </g>

      {/* ground slab */}
      <rect x="0" y="330" width={W} height="50" fill="url(#ground)" />
      {/* road / street */}
      <rect x="0" y="328" width={W} height="5" fill="#0f2016" opacity="0.9" />
      {/* road markings */}
      {[40, 120, 200, 280, 360, 440, 520, 600, 680, 760].map((x) => (
        <rect key={x} x={x} y="330.5" width="28" height="2" fill="#1a3021" opacity="0.7" />
      ))}

      {/* ── BUILDING 1: Low building with rooftop greenhouse (left) ───── */}
      {/* building body */}
      <rect x="90" y="200" width="120" height="130" fill="#0b1810" stroke="#1a3020" strokeWidth="1" />
      {/* windows grid */}
      {[0,1,2].map(row =>
        [0,1,2].map(col => (
          <rect
            key={`b1-${row}-${col}`}
            x={103 + col * 33} y={214 + row * 28}
            width="18" height="16" rx="2"
            fill="#1a3520"
            className="win-blink"
            style={{ animationDelay: `${(row + col) * 0.4}s` }}
          />
        ))
      )}
      {/* rooftop greenhouse structure */}
      <rect x="90" y="180" width="120" height="20" fill="#0f2015" />
      {/* glass roof panels */}
      {[0,1,2,3].map(i => (
        <rect key={`roof-${i}`} x={93 + i * 29} y="161" width="27" height="19" rx="2"
          fill={hexToRgba("#37e08a", 0.18)} stroke="#37e08a" strokeWidth="1" />
      ))}
      {/* greenhouse interior glow */}
      <rect x="90" y="160" width="120" height="20" fill={hexToRgba("#37e08a", 0.05)} />
      {/* plant rows in greenhouse */}
      {[0,1,2,3,4].map(i => (
        <line key={`plant-${i}`} x1={98 + i * 23} y1="172" x2={108 + i * 23} y2="165"
          stroke="#37e08a" strokeWidth="1.5" opacity="0.7" />
      ))}
      {/* hotspot: rooftop */}
      <HotspotCircle uf={URBAN_FORMS[0]} pos={HOTSPOT["rooftop"]} active={active} onHover={onHover} />

      {/* ── BUILDING 2: Container farm at street level ─────────────────── */}
      {/* container box */}
      <rect x="250" y="280" width="130" height="50" rx="3" fill="#071812"
        stroke="#2ad2dd" strokeWidth="1.2" />
      {/* container ribs */}
      {[0,1,2,3].map(i => (
        <line key={`rib-${i}`} x1={280 + i * 27} y1="280" x2={280 + i * 27} y2="330"
          stroke="#2ad2dd" strokeWidth="0.5" opacity="0.4" />
      ))}
      {/* ventilation dots */}
      {[0,1,2].map(i => (
        <circle key={`vent-${i}`} cx={264 + i * 20} cy="290" r="3"
          fill={hexToRgba("#2ad2dd", 0.4)} className="glow-pulse"
          style={{ animationDelay: `${i * 0.6}s` }} />
      ))}
      {/* container label stripe */}
      <rect x="250" y="295" width="130" height="3" fill={hexToRgba("#2ad2dd", 0.2)} />
      {/* background building */}
      <rect x="255" y="210" width="115" height="70" fill="#091510" stroke="#1a2a1a" strokeWidth="1" />
      {/* hotspot: container */}
      <HotspotCircle uf={URBAN_FORMS[1]} pos={HOTSPOT["container"]} active={active} onHover={onHover} />

      {/* ── BUILDING 3: Plant factory warehouse ────────────────────────── */}
      {/* warehouse body */}
      <rect x="420" y="200" width="150" height="130" fill="#0b1015" stroke="#1a1a2e" strokeWidth="1" />
      {/* warehouse roof angle */}
      <polygon points="420,200 495,175 570,200" fill="#0f1520" stroke="#1a1a2e" strokeWidth="1" />
      {/* stacked grow-rack windows (purple/magenta LEDs) */}
      {[0,1,2,3].map(row =>
        [0,1,2,3].map(col => (
          <rect
            key={`pf-${row}-${col}`}
            x={428 + col * 34} y={210 + row * 27}
            width="26" height="18" rx="1"
            fill={hexToRgba("#c46bff", row % 2 === 0 ? 0.28 : 0.18)}
            stroke={hexToRgba("#c46bff", 0.5)}
            strokeWidth="0.5"
            className="glow-pulse"
            style={{ animationDelay: `${(row * 4 + col) * 0.25}s` }}
          />
        ))
      )}
      {/* "PLANT FACTORY" label on building */}
      <rect x="430" y="320" width="130" height="8" rx="2" fill={hexToRgba("#c46bff", 0.15)} />
      {/* hotspot: plant-factory */}
      <HotspotCircle uf={URBAN_FORMS[2]} pos={HOTSPOT["plant-factory"]} active={active} onHover={onHover} />

      {/* ── BUILDING 4: Food tower (tall, stacked floors) ──────────────── */}
      {/* tower base */}
      <rect x="604" y="250" width="80" height="80" fill="#0f110a" stroke="#2a2010" strokeWidth="1" />
      {/* tower mid */}
      <rect x="614" y="170" width="60" height="80" fill="#0f110a" stroke="#2a2010" strokeWidth="1" />
      {/* tower top */}
      <rect x="622" y="100" width="44" height="70" fill="#0f110a" stroke="#2a2010" strokeWidth="1" />
      {/* antenna */}
      <line x1="644" y1="100" x2="644" y2="75" stroke="#f5b329" strokeWidth="1.5" />
      <circle cx="644" cy="74" r="3" fill="#f5b329" className="glow-pulse" />
      {/* glowing grow-floors on tower (alternating magenta/green) */}
      {[0,1,2].map(i => (
        <rect key={`tf-top-${i}`} x="622" y={108 + i * 20} width="44" height="14" rx="1"
          fill={hexToRgba(i % 2 === 0 ? "#c46bff" : "#37e08a", 0.22)}
          stroke={i % 2 === 0 ? "#c46bff" : "#37e08a"}
          strokeWidth="0.8"
          className="glow-pulse"
          style={{ animationDelay: `${i * 0.5}s` }} />
      ))}
      {[0,1,2].map(i => (
        <rect key={`tf-mid-${i}`} x="614" y={178 + i * 22} width="60" height="16" rx="1"
          fill={hexToRgba(i % 2 === 0 ? "#37e08a" : "#f5b329", 0.18)}
          stroke={i % 2 === 0 ? "#37e08a" : "#f5b329"}
          strokeWidth="0.8"
          className="glow-pulse"
          style={{ animationDelay: `${i * 0.4 + 0.3}s` }} />
      ))}
      {/* base floors */}
      {[0,1].map(i => (
        <rect key={`tf-base-${i}`} x="604" y={258 + i * 30} width="80" height="22" rx="1"
          fill={hexToRgba("#f5b329", 0.14)}
          stroke="#f5b329" strokeWidth="0.7"
          className="win-blink"
          style={{ animationDelay: `${i * 0.7}s` }} />
      ))}
      {/* hotspot: tower */}
      <HotspotCircle uf={URBAN_FORMS[3]} pos={HOTSPOT["tower"]} active={active} onHover={onHover} />

      {/* ── BUILDING 5: In-store grow-wall / storefront ─────────────────── */}
      {/* storefront building */}
      <rect x="722" y="240" width="75" height="90" fill="#0b0f0b" stroke="#1a2415" strokeWidth="1" />
      {/* shop window */}
      <rect x="728" y="270" width="62" height="50" rx="2" fill={hexToRgba("#0a1a10", 0.8)}
        stroke="#ff5470" strokeWidth="1.2" />
      {/* grow-wall inside the window: vertical plant strips */}
      {[0,1,2,3,4].map(i => (
        <g key={`gw-${i}`}>
          <rect x={733 + i * 11} y="273" width="6" height="44" rx="1"
            fill={hexToRgba("#37e08a", 0.12)} />
          {/* leaf dots */}
          {[0,1,2,3].map(j => (
            <circle key={`gw-${i}-${j}`} cx={736 + i * 11} cy={280 + j * 10} r="3"
              fill={hexToRgba("#37e08a", 0.7)}
              className="glow-pulse"
              style={{ animationDelay: `${(i + j) * 0.3}s` }} />
          ))}
        </g>
      ))}
      {/* store sign */}
      <rect x="728" y="245" width="62" height="16" rx="2" fill={hexToRgba("#ff5470", 0.2)} />
      {/* above-store apartment */}
      <rect x="730" y="242" width="58" height="3" fill={hexToRgba("#ff5470", 0.4)} />
      {/* hotspot: grocery */}
      <HotspotCircle uf={URBAN_FORMS[4]} pos={HOTSPOT["grocery"]} active={active} onHover={onHover} />

      {/* ambient: floating particles / spores */}
      {[
        {cx:180,cy:140,r:1.5,c:"#37e08a",d:"0s"},
        {cx:350,cy:170,r:1,c:"#2ad2dd",d:"0.8s"},
        {cx:510,cy:145,r:1.5,c:"#c46bff",d:"1.2s"},
        {cx:670,cy:165,r:1,c:"#f5b329",d:"0.4s"},
        {cx:225,cy:250,r:1,c:"#37e08a",d:"1.8s"},
        {cx:580,cy:190,r:1.5,c:"#2ad2dd",d:"2s"},
      ].map((p, i) => (
        <circle key={`spore-${i}`} cx={p.cx} cy={p.cy} r={p.r}
          fill={p.c} opacity="0.55"
          className="drift-up"
          style={{ animationDelay: p.d }} />
      ))}
    </svg>
  );
}

/* ── Hotspot circle ──────────────────────────────────────────────────────── */
function HotspotCircle({
  uf,
  pos,
  active,
  onHover,
}: {
  uf: UrbanForm;
  pos: [number, number];
  active: string | null;
  onHover: (key: string | null) => void;
}) {
  const [cx, cy] = pos;
  const isActive = active === uf.key;

  return (
    <g
      style={{ cursor: "pointer" }}
      onMouseEnter={() => onHover(uf.key)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onHover(isActive ? null : uf.key)}
      filter={isActive ? `url(#glow-${uf.key})` : undefined}
      aria-label={uf.key}
    >
      {/* outer ring */}
      <circle cx={cx} cy={cy} r={isActive ? 14 : 10}
        fill="none"
        stroke={uf.accent}
        strokeWidth={isActive ? 2 : 1.2}
        opacity={isActive ? 1 : 0.6}
        style={{ transition: "all 0.25s" }} />
      {/* inner dot */}
      <circle cx={cx} cy={cy} r={isActive ? 6 : 4}
        fill={uf.accent}
        opacity={isActive ? 0.95 : 0.55}
        style={{ transition: "all 0.25s" }} />
      {/* pulse ring when active */}
      {isActive && (
        <circle cx={cx} cy={cy} r="18"
          fill="none"
          stroke={uf.accent}
          strokeWidth="1"
          opacity="0.3"
          className="glow-pulse" />
      )}
    </g>
  );
}

/* ── Part B: Food-mile collapse tracks ──────────────────────────────────── */
function FoodMileTracks({ emphasis, setEmphasis }: {
  emphasis: "conv" | "vert" | "both";
  setEmphasis: (v: "conv" | "vert" | "both") => void;
}) {
  const { lang } = useLang();

  const convDim = emphasis === "vert";
  const vertDim = emphasis === "conv";

  return (
    <div className="space-y-5">
      {/* toggle */}
      <div className="flex items-center gap-2 flex-wrap">
        {(["both", "conv", "vert"] as const).map((opt) => {
          const labels: Record<typeof opt, Bi> = {
            both: { en: "Compare both", zh: "同时对比" },
            conv: { en: "Conventional", zh: "传统供应链" },
            vert: { en: "Vertical", zh: "垂直农业" },
          };
          return (
            <button
              key={opt}
              onClick={() => setEmphasis(opt)}
              className={`label-mono px-3 py-1 rounded border transition text-xs ${
                emphasis === opt
                  ? "bg-leaf-500/20 border-leaf-500/50 text-leaf-300"
                  : "border-ghost-700/40 text-ghost-500 hover:border-ghost-500/50"
              }`}
            >
              <T v={labels[opt]} />
            </button>
          );
        })}
      </div>

      {/* Conventional track */}
      <div
        className="transition-opacity duration-300"
        style={{ opacity: convDim ? 0.28 : 1 }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full" style={{ background: "#f5b329" }} />
          <span className="label-mono text-xs" style={{ color: "#f5b329" }}>
            <T v={{ en: "Conventional supply chain", zh: "传统供应链" }} />
          </span>
          <span className="label-mono text-xs text-ghost-600 ml-auto">
            <T v={{ en: "1,000+ mi · days · ~30% loss", zh: "逾千英里 · 数日 · 约 30% 损耗" }} />
          </span>
        </div>
        <TrackRow steps={FOOD_CHAIN} mode="conv" accent="#f5b329" long />
      </div>

      {/* Vertical track */}
      <div
        className="transition-opacity duration-300"
        style={{ opacity: vertDim ? 0.28 : 1 }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full" style={{ background: "#37e08a" }} />
          <span className="label-mono text-xs" style={{ color: "#37e08a" }}>
            <T v={{ en: "Vertical / urban farm", zh: "垂直农业 / 城市农场" }} />
          </span>
          <span className="label-mono text-xs text-ghost-600 ml-auto">
            <T v={{ en: "< 1 mi · hours · near-zero loss", zh: "不足 1 英里 · 数小时 · 近零损耗" }} />
          </span>
        </div>
        <TrackRow steps={FOOD_CHAIN} mode="vert" accent="#37e08a" long={false} />
      </div>
    </div>
  );
}

/* ── Track row (one supply chain as SVG) ────────────────────────────────── */
function TrackRow({
  steps,
  mode,
  accent,
  long,
}: {
  steps: FoodChainStep[];
  mode: "conv" | "vert";
  accent: string;
  long: boolean;
}) {
  const { lang } = useLang();

  // In long mode: steps are spread out with big gaps; in short mode: tight
  const W = 680;
  const nodeR = 18;

  // positions of each step node centre (x)
  const convXs = [40, 210, 410, 620]; // wide spread
  const vertXs = [40, 140, 240, 340]; // tight cluster

  const xs = long ? convXs : vertXs;
  const trackEnd = xs[xs.length - 1] + nodeR;
  const svgW = long ? 680 : 420;

  return (
    <div className="overflow-x-auto">
      <svg
        viewBox={`0 0 ${svgW + 20} 110`}
        style={{ minWidth: long ? 520 : 360, maxWidth: "100%", height: 110 }}
        aria-label={mode === "conv" ? "Conventional track" : "Vertical track"}
      >
        {/* baseline */}
        <line x1={nodeR} y1="40" x2={svgW} y2="40" stroke={hexToRgba(accent, 0.15)} strokeWidth="1" />

        {/* connector dashes between nodes */}
        {xs.slice(0, -1).map((x, i) => {
          const x1 = x + nodeR + 4;
          const x2 = xs[i + 1] - nodeR - 4;
          return (
            <line
              key={`conn-${i}`}
              x1={x1} y1="40" x2={x2} y2="40"
              stroke={accent}
              strokeWidth={long && i === 1 ? 2 : 1.2}
              strokeDasharray="8 6"
              opacity={long && i === 1 ? 0.6 : 0.35}
              className={long ? "flow-dash" : undefined}
            />
          );
        })}

        {/* nodes */}
        {steps.map((step, i) => {
          const cx = xs[i];
          const text = step[mode][lang];
          const label = step.name[lang];
          // spoilage node for conv: show loss visually
          const isWaste = step.key === "waste";
          const nodeAccent = isWaste && long ? "#ff5470" : step.accent;

          return (
            <g key={step.key}>
              {/* circle */}
              <circle cx={cx} cy="40" r={nodeR}
                fill={hexToRgba(nodeAccent, isWaste && long ? 0.2 : 0.1)}
                stroke={nodeAccent}
                strokeWidth={isWaste && long ? 2 : 1.2}
              />
              {/* icon character */}
              <text x={cx} y="44" textAnchor="middle" fontSize="10"
                fill={nodeAccent} fontFamily="monospace" fontWeight="600">
                {step.key === "grow" ? "🌱" : step.key === "transport" ? "→" : step.key === "store" ? "◫" : isWaste && long ? "!" : "✓"}
              </text>
              {/* step name above */}
              <text x={cx} y="20" textAnchor="middle" fontSize="9"
                fill={accent} fontFamily="monospace" opacity="0.9">
                {label}
              </text>
              {/* description below */}
              <foreignObject x={cx - (long ? 55 : 45)} y="62" width={long ? 110 : 90} height="44">
                <div
                  style={{
                    fontSize: "0.6rem",
                    color: hexToRgba(nodeAccent, 0.85),
                    lineHeight: 1.35,
                    textAlign: "center",
                    fontFamily: "monospace",
                  }}
                >
                  {text}
                </div>
              </foreignObject>
            </g>
          );
        })}

        {/* distance label for long track */}
        {long && (
          <text x={svgW / 2} y="14" textAnchor="middle" fontSize="8"
            fill={hexToRgba(accent, 0.4)} fontFamily="monospace">
            1,000+ mi
          </text>
        )}
      </svg>
    </div>
  );
}

/* ── Main export ─────────────────────────────────────────────────────────── */
export default function CityFoodMap() {
  const { lang } = useLang();
  const [activeForm, setActiveForm] = useState<string | null>(null);
  const [emphasis, setEmphasis] = useState<"conv" | "vert" | "both">("both");

  const activeUf: UrbanForm | undefined = URBAN_FORMS.find((f) => f.key === activeForm);

  return (
    <div className="holo rounded-2xl overflow-hidden">
      <style>{STYLE}</style>

      {/* section header */}
      <div className="px-6 pt-6 pb-4 border-b border-leaf-500/10">
        <p className="label-mono text-xs text-leaf-500/60 mb-1">05 ·{" "}
          <T v={{ en: "URBAN FOOD INFRASTRUCTURE", zh: "城市食物基础设施" }} />
        </p>
        <h2 className="display text-xl md:text-2xl text-ghost-100 mb-1">
          <T v={{ en: "City Food Map", zh: "城市食物地图" }} />
        </h2>
        <p className="text-ghost-400 text-sm max-w-xl">
          <T v={{
            en: "Five ways a city farms — and what happens when the supply chain collapses to near-zero.",
            zh: "城市农场的五种形态——以及当供应链压缩到趋近于零时，发生了什么。",
          }} />
        </p>
      </div>

      {/* PART A: eco-city SVG */}
      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-0">
        {/* SVG panel */}
        <div className="md:col-span-2 p-4 md:p-6 grid-bg">
          <EcoCity active={activeForm} onHover={setActiveForm} />
          {/* legend row */}
          <div className="mt-3 flex flex-wrap gap-3">
            {URBAN_FORMS.map((f) => (
              <button
                key={f.key}
                onClick={() => setActiveForm(activeForm === f.key ? null : f.key)}
                className={`flex items-center gap-1.5 label-mono text-[0.65rem] px-2.5 py-1 rounded border transition ${
                  activeForm === f.key
                    ? "border-current bg-current/10"
                    : "border-ghost-700/30 text-ghost-500 hover:border-ghost-600/50"
                }`}
                style={activeForm === f.key ? { color: f.accent, borderColor: f.accent } : {}}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: f.accent }} />
                <T v={f.name} />
              </button>
            ))}
          </div>
        </div>

        {/* detail panel */}
        <div className="md:col-span-1 border-t md:border-t-0 md:border-l border-ghost-700/20 p-5 flex flex-col justify-center min-h-[200px]">
          {activeUf ? (
            <div className="space-y-3" key={activeUf.key}>
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full flex-shrink-0"
                  style={{ background: activeUf.accent }}
                />
                <span className="label-mono text-xs" style={{ color: activeUf.accent }}>
                  <T v={activeUf.name} />
                </span>
              </div>
              <p className="text-ghost-200 text-sm leading-relaxed">
                <T v={activeUf.gloss} />
              </p>
              {/* accent rule */}
              <div className="h-px mt-2" style={{ background: hexToRgba(activeUf.accent, 0.25) }} />
            </div>
          ) : (
            <div className="text-center space-y-2 opacity-50">
              <div className="text-2xl" aria-hidden>⬡</div>
              <p className="label-mono text-xs text-ghost-500">
                <T v={{ en: "Hover a hotspot", zh: "悬停一个节点" }} />
              </p>
            </div>
          )}
        </div>
      </div>

      {/* rule */}
      <div className="rule-leaf mx-6" />

      {/* PART B: food-mile collapse */}
      <div className="px-6 pb-6 pt-4 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-2">
          <div>
            <p className="label-mono text-xs text-aqua-500/60 mb-1">
              <T v={{ en: "FOOD-MILE COLLAPSE", zh: "食物里程的压缩" }} />
            </p>
            <h3 className="text-ghost-100 text-base font-medium">
              <T v={{ en: "From continent to corridor", zh: "从大陆到走廊" }} />
            </h3>
          </div>
        </div>

        <FoodMileTracks emphasis={emphasis} setEmphasis={setEmphasis} />

        {/* caption */}
        <p className="text-ghost-500 text-xs leading-relaxed max-w-2xl mt-4 border-l-2 border-leaf-500/30 pl-3">
          <T v={{
            en: "Food shifts from something a city imports to something a city is built to produce — a utility woven in beside water, power and transit.",
            zh: "食物，从城市所进口之物，转变为城市被建造来生产之物——与水、电、交通并列，成为一项编织进城市生活肌理的公共事业。",
          }} />
        </p>
      </div>
    </div>
  );
}
