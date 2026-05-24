"use client";

import { useState, useMemo } from "react";
import { T, useLang } from "./lang";
import type { Bi } from "./lang";
import { AG_REVOLUTIONS, type AgEra } from "./content";

/* ─── layout constants ─────────────────────────────────────── */
const W = 800;
const H = 320;
const PAD_LEFT = 48;
const PAD_RIGHT = 32;
const PAD_TOP = 28;
const PAD_BOTTOM = 44;

const CHART_W = W - PAD_LEFT - PAD_RIGHT;
const CHART_H = H - PAD_TOP - PAD_BOTTOM;

/* map output (4..99) → chart y (inverted) */
function outputToY(output: number): number {
  const pct = (output - 4) / (99 - 4);
  return PAD_TOP + CHART_H * (1 - pct);
}

/* map era index (0..8) → chart x */
function idxToX(i: number): number {
  return PAD_LEFT + (i / (AG_REVOLUTIONS.length - 1)) * CHART_W;
}

/* build SVG smooth cubic bezier path through points */
function smoothPath(pts: [number, number][]): string {
  if (pts.length < 2) return "";
  let d = `M ${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const cpx = (prev[0] + curr[0]) / 2;
    d += ` C ${cpx},${prev[1]} ${cpx},${curr[1]} ${curr[0]},${curr[1]}`;
  }
  return d;
}

/* hex to rgba helper */
function hexAlpha(hex: string, a: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a})`;
}

/* ─── gradient stops for fill ──────────────────────────────── */
const FILL_GRADIENT = [
  { offset: "0%", color: "rgba(55,224,138,0.18)" },
  { offset: "50%", color: "rgba(42,210,221,0.12)" },
  { offset: "100%", color: "rgba(196,107,255,0.22)" },
];

/* ─── main component ───────────────────────────────────────── */
export default function AgricultureLadder() {
  const { lang } = useLang();
  const [selected, setSelected] = useState<string>(AG_REVOLUTIONS[AG_REVOLUTIONS.length - 1].key);

  const selectedEra = useMemo(
    () => AG_REVOLUTIONS.find((e) => e.key === selected) ?? AG_REVOLUTIONS[AG_REVOLUTIONS.length - 1],
    [selected]
  );

  const points = useMemo<[number, number][]>(
    () => AG_REVOLUTIONS.map((e, i) => [idxToX(i), outputToY(e.output)]),
    []
  );

  const linePath = smoothPath(points);

  /* closed area path: line + descend + floor back */
  const areaPath = useMemo(() => {
    const floorY = PAD_TOP + CHART_H;
    return (
      linePath +
      ` L ${points[points.length - 1][0]},${floorY}` +
      ` L ${points[0][0]},${floorY} Z`
    );
  }, [linePath, points]);

  /* y-axis ticks */
  const yTicks = [0, 25, 50, 75, 100];

  const caption: Bi = {
    en: "Each revolution wrests one more variable from nature. The field gave way to the system — and the curve keeps rising.",
    zh: "每一次革命，从自然手中再夺一个变量。田野让位于系统——而那条曲线，仍在上升。",
  };

  const controlsLabel: Bi = { en: "Brings under control", zh: "纳入控制" };
  const eraLabel: Bi = { en: "Era", zh: "时期" };
  const outputLabel: Bi = { en: "Relative food-production capacity", zh: "相对食物生产能力" };

  return (
    <div className="holo rounded-2xl p-5 md:p-7 w-full">
      {/* header */}
      <div className="mb-6">
        <p className="label-mono text-aqua-400 mb-1">
          <T v={{ en: "Agricultural Revolutions", zh: "农业革命" }} />
        </p>
        <h2 className="display text-2xl md:text-3xl leaf-text font-semibold tracking-tight mb-2">
          <T v={{ en: "The Rising Arc of Control", zh: "控制的上升弧线" }} />
        </h2>
        <p className="text-ghost-300 text-sm max-w-2xl leading-relaxed">
          <T v={caption} />
        </p>
      </div>

      {/* chart */}
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          style={{ minWidth: 340, maxWidth: W }}
          className="block"
          aria-label={lang === "zh" ? "农业革命控制曲线" : "Agricultural revolutions control curve"}
        >
          <defs>
            {/* area fill gradient */}
            <linearGradient id="ag-fill" x1="0%" y1="0%" x2="100%" y2="0%">
              {FILL_GRADIENT.map((s) => (
                <stop key={s.offset} offset={s.offset} stopColor={s.color} />
              ))}
            </linearGradient>
            {/* line stroke gradient */}
            <linearGradient id="ag-line" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#37e08a" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#2ad2dd" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#c46bff" stopOpacity="1" />
            </linearGradient>
            {/* glow filter */}
            <filter id="ag-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {/* selected node pulse */}
            <filter id="ag-pulse" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="7" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* grid lines */}
          {yTicks.map((v) => {
            const yOut = v === 0 ? 4 : v === 100 ? 99 : v;
            const yPos = outputToY(yOut);
            return (
              <g key={v}>
                <line
                  x1={PAD_LEFT}
                  y1={yPos}
                  x2={PAD_LEFT + CHART_W}
                  y2={yPos}
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1"
                />
                <text
                  x={PAD_LEFT - 6}
                  y={yPos + 4}
                  textAnchor="end"
                  fontSize="10"
                  className="tnum"
                  fill="rgba(255,255,255,0.28)"
                  fontFamily="monospace"
                >
                  {v}
                </text>
              </g>
            );
          })}

          {/* y-axis label */}
          <text
            x={10}
            y={PAD_TOP + CHART_H / 2}
            textAnchor="middle"
            fontSize="9"
            fill="rgba(255,255,255,0.22)"
            fontFamily="monospace"
            transform={`rotate(-90, 10, ${PAD_TOP + CHART_H / 2})`}
          >
            {lang === "zh" ? "控制能力" : "control"}
          </text>

          {/* area fill */}
          <path d={areaPath} fill="url(#ag-fill)" />

          {/* curve line */}
          <path
            d={linePath}
            fill="none"
            stroke="url(#ag-line)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#ag-glow)"
          />

          {/* era nodes + x-axis labels */}
          {AG_REVOLUTIONS.map((era, i) => {
            const cx = points[i][0];
            const cy = points[i][1];
            const isSel = era.key === selected;
            const r = isSel ? 9 : 5.5;

            return (
              <g
                key={era.key}
                className="cursor-pointer"
                onClick={() => setSelected(era.key)}
                onMouseEnter={() => setSelected(era.key)}
                role="button"
                aria-pressed={isSel}
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setSelected(era.key); }}
              >
                {/* glow ring for selected */}
                {isSel && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={16}
                    fill={hexAlpha(era.accent, 0.18)}
                    filter="url(#ag-pulse)"
                  />
                )}
                {/* outer ring */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={r + 3}
                  fill={hexAlpha(era.accent, isSel ? 0.2 : 0.08)}
                  stroke={era.accent}
                  strokeWidth={isSel ? 1.5 : 0.5}
                  strokeOpacity={isSel ? 0.7 : 0.3}
                />
                {/* inner fill */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill={isSel ? era.accent : hexAlpha(era.accent, 0.6)}
                  filter={isSel ? "url(#ag-glow)" : undefined}
                />

                {/* x-axis era date (only every 2nd on narrow) */}
                <text
                  x={cx}
                  y={PAD_TOP + CHART_H + 14}
                  textAnchor="middle"
                  fontSize="8"
                  fontFamily="monospace"
                  fill={isSel ? era.accent : "rgba(255,255,255,0.3)"}
                  fontWeight={isSel ? "700" : "400"}
                >
                  {era.era[lang]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* x-axis label */}
      <p className="label-mono text-ghost-500 text-center text-[9px] mt-1 mb-4">
        <T v={eraLabel} />
        {" · "}
        <T v={outputLabel} />
      </p>

      {/* ─── detail panel ─────────────────────────────────────── */}
      <div
        key={selected}
        className="rise-in mt-2 rounded-xl border border-ghost-700/20 bg-ink-900/60 p-5 md:p-6 grid md:grid-cols-2 gap-5"
        style={{ borderColor: hexAlpha(selectedEra.accent, 0.28) }}
      >
        {/* left: era + name + leap */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            {/* accent dot */}
            <span
              className="inline-block w-2.5 h-2.5 rounded-full flex-shrink-0 breathe"
              style={{ background: selectedEra.accent, boxShadow: `0 0 8px ${selectedEra.accent}` }}
            />
            <span
              className="label-mono text-xs"
              style={{ color: selectedEra.accent }}
            >
              <T v={selectedEra.era} />
            </span>
            <span className="label-mono text-ghost-500 text-xs">
              #{AG_REVOLUTIONS.findIndex((e) => e.key === selected) + 1} / 9
            </span>
          </div>

          <h3 className="display text-xl md:text-2xl font-semibold text-ghost-50">
            <T v={selectedEra.name} />
          </h3>

          <p className="text-ghost-200 text-sm leading-relaxed">
            <T v={selectedEra.leap} />
          </p>
        </div>

        {/* right: controls highlight + output */}
        <div className="flex flex-col gap-4 justify-between">
          {/* controls box */}
          <div
            className="rounded-lg px-4 py-3"
            style={{ background: hexAlpha(selectedEra.accent, 0.08), borderLeft: `2px solid ${selectedEra.accent}` }}
          >
            <p className="label-mono text-[10px] mb-1" style={{ color: hexAlpha(selectedEra.accent, 0.7) }}>
              <T v={controlsLabel} />
            </p>
            <p className="text-ghost-100 text-sm font-medium leading-snug">
              <T v={selectedEra.controls} />
            </p>
          </div>

          {/* output meter */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="label-mono text-ghost-500 text-[10px]">
                <T v={{ en: "Relative output", zh: "相对产量" }} />
              </span>
              <span
                className="mono tnum text-lg font-bold"
                style={{ color: selectedEra.accent }}
              >
                {selectedEra.output}
                <span className="text-xs font-normal text-ghost-500 ml-0.5">/99</span>
              </span>
            </div>
            {/* bar track */}
            <div className="w-full h-1.5 rounded-full bg-ink-700/60 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${selectedEra.output}%`,
                  background: `linear-gradient(to right, ${hexAlpha(selectedEra.accent, 0.6)}, ${selectedEra.accent})`,
                  boxShadow: `0 0 8px ${hexAlpha(selectedEra.accent, 0.5)}`,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* era strip — clickable pill row */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {AG_REVOLUTIONS.map((era, i) => {
          const isSel = era.key === selected;
          return (
            <button
              key={era.key}
              onClick={() => setSelected(era.key)}
              className={`label-mono text-[10px] px-2.5 py-1 rounded-full border transition-all duration-200 ${
                isSel ? "opacity-100" : "opacity-50 hover:opacity-80"
              }`}
              style={{
                borderColor: hexAlpha(era.accent, isSel ? 0.7 : 0.3),
                background: isSel ? hexAlpha(era.accent, 0.14) : "transparent",
                color: era.accent,
              }}
            >
              {i + 1}. <T v={era.name} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
