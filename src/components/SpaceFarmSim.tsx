"use client";

import { T, useLang } from "./lang";
import type { Bi } from "./lang";
import { useState } from "react";
import { HABITATS, LOOP_NODES, type Habitat, type LoopNode } from "./content";

/* ── pentagon geometry ── */
const CX = 180;
const CY = 180;
const R = 120;

function pentagonPoint(i: number): { x: number; y: number } {
  const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
  return { x: CX + R * Math.cos(angle), y: CY + R * Math.sin(angle) };
}

const NODE_POINTS = LOOP_NODES.map((_, i) => pentagonPoint(i));

/* Build directed cycle paths: 0→1→2→3→4→0 */
function cyclePathD(from: number, to: number): string {
  const f = NODE_POINTS[from];
  const t = NODE_POINTS[to];
  /* slight quadratic curve away from center for visual clarity */
  const mx = (f.x + t.x) / 2;
  const my = (f.y + t.y) / 2;
  const dx = mx - CX;
  const dy = my - CY;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const cx2 = mx + (dx / len) * 22;
  const cy2 = my + (dy / len) * 22;
  return `M ${f.x} ${f.y} Q ${cx2} ${cy2} ${t.x} ${t.y}`;
}

/* Arrowhead marker id per node accent */
function markerId(nodeKey: string) {
  return `arrow-${nodeKey}`;
}

/* Background hints per habitat key */
function HabitatBg({ habitatKey }: { habitatKey: string }) {
  if (habitatKey === "iss") {
    /* starfield */
    return (
      <div className="absolute inset-0 overflow-hidden rounded-xl pointer-events-none" aria-hidden>
        {Array.from({ length: 28 }, (_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-ghost-100 animate-pulse"
            style={{
              width: i % 3 === 0 ? 2 : 1,
              height: i % 3 === 0 ? 2 : 1,
              top: `${(i * 37 + 5) % 100}%`,
              left: `${(i * 53 + 3) % 100}%`,
              opacity: 0.3 + (i % 4) * 0.1,
              animationDelay: `${(i * 0.3) % 2}s`,
            }}
          />
        ))}
      </div>
    );
  }
  if (habitatKey === "mars") {
    /* dusty red haze */
    return (
      <div
        className="absolute inset-0 rounded-xl pointer-events-none"
        aria-hidden
        style={{ background: "radial-gradient(ellipse at 60% 80%, rgba(255,84,112,0.10) 0%, transparent 70%)" }}
      />
    );
  }
  if (habitatKey === "sub") {
    /* deep blue shimmer */
    return (
      <div
        className="absolute inset-0 rounded-xl pointer-events-none"
        aria-hidden
        style={{ background: "radial-gradient(ellipse at 30% 60%, rgba(196,107,255,0.09) 0%, transparent 70%)" }}
      />
    );
  }
  if (habitatKey === "polar") {
    /* ice glint */
    return (
      <div
        className="absolute inset-0 rounded-xl pointer-events-none"
        aria-hidden
        style={{ background: "radial-gradient(ellipse at 50% 20%, rgba(95,230,238,0.08) 0%, transparent 65%)" }}
      />
    );
  }
  if (habitatKey === "moon") {
    /* grey dust */
    return (
      <div
        className="absolute inset-0 rounded-xl pointer-events-none"
        aria-hidden
        style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(136,153,144,0.08) 0%, transparent 70%)" }}
      />
    );
  }
  if (habitatKey === "bunker") {
    /* amber warmth */
    return (
      <div
        className="absolute inset-0 rounded-xl pointer-events-none"
        aria-hidden
        style={{ background: "radial-gradient(ellipse at 50% 80%, rgba(245,179,41,0.08) 0%, transparent 65%)" }}
      />
    );
  }
  return null;
}

/* Traveling particle along a loop arc */
function LoopParticle({
  from,
  to,
  accent,
  dur,
  delay,
}: {
  from: number;
  to: number;
  accent: string;
  dur: number;
  delay: number;
}) {
  const d = cyclePathD(from, to);
  return (
    <circle r={3.5} fill={accent} opacity={0.85}>
      <animateMotion
        dur={`${dur}s`}
        begin={`${delay}s`}
        repeatCount="indefinite"
        calcMode="spline"
        keySplines="0.4 0 0.6 1"
      >
        <mpath href={`#path-${from}-${to}`} />
      </animateMotion>
    </circle>
  );
}

export default function SpaceFarmSim() {
  const { lang } = useLang();

  const marsIdx = HABITATS.findIndex((h) => h.key === "mars");
  const [selectedIdx, setSelectedIdx] = useState<number>(marsIdx >= 0 ? marsIdx : 0);
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);

  const selected: Habitat = HABITATS[selectedIdx];

  /* Arc indices: 0→1, 1→2, 2→3, 3→4, 4→0 */
  const arcs: Array<[number, number]> = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 0],
  ];

  /* Particle timing: 3 particles per arc, staggered */
  const ARC_DUR = 2.0;

  const CAPTION: Bi = {
    en: "Off-world, plants are not just food but lungs and plumbing. This is vertical farming at its absolute limit — and the techniques a Mars colony needs to survive are the ones a crowded, warming Earth is beginning to need at home.",
    zh: "在地球之外，植物不只是食物，更是肺与管道。这是垂直农业被推至其绝对极限——而一个火星殖民地为了存活所需的技术，恰恰是一个拥挤、升温的地球，正开始在家园所需的技术。",
  };

  return (
    <section className="holo w-full py-12 px-4 md:px-8">
      {/* ── Section header ── */}
      <header className="mb-8 space-y-1">
        <p className="label-mono aqua-text text-xs tracking-widest uppercase">
          <T v={{ en: "Section 09", zh: "第09节" }} />
        </p>
        <h2 className="display text-2xl md:text-3xl font-bold text-ghost-50 leading-tight">
          <T v={{ en: "Space Farming & the Closed Loop", zh: "太空农业与闭合回路" }} />
        </h2>
        <p className="text-ghost-300 text-sm max-w-2xl leading-relaxed">
          <T
            v={{
              en: "Anywhere humans go beyond Earth, they must bring the conditions for life with them — and close the loop entirely.",
              zh: "人类无论走到地球之外的何处，都必须随身携带生命的条件——并彻底闭合回路。",
            }}
          />
        </p>
      </header>

      {/* ── PART A: Habitat selector ── */}
      <div className="mb-8">
        <p className="label-mono text-ghost-500 text-xs mb-3 tracking-widest uppercase">
          <T v={{ en: "Select habitat", zh: "选择栖息地" }} />
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {HABITATS.map((h, i) => {
            const active = i === selectedIdx;
            return (
              <button
                key={h.key}
                onClick={() => setSelectedIdx(i)}
                className={`
                  px-3 py-1.5 rounded-lg border text-xs font-mono transition-all duration-200
                  ${active
                    ? "border-transparent text-ink-950 font-semibold scale-105 shadow-lg"
                    : "border-ghost-700/50 text-ghost-300 bg-ink-900/60 hover:border-ghost-500 hover:text-ghost-100"
                  }
                `}
                style={
                  active
                    ? { backgroundColor: h.accent, boxShadow: `0 0 14px ${h.accent}55` }
                    : {}
                }
                aria-pressed={active}
              >
                <T v={h.name} />
              </button>
            );
          })}
        </div>

        {/* Habitat detail card */}
        <div
          className="relative rounded-xl border p-4 md:p-5 overflow-hidden transition-all duration-300"
          style={{ borderColor: `${selected.accent}44`, background: `${selected.accent}08` }}
        >
          <HabitatBg habitatKey={selected.key} />
          <div className="relative z-10 space-y-2">
            <h3
              className="display text-lg md:text-xl font-bold"
              style={{ color: selected.accent }}
            >
              <T v={selected.name} />
            </h3>
            <p className="text-ghost-200 text-sm leading-relaxed max-w-xl">
              <T v={selected.gloss} />
            </p>
            <div
              className="inline-flex items-start gap-2 mt-1 px-3 py-2 rounded-lg text-xs font-mono"
              style={{ backgroundColor: `${selected.accent}15`, border: `1px solid ${selected.accent}33` }}
            >
              <span style={{ color: selected.accent }} className="font-semibold shrink-0">
                <T v={{ en: "Challenge:", zh: "挑战：" }} />
              </span>
              <span className="text-ghost-200">
                <T v={selected.challenge} />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── PART B: Closed ecological loop ── */}
      <div className="mb-6">
        <p className="label-mono text-ghost-500 text-xs mb-4 tracking-widest uppercase">
          <T v={{ en: "Bioregenerative closed loop", zh: "生物再生闭合回路" }} />
        </p>

        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* SVG ring diagram */}
          <div className="flex-shrink-0 mx-auto lg:mx-0">
            <svg
              width={360}
              height={360}
              viewBox="0 0 360 360"
              className="overflow-visible"
              aria-label={lang === "en" ? "Closed bioregenerative loop diagram" : "闭合生物再生回路图"}
            >
              {/* Defs: arrowhead markers + path refs */}
              <defs>
                {LOOP_NODES.map((node) => (
                  <marker
                    key={node.key}
                    id={markerId(node.key)}
                    markerWidth={7}
                    markerHeight={7}
                    refX={6}
                    refY={3.5}
                    orient="auto"
                  >
                    <polygon points="0 0, 7 3.5, 0 7" fill={node.accent} opacity={0.85} />
                  </marker>
                ))}
                {arcs.map(([from, to]) => (
                  <path
                    key={`def-${from}-${to}`}
                    id={`path-${from}-${to}`}
                    d={cyclePathD(from, to)}
                    fill="none"
                  />
                ))}
              </defs>

              {/* Grid-bg radial rings */}
              <circle cx={CX} cy={CY} r={R + 45} stroke="#37e08a08" strokeWidth={1} fill="none" />
              <circle cx={CX} cy={CY} r={R} stroke="#37e08a0a" strokeWidth={1} fill="none" />

              {/* Arc paths (rendered twice: stroke then animateMotion reference) */}
              {arcs.map(([from, to]) => {
                const srcNode = LOOP_NODES[from];
                return (
                  <path
                    key={`arc-${from}-${to}`}
                    d={cyclePathD(from, to)}
                    fill="none"
                    stroke={srcNode.accent}
                    strokeWidth={1.5}
                    strokeDasharray="4 3"
                    opacity={0.45}
                    markerEnd={`url(#${markerId(srcNode.key)})`}
                  />
                );
              })}

              {/* Animated particles */}
              {arcs.map(([from, to], arcIdx) => {
                const srcNode = LOOP_NODES[from];
                return [0, 1, 2].map((p) => (
                  <LoopParticle
                    key={`particle-${from}-${to}-${p}`}
                    from={from}
                    to={to}
                    accent={srcNode.accent}
                    dur={ARC_DUR}
                    delay={arcIdx * (ARC_DUR / 5) + p * (ARC_DUR / 3)}
                  />
                ));
              })}

              {/* Node discs */}
              {LOOP_NODES.map((node, i) => {
                const pt = NODE_POINTS[i];
                const hovered = hoveredNode === i;
                const DISC_R = 32;
                return (
                  <g
                    key={node.key}
                    role="button"
                    tabIndex={0}
                    aria-label={lang === "en" ? node.name.en : node.name.zh}
                    onMouseEnter={() => setHoveredNode(i)}
                    onMouseLeave={() => setHoveredNode(null)}
                    onFocus={() => setHoveredNode(i)}
                    onBlur={() => setHoveredNode(null)}
                    style={{ cursor: "pointer" }}
                  >
                    {/* Glow ring */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={DISC_R + 6}
                      fill="none"
                      stroke={node.accent}
                      strokeWidth={hovered ? 2 : 0.8}
                      opacity={hovered ? 0.55 : 0.2}
                      style={{ transition: "all 0.2s" }}
                    />
                    {/* Fill disc */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={DISC_R}
                      fill={`${node.accent}18`}
                      stroke={node.accent}
                      strokeWidth={hovered ? 2 : 1.5}
                      opacity={1}
                      style={{ transition: "all 0.2s", filter: hovered ? `drop-shadow(0 0 8px ${node.accent}88)` : undefined }}
                    />
                    {/* Node label (name) */}
                    <text
                      x={pt.x}
                      y={pt.y - 5}
                      textAnchor="middle"
                      fontSize={9}
                      fontFamily="'JetBrains Mono', monospace"
                      fontWeight={700}
                      fill={node.accent}
                      letterSpacing="0.05em"
                    >
                      {node.name[lang].toUpperCase()}
                    </text>
                    {/* Gloss preview (short) */}
                    {hovered && (
                      <text
                        x={pt.x}
                        y={pt.y + 8}
                        textAnchor="middle"
                        fontSize={6.5}
                        fontFamily="'Space Grotesk', sans-serif"
                        fill="#c8d4cc"
                        opacity={0.85}
                      >
                        {lang === "en"
                          ? node.gloss.en.slice(0, 28) + (node.gloss.en.length > 28 ? "…" : "")
                          : node.gloss.zh.slice(0, 14) + (node.gloss.zh.length > 14 ? "…" : "")}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Center label — breathe animation */}
              <g>
                <circle cx={CX} cy={CY} r={46} fill="#0a1a0e" stroke="#37e08a18" strokeWidth={1} />
                <text
                  x={CX}
                  y={CY - 11}
                  textAnchor="middle"
                  fontSize={8}
                  fontFamily="'JetBrains Mono', monospace"
                  fontWeight={700}
                  letterSpacing="0.12em"
                  fill="#37e08a"
                  style={{ animation: "breathe 3s ease-in-out infinite" }}
                >
                  CLOSED LOOP
                </text>
                <text
                  x={CX}
                  y={CY + 1}
                  textAnchor="middle"
                  fontSize={8}
                  fontFamily="'JetBrains Mono', monospace"
                  fontWeight={700}
                  letterSpacing="0.08em"
                  fill="#37e08a"
                  style={{ animation: "breathe 3s ease-in-out infinite" }}
                >
                  闭环
                </text>
                <text
                  x={CX}
                  y={CY + 14}
                  textAnchor="middle"
                  fontSize={5.5}
                  fontFamily="'Space Grotesk', sans-serif"
                  fill="#7ab88a"
                  opacity={0.75}
                >
                  nothing leaves the cycle
                </text>
                <text
                  x={CX}
                  y={CY + 24}
                  textAnchor="middle"
                  fontSize={5.5}
                  fontFamily="'Space Grotesk', sans-serif"
                  fill="#7ab88a"
                  opacity={0.75}
                >
                  没有什么离开循环
                </text>
              </g>
            </svg>
          </div>

          {/* Node list — hover state or full list */}
          <div className="flex-1 space-y-2 min-w-0">
            <p className="label-mono text-ghost-500 text-xs mb-3 tracking-widest uppercase">
              <T v={{ en: "Loop nodes", zh: "回路节点" }} />
            </p>
            {LOOP_NODES.map((node, i) => {
              const active = hoveredNode === i;
              return (
                <div
                  key={node.key}
                  className="flex items-start gap-3 px-3 py-2.5 rounded-lg border transition-all duration-200"
                  style={{
                    borderColor: active ? `${node.accent}55` : `${node.accent}1a`,
                    background: active ? `${node.accent}12` : `${node.accent}06`,
                  }}
                  onMouseEnter={() => setHoveredNode(i)}
                  onMouseLeave={() => setHoveredNode(null)}
                >
                  <div
                    className="w-2.5 h-2.5 rounded-full mt-0.5 flex-shrink-0"
                    style={{ backgroundColor: node.accent, boxShadow: active ? `0 0 6px ${node.accent}` : undefined }}
                  />
                  <div className="min-w-0">
                    <span
                      className="font-mono text-xs font-semibold block"
                      style={{ color: node.accent }}
                    >
                      <T v={node.name} />
                    </span>
                    <span className="text-ghost-400 text-xs leading-relaxed">
                      <T v={node.gloss} />
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Loop direction legend */}
            <div className="mt-3 px-3 py-2 rounded-lg border border-leaf-600/10 bg-leaf-600/05 text-xs text-ghost-400 leading-snug">
              <span className="text-leaf-400 font-mono font-semibold">
                <T v={{ en: "Cycle:", zh: "循环：" }} />
              </span>{" "}
              <T
                v={{
                  en: "Energy → Plants → Crew → Air recycling → Waste & water → Plants",
                  zh: "能量 → 植物 → 乘员 → 空气循环 → 废物与水 → 植物",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Bilingual caption ── */}
      <div className="rule-leaf pt-6 mt-2">
        <blockquote className="text-ghost-300 text-sm leading-relaxed max-w-2xl italic border-l-2 border-leaf-600/30 pl-4">
          <T v={CAPTION} />
        </blockquote>
      </div>
    </section>
  );
}
