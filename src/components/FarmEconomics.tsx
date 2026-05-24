"use client";

import { T, useLang } from "./lang";
import type { Bi } from "./lang";
import { useState } from "react";
import { ECON_AXES, FARM_MODELS, CROP_FIT, type EconAxis, type FarmModel, type CropFit } from "./content";

/* ── helpers ──────────────────────────────────────────────────────────── */

/** Convert polar coordinates to SVG cartesian. origin = (cx, cy), angle 0 = top. */
function polar(cx: number, cy: number, r: number, angleDeg: number): [number, number] {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

/** Build an SVG polygon points string from a score Record and axis order. */
function buildPolygon(
  cx: number,
  cy: number,
  maxR: number,
  axes: EconAxis[],
  scores: Record<string, number>,
): string {
  const n = axes.length;
  return axes
    .map((axis, i) => {
      const r = ((scores[axis.key] ?? 0) / 100) * maxR;
      const angle = (360 / n) * i;
      const [x, y] = polar(cx, cy, r, angle);
      return `${x},${y}`;
    })
    .join(" ");
}

/* ── sub-components ───────────────────────────────────────────────────── */

function RadarGrid({
  cx,
  cy,
  maxR,
  axes,
  rings = 4,
}: {
  cx: number;
  cy: number;
  maxR: number;
  axes: EconAxis[];
  rings?: number;
}) {
  const n = axes.length;
  const ringValues = Array.from({ length: rings }, (_, i) => ((i + 1) / rings) * maxR);
  return (
    <g>
      {/* concentric polygon rings */}
      {ringValues.map((r, ri) => {
        const pts = axes
          .map((_, i) => {
            const angle = (360 / n) * i;
            const [x, y] = polar(cx, cy, r, angle);
            return `${x},${y}`;
          })
          .join(" ");
        return (
          <polygon
            key={ri}
            points={pts}
            fill="none"
            stroke="#37e08a"
            strokeWidth="0.5"
            strokeOpacity={0.12 + ri * 0.04}
          />
        );
      })}
      {/* axis spokes */}
      {axes.map((_, i) => {
        const angle = (360 / n) * i;
        const [x, y] = polar(cx, cy, maxR, angle);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={x}
            y2={y}
            stroke="#37e08a"
            strokeWidth="0.5"
            strokeOpacity={0.2}
          />
        );
      })}
      {/* ring labels (percentage) */}
      {ringValues.map((r, ri) => {
        const pct = Math.round(((ri + 1) / rings) * 100);
        const [x, y] = polar(cx, cy, r, 0);
        return (
          <text
            key={ri}
            x={x}
            y={y - 3}
            textAnchor="middle"
            fontSize="7"
            fill="#37e08a"
            fillOpacity={0.35}
            fontFamily="monospace"
          >
            {pct}
          </text>
        );
      })}
    </g>
  );
}

function AxisLabels({
  cx,
  cy,
  maxR,
  axes,
  lang,
}: {
  cx: number;
  cy: number;
  maxR: number;
  axes: EconAxis[];
  lang: "en" | "zh";
}) {
  const n = axes.length;
  const labelR = maxR + 22;
  return (
    <g>
      {axes.map((axis, i) => {
        const angle = (360 / n) * i;
        const [x, y] = polar(cx, cy, labelR, angle);
        // short abbreviations for the radar labels to keep it tidy
        const shortEn: Record<string, string> = {
          capex: "CAPEX",
          energy: "ENERGY",
          yield: "YIELD",
          climate: "CLIMATE",
          labor: "LABOR",
          range: "RANGE",
        };
        const shortZh: Record<string, string> = {
          capex: "资本",
          energy: "能源",
          yield: "产量",
          climate: "气候",
          labor: "劳动",
          range: "作物",
        };
        const label = lang === "zh" ? (shortZh[axis.key] ?? axis.name.zh) : (shortEn[axis.key] ?? axis.name.en);
        const anchor =
          x < cx - 5 ? "end" : x > cx + 5 ? "start" : "middle";
        const dy = y < cy - 5 ? -4 : y > cy + 5 ? 10 : 4;
        return (
          <text
            key={axis.key}
            x={x}
            y={y + dy}
            textAnchor={anchor}
            fontSize={lang === "zh" ? "8.5" : "7.5"}
            fill="#c4e8c8"
            fontFamily={lang === "zh" ? "'Noto Serif SC', serif" : "monospace"}
            fontWeight="500"
            letterSpacing={lang === "zh" ? "0" : "0.04em"}
          >
            {label}
          </text>
        );
      })}
    </g>
  );
}

/* ── PART A — Radar ────────────────────────────────────────────────────── */

function RadarChart({ activeKeys }: { activeKeys: Set<string> }) {
  const { lang } = useLang();
  const cx = 160;
  const cy = 155;
  const maxR = 110;

  return (
    <svg
      viewBox="0 0 320 310"
      className="w-full max-w-sm mx-auto"
      aria-label={lang === "zh" ? "农场经济学雷达图" : "Farm economics radar chart"}
    >
      <RadarGrid cx={cx} cy={cy} maxR={maxR} axes={ECON_AXES} rings={4} />
      <AxisLabels cx={cx} cy={cy} maxR={maxR} axes={ECON_AXES} lang={lang} />

      {/* model polygons — render back to front */}
      {[...FARM_MODELS].reverse().map((model) => {
        const active = activeKeys.has(model.key);
        const pts = buildPolygon(cx, cy, maxR, ECON_AXES, model.scores);
        return (
          <polygon
            key={model.key}
            points={pts}
            fill={model.accent}
            fillOpacity={active ? 0.18 : 0.04}
            stroke={model.accent}
            strokeWidth={active ? 2 : 0.8}
            strokeOpacity={active ? 0.85 : 0.25}
            style={{ transition: "fill-opacity 0.3s, stroke-opacity 0.3s, stroke-width 0.3s" }}
          />
        );
      })}

      {/* dots at each vertex for active models */}
      {FARM_MODELS.map((model) => {
        if (!activeKeys.has(model.key)) return null;
        const n = ECON_AXES.length;
        return ECON_AXES.map((axis, i) => {
          const r = ((model.scores[axis.key] ?? 0) / 100) * maxR;
          const angle = (360 / n) * i;
          const [x, y] = polar(cx, cy, r, angle);
          return (
            <circle
              key={`${model.key}-${axis.key}`}
              cx={x}
              cy={y}
              r={2.5}
              fill={model.accent}
              fillOpacity={0.9}
            />
          );
        });
      })}
    </svg>
  );
}

/* ── PART B — Crop Fit Bars ─────────────────────────────────────────────── */

function cropBarColor(fit: number): string {
  // high fit → leaf-green, medium → aqua, low → solar-muted
  if (fit >= 85) return "#37e08a";
  if (fit >= 65) return "#2ad2dd";
  if (fit >= 50) return "#7fd4a0";
  return "#c4922a";
}

function CropBars() {
  return (
    <div className="space-y-3">
      {CROP_FIT.map((item, idx) => {
        const color = cropBarColor(item.fit);
        const isStaple = item.key === "staple";
        return (
          <div key={item.key} className="group">
            <div className="flex items-baseline justify-between gap-2 mb-1">
              <span
                className={`text-sm font-medium ${isStaple ? "text-ghost-400" : "text-ghost-100"}`}
                style={isStaple ? {} : { color }}
              >
                <T v={item.crop} />
              </span>
              <span className="mono tnum text-xs text-ghost-400">{item.fit}%</span>
            </div>
            {/* bar track */}
            <div className="relative h-5 rounded overflow-hidden bg-ink-800 border border-ink-700">
              <div
                className="h-full rounded transition-all duration-700 ease-out"
                style={{
                  width: `${item.fit}%`,
                  background: isStaple
                    ? `linear-gradient(90deg, #5a4010, #7a5820)`
                    : `linear-gradient(90deg, ${color}22, ${color})`,
                  boxShadow: isStaple ? "none" : `0 0 10px ${color}44`,
                  animationDelay: `${idx * 80}ms`,
                }}
              />
              {/* note text inside / beside bar */}
              <span
                className={`absolute inset-y-0 left-2 flex items-center text-[0.6rem] leading-tight ${isStaple ? "text-ghost-500" : "text-ghost-300"}`}
                style={{ pointerEvents: "none" }}
              >
                <T v={item.note} />
              </span>
            </div>
            {/* cliff annotation */}
            {isStaple && (
              <div className="mt-1 flex items-center gap-1.5">
                <span className="text-[0.6rem] text-solar-500" style={{ color: "#f5b329" }}>
                  ▼
                </span>
                <span className="text-[0.6rem] text-ghost-400 italic">
                  <T v={{ en: "calorie staples — field economics no lamp can beat", zh: "热量主粮——田间经济学，没有灯能击败" }} />
                </span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ── MODEL DETAIL PANEL ─────────────────────────────────────────────────── */

function ModelDetail({ model }: { model: FarmModel }) {
  return (
    <div
      className="rounded-lg border px-4 py-3 text-sm transition-all duration-300"
      style={{
        borderColor: `${model.accent}44`,
        background: `${model.accent}0a`,
      }}
    >
      <div className="flex items-center gap-2 mb-1">
        <span className="h-2 w-2 rounded-full" style={{ background: model.accent }} />
        <span className="display font-semibold text-ghost-100">
          <T v={model.name} />
        </span>
        <span className="mono text-[0.65rem] text-ghost-400 ml-auto">
          <T v={model.era} />
        </span>
      </div>
      <p className="text-xs text-ghost-300 leading-relaxed">
        <T v={model.gloss} />
      </p>
    </div>
  );
}

/* ── ROOT COMPONENT ─────────────────────────────────────────────────────── */

export default function FarmEconomics() {
  const { lang } = useLang();

  // All models active by default
  const [activeKeys, setActiveKeys] = useState<Set<string>>(
    new Set(FARM_MODELS.map((m) => m.key))
  );
  const [focusKey, setFocusKey] = useState<string | null>(null);

  function toggleModel(key: string) {
    setActiveKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        if (next.size === 1) return next; // keep at least one
        next.delete(key);
        if (focusKey === key) setFocusKey(null);
      } else {
        next.add(key);
      }
      return next;
    });
  }

  function selectModel(key: string) {
    setFocusKey((prev) => (prev === key ? null : key));
    setActiveKeys((prev) => {
      if (!prev.has(key)) {
        const next = new Set(prev);
        next.add(key);
        return next;
      }
      return prev;
    });
  }

  const focusedModel = focusKey ? FARM_MODELS.find((m) => m.key === focusKey) ?? null : null;

  return (
    <section className="holo rounded-2xl p-5 md:p-8 space-y-8">
      {/* ── header ── */}
      <div className="text-center space-y-2">
        <p className="label-mono text-xs tracking-widest" style={{ color: "#37e08a" }}>
          <T v={{ en: "SECTION 08 — ECONOMICS", zh: "第08节 — 经济学" }} />
        </p>
        <h2 className="display text-xl md:text-3xl text-ghost-50 font-bold">
          <T v={{ en: "Farm Economics Engine", zh: "农场经济学引擎" }} />
        </h2>
        <p className="text-xs text-ghost-300 max-w-2xl mx-auto leading-relaxed">
          <T
            v={{
              en: "The biology is solved; the economics is the hard part. Bet on vertical farming and you are really betting that clean-energy and automation costs keep falling faster than land, water and climate-risk costs keep rising.",
              zh: "生物学已被解决；难的是经济学。押注垂直农业，你其实是在押：清洁能源与自动化的成本持续下降，快过土地、水与气候风险的成本持续上升。",
            }}
          />
        </p>
      </div>

      <div className="h-px rule-leaf opacity-30" />

      {/* ── PART A: RADAR ── */}
      <div>
        <h3 className="label-mono text-xs tracking-widest mb-4 text-center" style={{ color: "#2ad2dd" }}>
          <T v={{ en: "— COMPARATIVE ECONOMICS RADAR —", zh: "— 经济学对比雷达 —" }} />
        </h3>

        {/* model toggle buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {FARM_MODELS.map((model) => {
            const isActive = activeKeys.has(model.key);
            const isFocused = focusKey === model.key;
            return (
              <button
                key={model.key}
                onClick={() => selectModel(model.key)}
                onDoubleClick={() => toggleModel(model.key)}
                title={lang === "zh" ? "单击聚焦，双击切换显示" : "Click to focus, double-click to toggle"}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs transition-all duration-200 border"
                style={{
                  borderColor: isActive ? `${model.accent}66` : "#2a2a2a",
                  background: isFocused
                    ? `${model.accent}25`
                    : isActive
                    ? `${model.accent}0d`
                    : "transparent",
                  color: isActive ? model.accent : "#4a5568",
                  boxShadow: isFocused ? `0 0 12px ${model.accent}44` : "none",
                }}
                aria-pressed={isActive}
              >
                <span
                  className="h-2 w-2 rounded-full flex-shrink-0"
                  style={{
                    background: isActive ? model.accent : "#2a2a2a",
                    boxShadow: isActive ? `0 0 6px ${model.accent}` : "none",
                  }}
                />
                <span className={lang === "zh" ? "zh" : "display font-medium"}>
                  <T v={model.name} />
                </span>
              </button>
            );
          })}
        </div>

        {/* axis legend strip */}
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mb-4">
          {ECON_AXES.map((axis) => (
            <span key={axis.key} className="mono text-[0.6rem] text-ghost-400 tracking-wider">
              {axis.key.toUpperCase()}: <span className="text-ghost-300"><T v={axis.name} /></span>
            </span>
          ))}
        </div>

        {/* radar SVG */}
        <div className="terminal rounded-xl p-3 grid-bg">
          <RadarChart activeKeys={activeKeys} />
        </div>

        {/* model detail panel for focused model */}
        {focusedModel && (
          <div className="mt-3">
            <ModelDetail model={focusedModel} />
          </div>
        )}

        {/* score table for active models */}
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-[0.65rem] border-collapse">
            <thead>
              <tr className="border-b border-ink-700">
                <th className="text-left py-1.5 pr-3 mono text-ghost-500 font-normal">
                  <T v={{ en: "AXIS", zh: "维度" }} />
                </th>
                {FARM_MODELS.map((m) => (
                  <th
                    key={m.key}
                    className="text-right py-1.5 px-2 mono font-normal"
                    style={{ color: activeKeys.has(m.key) ? m.accent : "#374151" }}
                  >
                    <T v={m.name} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ECON_AXES.map((axis, ri) => (
                <tr
                  key={axis.key}
                  className={`border-b border-ink-800 transition-colors ${ri % 2 === 0 ? "bg-ink-900/30" : ""}`}
                >
                  <td className="py-1.5 pr-3 text-ghost-400">
                    <T v={axis.name} />
                  </td>
                  {FARM_MODELS.map((m) => {
                    const val = m.scores[axis.key] ?? 0;
                    const isActive = activeKeys.has(m.key);
                    return (
                      <td
                        key={m.key}
                        className="text-right px-2 py-1.5 mono tnum"
                        style={{ color: isActive ? m.accent : "#374151" }}
                      >
                        {val}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="h-px rule-leaf opacity-20" />

      {/* ── PART B: CROP FIT BARS ── */}
      <div>
        <h3 className="label-mono text-xs tracking-widest mb-1 text-center" style={{ color: "#c46bff" }}>
          <T v={{ en: "— CROP ECONOMIC FIT —", zh: "— 作物经济适配度 —" }} />
        </h3>
        <p className="text-xs text-ghost-400 text-center mb-5">
          <T
            v={{
              en: "How well each crop pencils out in a vertical farm today",
              zh: "各作物今日在垂直农场中的经济可行性",
            }}
          />
        </p>

        {/* fit gradient legend */}
        <div className="flex items-center gap-2 justify-end mb-3">
          <span className="text-[0.6rem] text-ghost-500">
            <T v={{ en: "fit →", zh: "适配 →" }} />
          </span>
          <div
            className="h-2 w-24 rounded-full"
            style={{ background: "linear-gradient(90deg, #c4922a, #2ad2dd, #37e08a)" }}
          />
          <span className="text-[0.6rem] text-ghost-500">100</span>
        </div>

        <div className="terminal rounded-xl p-4">
          <CropBars />
        </div>

        {/* cliff annotation banner */}
        <div
          className="mt-3 rounded-lg border px-4 py-2.5 flex items-start gap-3"
          style={{ borderColor: "#f5b32930", background: "#f5b3290a" }}
        >
          <span className="text-lg mt-0.5" style={{ color: "#f5b329" }}>⚡</span>
          <p className="text-xs text-ghost-300 leading-relaxed">
            <T
              v={{
                en: "The cliff between herbs and wheat is not a botanical accident. Leafy greens and herbs are light, fast, fragile and valuable — the math works today. Staple grains are calorie-dense and margin-thin — field economics with free sunlight wins by an order of magnitude. The vertical farm is not trying to replace the field; it is trying to fortify the fresh, perishable, locally-critical supply.",
                zh: "香草与小麦之间的断崖，并非植物学上的偶然。叶菜与香草轻、快、娇、贵——今日账就算得平。主粮卡路里高、利润薄——有免费阳光的田间经济学，赢出一个数量级。垂直农场不是在试图取代田地；它是在试图加固那新鲜的、易腐的、对本地至关重要的供应。",
              }}
            />
          </p>
        </div>
      </div>

      <div className="h-px rule-leaf opacity-20" />

      {/* ── bilingual caption ── */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <p className="text-xs text-ghost-300 leading-relaxed italic">
          <T
            v={{
              en: "The biology is solved; the economics is the hard part — bet on vertical farming and you are really betting clean-energy and automation costs keep falling faster than land, water and climate-risk costs keep rising. Where those curves cross, the farm comes indoors.",
              zh: "生物学已被解决；难的是经济学——押注垂直农业，你其实是在押：清洁能源与自动化的成本持续下降，快过土地、水与气候风险的成本持续上升。在那两条曲线交叉之处，农场便走进室内。",
            }}
          />
        </p>
        <p className="mono text-[0.6rem] text-ghost-500 tracking-wider">
          <T v={{ en: "▸ DATA: ECON_AXES · FARM_MODELS · CROP_FIT", zh: "▸ 数据：ECON_AXES · FARM_MODELS · CROP_FIT" }} />
        </p>
      </div>
    </section>
  );
}
