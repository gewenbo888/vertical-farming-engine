"use client";

import { T, useLang } from "./lang";
import type { Bi } from "./lang";
import { useState, useEffect, useRef } from "react";
import { CONTROL_LOOP, AI_TASKS, type ControlStage, type AITask } from "./content";

// ── Sensor state ─────────────────────────────────────────────────────────────
interface SensorReading {
  key: string;
  label: Bi;
  unit: string;
  value: number;
  min: number;
  max: number;
  nominal: number;
  step: number;
  accent: string;
  history: number[];
}

const SENSOR_DEFS: Omit<SensorReading, "value" | "history">[] = [
  { key: "temp",  label: { en: "Temperature", zh: "温度" },   unit: "°C",   min: 18,  max: 26,   nominal: 22,  step: 0.15, accent: "#ff5470" },
  { key: "hum",   label: { en: "Humidity",    zh: "湿度" },   unit: "%",    min: 58,  max: 74,   nominal: 66,  step: 0.5,  accent: "#2ad2dd" },
  { key: "co2",   label: { en: "CO₂",         zh: "二氧化碳" }, unit: "ppm",  min: 820, max: 980,  nominal: 900, step: 5,    accent: "#37e08a" },
  { key: "ec",    label: { en: "EC",           zh: "电导率" },  unit: "mS",  min: 1.2, max: 1.7,  nominal: 1.4, step: 0.02, accent: "#c46bff" },
  { key: "ph",    label: { en: "pH",           zh: "酸碱度" },  unit: "",    min: 5.6, max: 6.4,  nominal: 5.9, step: 0.02, accent: "#f5b329" },
];

const SPARKLINE_LEN = 24;

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function nudge(v: number, step: number, min: number, max: number) {
  const delta = (Math.random() - 0.5) * 2 * step;
  return clamp(v + delta, min, max);
}

function initSensors(): SensorReading[] {
  return SENSOR_DEFS.map((d) => ({
    ...d,
    value: d.nominal,
    history: Array.from({ length: SPARKLINE_LEN }, () => d.nominal),
  }));
}

// ── Ring geometry ─────────────────────────────────────────────────────────────
const CX = 160;
const CY = 160;
const R  = 100;
const LABEL_R = 136;
const NODE_R  = 14;

function stagePos(i: number, total: number) {
  const angle = (2 * Math.PI * i) / total - Math.PI / 2;
  return {
    x: CX + R * Math.cos(angle),
    y: CY + R * Math.sin(angle),
    lx: CX + LABEL_R * Math.cos(angle),
    ly: CY + LABEL_R * Math.sin(angle),
  };
}

// ── Sparkline ──────────────────────────────────────────────────────────────
function Sparkline({ history, accent, min, max }: { history: number[]; accent: string; min: number; max: number }) {
  const W = 64;
  const H = 20;
  const range = max - min || 1;
  const pts = history
    .map((v, i) => {
      const x = (i / (history.length - 1)) * W;
      const y = H - ((v - min) / range) * H;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="overflow-visible">
      <polyline points={pts} fill="none" stroke={accent} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" opacity={0.85} />
    </svg>
  );
}

// ── Ring arc arrows ───────────────────────────────────────────────────────────
function RingArrows({ total, activeIdx }: { total: number; activeIdx: number }) {
  const arcs: React.ReactNode[] = [];
  for (let i = 0; i < total; i++) {
    const from = stagePos(i, total);
    const to   = stagePos((i + 1) % total, total);
    // midpoint arc offset
    const mx = (from.x + to.x) / 2;
    const my = (from.y + to.y) / 2;
    const dx = mx - CX;
    const dy = my - CY;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    // push midpoint slightly outward so the arrow curves away from center
    const qx = mx + (dx / len) * 12;
    const qy = my + (dy / len) * 12;
    const isActive = i === activeIdx;
    const col = isActive ? CONTROL_LOOP[i].accent : "#334155";
    arcs.push(
      <path
        key={`arc-${i}`}
        d={`M${from.x.toFixed(2)},${from.y.toFixed(2)} Q${qx.toFixed(2)},${qy.toFixed(2)} ${to.x.toFixed(2)},${to.y.toFixed(2)}`}
        fill="none"
        stroke={col}
        strokeWidth={isActive ? 2.2 : 1}
        strokeDasharray={isActive ? "none" : "3 4"}
        opacity={isActive ? 1 : 0.35}
        style={{ transition: "stroke 0.4s, opacity 0.4s" }}
      />
    );
  }
  return <>{arcs}</>;
}

// ── Arrowhead marker def ───────────────────────────────────────────────────────
function Defs() {
  return (
    <defs>
      <filter id="glow-leaf" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <filter id="glow-stage" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="5" result="blur" />
        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────
export default function FarmOS() {
  const { lang } = useLang();

  // Control loop animation
  const [activeIdx, setActiveIdx] = useState(0);
  const loopRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Sensor fluctuation
  const [sensors, setSensors] = useState<SensorReading[]>(initSensors);

  // Center label breathe
  const [breathe, setBreathe] = useState(false);

  // ── Effects ──────────────────────────────────────────────────────────────
  useEffect(() => {
    loopRef.current = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CONTROL_LOOP.length);
    }, 900);
    return () => {
      if (loopRef.current) clearInterval(loopRef.current);
    };
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setSensors((prev) =>
        prev.map((s) => {
          const next = nudge(s.value, s.step, s.min, s.max);
          return {
            ...s,
            value: next,
            history: [...s.history.slice(1), next],
          };
        })
      );
    }, 600);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setBreathe((b) => !b), 1800);
    return () => clearInterval(id);
  }, []);

  // ── Helpers ───────────────────────────────────────────────────────────────
  const activeStage = CONTROL_LOOP[activeIdx];

  function fmt(s: SensorReading) {
    if (s.key === "ec" || s.key === "ph") return s.value.toFixed(1);
    if (s.key === "co2") return Math.round(s.value).toString();
    return s.value.toFixed(1);
  }

  function barPct(s: SensorReading) {
    return ((s.value - s.min) / (s.max - s.min)) * 100;
  }

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <section className="w-full">
      <div className="terminal rounded-xl p-4 md:p-6 space-y-6">

        {/* ── Title bar ─────────────────────────────────────────────────── */}
        <div className="flex items-center justify-between gap-3 border-b border-leaf-600/20 pb-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-ghost-700" />
              <span className="w-3 h-3 rounded-full bg-ghost-700" />
              <span className="w-3 h-3 rounded-full bg-ghost-700" />
            </span>
            <span className="label-mono text-ghost-300 truncate">
              FARM OS ·&nbsp;
              <span className="zh">农场操作系统</span>
            </span>
          </div>
          <span className="flex items-center gap-1.5 shrink-0">
            <span className="w-2 h-2 rounded-full bg-leaf-400 pulse" />
            <span className="label-mono text-leaf-400 text-[0.65rem]">
              <T v={{ en: "AUTONOMOUS", zh: "自主运行" }} />
            </span>
          </span>
        </div>

        {/* ── Part A — Closed Control Loop ──────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* SVG ring */}
          <div className="flex justify-center">
            <svg
              viewBox="0 0 320 320"
              width="320"
              height="320"
              className="w-full max-w-xs md:max-w-sm"
              aria-label="Closed control loop"
            >
              <Defs />

              {/* Background ring track */}
              <circle cx={CX} cy={CY} r={R} fill="none" stroke="#1e293b" strokeWidth="1" />

              {/* Arc arrows between stages */}
              <RingArrows total={CONTROL_LOOP.length} activeIdx={activeIdx} />

              {/* Stage nodes */}
              {CONTROL_LOOP.map((stage, i) => {
                const pos = stagePos(i, CONTROL_LOOP.length);
                const isActive = i === activeIdx;
                return (
                  <g key={stage.key}>
                    {/* Glow halo for active */}
                    {isActive && (
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={NODE_R + 6}
                        fill={stage.accent}
                        opacity={0.18}
                        filter="url(#glow-stage)"
                      />
                    )}
                    {/* Node circle */}
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={NODE_R}
                      fill={isActive ? stage.accent : "#1e293b"}
                      stroke={stage.accent}
                      strokeWidth={isActive ? 2 : 1}
                      opacity={isActive ? 1 : 0.55}
                      style={{ transition: "fill 0.4s, opacity 0.4s, stroke-width 0.3s" }}
                    />
                    {/* Stage name label */}
                    <text
                      x={pos.lx}
                      y={pos.ly}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="9"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight={isActive ? "700" : "400"}
                      fill={isActive ? stage.accent : "#64748b"}
                      style={{ transition: "fill 0.4s" }}
                    >
                      {stage.name[lang]}
                    </text>
                  </g>
                );
              })}

              {/* Center "CLOSED LOOP" label */}
              <g>
                <text
                  x={CX}
                  y={CY - 8}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="8"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                  fill="#37e08a"
                  opacity={breathe ? 0.9 : 0.45}
                  style={{ transition: "opacity 1.6s" }}
                  filter="url(#glow-leaf)"
                >
                  CLOSED LOOP
                </text>
                <text
                  x={CX}
                  y={CY + 8}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="8"
                  fontFamily="ui-sans-serif, system-ui, sans-serif"
                  fontWeight="500"
                  fill="#37e08a"
                  opacity={breathe ? 0.9 : 0.45}
                  style={{ transition: "opacity 1.6s" }}
                  className="zh"
                >
                  闭环
                </text>
              </g>
            </svg>
          </div>

          {/* Active stage caption */}
          <div className="space-y-4">
            <div
              className="rounded-lg border p-4 space-y-2"
              style={{
                borderColor: activeStage.accent + "44",
                background: activeStage.accent + "0d",
                transition: "border-color 0.4s, background 0.4s",
              }}
            >
              <p className="label-mono" style={{ color: activeStage.accent }}>
                {activeStage.name[lang]}
              </p>
              <p className="text-ghost-200 text-sm leading-relaxed">
                {activeStage.gloss[lang]}
              </p>
            </div>

            {/* All stages as mini pills */}
            <div className="flex flex-wrap gap-2">
              {CONTROL_LOOP.map((stage, i) => (
                <span
                  key={stage.key}
                  className="label-mono text-[0.6rem] px-2 py-0.5 rounded-full border"
                  style={{
                    borderColor: stage.accent + (i === activeIdx ? "cc" : "33"),
                    color: i === activeIdx ? stage.accent : "#475569",
                    background: i === activeIdx ? stage.accent + "18" : "transparent",
                    transition: "all 0.35s",
                  }}
                >
                  {stage.name[lang]}
                </span>
              ))}
            </div>

            {/* Caption */}
            <p className="text-ghost-500 text-xs leading-relaxed italic border-l-2 border-leaf-600/30 pl-3">
              <T v={{
                en: "Once every input is a setting, the farm becomes a control problem — and control is what machines do best. The farmer migrates from labor to supervision to goal-setting.",
                zh: "一旦每个输入都成为一项设置，农场便成为控制问题——而控制，正是机器最擅长之事。农夫的角色，从劳作，迁往监督，再迁往设定目标。",
              }} />
            </p>
          </div>
        </div>

        <div className="rule-leaf" />

        {/* ── Part B — Live sensor readouts ──────────────────────────────── */}
        <div>
          <p className="label-mono text-ghost-500 text-[0.65rem] mb-3">
            <T v={{ en: "LIVE SENSOR FEED", zh: "实时传感器数据" }} />
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {sensors.map((s) => (
              <div
                key={s.key}
                className="rounded-lg border border-ghost-800 bg-ink-900 p-3 space-y-2"
                style={{ borderColor: s.accent + "22" }}
              >
                <p className="label-mono text-[0.6rem]" style={{ color: s.accent }}>
                  {s.label[lang]}
                </p>
                <div className="flex items-end gap-1.5">
                  <span className="mono tnum text-lg font-semibold text-ghost-100">
                    {fmt(s)}
                  </span>
                  {s.unit && (
                    <span className="label-mono text-ghost-600 text-[0.6rem] pb-0.5">{s.unit}</span>
                  )}
                </div>
                {/* Bar */}
                <div className="h-1 rounded-full bg-ink-800 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${barPct(s)}%`,
                      background: s.accent,
                      transition: "width 0.5s ease",
                    }}
                  />
                </div>
                {/* Sparkline */}
                <Sparkline history={s.history} accent={s.accent} min={s.min} max={s.max} />
              </div>
            ))}
          </div>
        </div>

        <div className="rule-leaf" />

        {/* ── Part C — AI Task cards ────────────────────────────────────── */}
        <div>
          <p className="label-mono text-ghost-500 text-[0.65rem] mb-3">
            <T v={{ en: "AI SUBSYSTEMS", zh: "AI 子系统" }} />
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {AI_TASKS.map((task) => (
              <div
                key={task.key}
                className="rounded-lg border p-3 space-y-1.5"
                style={{
                  borderColor: task.accent + "33",
                  background: task.accent + "08",
                }}
              >
                <p
                  className="label-mono text-[0.65rem]"
                  style={{ color: task.accent }}
                >
                  {task.name[lang]}
                </p>
                <p className="text-ghost-400 text-xs leading-snug">
                  {task.gloss[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
