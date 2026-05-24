"use client";

import { T, useLang } from "./lang";
import type { Bi } from "./lang";
import { useState, useMemo } from "react";
import { SPECTRUM_BANDS, ENV_KNOBS, type SpectrumBand, type EnvKnob } from "./content";

/* ── helpers ─────────────────────────────────────────────── */
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function hexToRgb(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return [r, g, b];
}

/* ── plant morphology computation ────────────────────────── */
type PlantMorphology = {
  stemHeight: number;   // 0–1
  leafSize: number;     // 0–1
  leafDensity: number;  // 0–1
  leafColor: string;
  photosyntheticDrive: number; // 0–100
  stretchScore: number; // 0–100 (compact=0, leggy=100)
  totalPPF: number;     // 0–100
};

function computeMorphology(vals: Record<string, number>): PlantMorphology {
  const uv = vals["uv"] ?? 8;
  const blue = vals["blue"] ?? 30;
  const green = vals["green"] ?? 12;
  const red = vals["red"] ?? 42;
  const farred = vals["farred"] ?? 8;
  const total = uv + blue + green + red + farred;

  const blueRatio = total > 0 ? blue / total : 0;
  const redRatio = total > 0 ? red / total : 0;
  const farredRatio = total > 0 ? farred / total : 0;
  const uvRatio = total > 0 ? uv / total : 0;
  const rrFR = red > 0 ? farred / (red + farred) : 0.5; // far-red : (red+far-red) ratio

  // stem height: high farred ratio → tall/leggy; high blue → compact
  const stemHeight = Math.min(1, Math.max(0.15, 0.4 + rrFR * 0.9 - blueRatio * 0.6));
  // leaf size: high farred → bigger; high blue → smaller
  const leafSize = Math.min(1, Math.max(0.15, 0.5 + rrFR * 0.7 - blueRatio * 0.45));
  // leaf density: high blue → dense
  const leafDensity = Math.min(1, Math.max(0.2, 0.4 + blueRatio * 0.8 - farredRatio * 0.5));
  // leaf color: UV darkens/deepens, more red→richer green-red
  const uvEffect = uvRatio * 40;
  const g = Math.round(lerp(120, 220, redRatio * 0.5 + blueRatio * 0.3));
  const rr = Math.round(lerp(20, 80, uvEffect / 40 + redRatio * 0.4));
  const bb = Math.round(lerp(30, 80, blueRatio * 0.8));
  const leafColor = `rgb(${rr},${g},${bb})`;

  // photosynthetic drive: weighted by photosynthetically active bands
  const photosyntheticDrive = Math.min(100, Math.round((red * 0.55 + blue * 0.25 + farred * 0.12 + green * 0.08) * 0.9));
  // morphology score: 0=compact, 100=leggy/stretched
  const stretchScore = Math.round(rrFR * 100);
  // total PPF normalized
  const totalPPF = Math.min(100, Math.round(total / 2.5));

  return { stemHeight, leafSize, leafDensity, leafColor, photosyntheticDrive, stretchScore, totalPPF };
}

/* ── SVG plant ───────────────────────────────────────────── */
function PlantSVG({ morph }: { morph: PlantMorphology }) {
  const W = 160;
  const H = 200;
  const cx = W / 2;
  const stemH = Math.round(30 + morph.stemHeight * 120);
  const stemY = H - 16;
  const stemTopY = stemY - stemH;
  const lSize = Math.round(16 + morph.leafSize * 28);
  const lDensity = morph.leafDensity;
  const leafCount = Math.round(3 + lDensity * 4); // 3–7
  const lColor = morph.leafColor;
  const stemColor = "#2d6a3f";

  // Generate leaf pairs along the stem
  const leaves: { x: number; y: number; rot: number; scale: number; side: number }[] = [];
  for (let i = 0; i < leafCount; i++) {
    const t = i / Math.max(leafCount - 1, 1);
    const y = lerp(stemY - 8, stemTopY + 8, t);
    const side = i % 2 === 0 ? 1 : -1;
    const scale = 0.5 + t * 0.5;
    const rot = side * (25 + t * 15);
    leaves.push({ x: cx, y, rot, scale, side });
  }

  // Terminal cluster at top
  const terminalLeaves = 4;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="overflow-visible">
      {/* root glow */}
      <ellipse cx={cx} cy={stemY + 4} rx={18} ry={6} fill="#37e08a" opacity={0.18} />
      {/* stem */}
      <rect
        x={cx - 2.5}
        y={stemTopY}
        width={5}
        height={stemH}
        rx={2.5}
        fill={stemColor}
        opacity={0.85}
      />
      {/* lateral leaves */}
      {leaves.map((lf, i) => (
        <g
          key={i}
          transform={`translate(${lf.x}, ${lf.y}) rotate(${lf.rot})`}
        >
          <ellipse
            cx={lf.side * (lSize * lf.scale * 0.55)}
            cy={0}
            rx={lSize * lf.scale * 0.6}
            ry={lSize * lf.scale * 0.32}
            fill={lColor}
            opacity={0.82}
          />
          <line x1={0} y1={0} x2={lf.side * lSize * lf.scale * 0.9} y2={0} stroke="#1a4a28" strokeWidth={0.7} opacity={0.5} />
        </g>
      ))}
      {/* terminal cluster */}
      {Array.from({ length: terminalLeaves }).map((_, i) => {
        const angle = (i / terminalLeaves) * 360 - 90;
        const rad = (angle * Math.PI) / 180;
        const r = lSize * 0.7;
        return (
          <ellipse
            key={`t${i}`}
            cx={cx + Math.cos(rad) * r * 0.5}
            cy={stemTopY + Math.sin(rad) * r * 0.38}
            rx={lSize * 0.52}
            ry={lSize * 0.28}
            transform={`rotate(${angle}, ${cx + Math.cos(rad) * r * 0.5}, ${stemTopY + Math.sin(rad) * r * 0.38})`}
            fill={lColor}
            opacity={0.9}
          />
        );
      })}
      {/* root lines */}
      {[-14, -7, 0, 7, 14].map((dx, i) => (
        <line
          key={`r${i}`}
          x1={cx + dx * 0.4}
          y1={stemY}
          x2={cx + dx}
          y2={stemY + 10 + Math.abs(dx) * 0.3}
          stroke="#37e08a"
          strokeWidth={1}
          opacity={0.35}
        />
      ))}
    </svg>
  );
}

/* ── spectrum SVG curve ──────────────────────────────────── */
function SpectrumCurve({ vals }: { vals: Record<string, number> }) {
  const W = 600;
  const H = 80;
  const NM_START = 280;
  const NM_END = 780;
  const NM_RANGE = NM_END - NM_START;

  // Resolve each band's contribution to a dense array across nm range
  const bands = SPECTRUM_BANDS;
  const POINTS = 200;

  const yValues = useMemo(() => {
    return Array.from({ length: POINTS }, (_, pi) => {
      const nm = NM_START + (pi / (POINTS - 1)) * NM_RANGE;
      let y = 0;
      for (const band of bands) {
        const [nmLo, nmHi] = band.nm.split("–").map(Number);
        if (nm >= nmLo && nm <= nmHi) {
          const v = vals[band.key] ?? band.weight;
          // gaussian envelope across band
          const mid = (nmLo + nmHi) / 2;
          const sigma = (nmHi - nmLo) / 2.8;
          const gauss = Math.exp(-0.5 * ((nm - mid) / sigma) ** 2);
          y += (v / 100) * gauss;
        }
      }
      return y;
    });
  }, [vals, bands]);

  const maxY = Math.max(...yValues, 0.01);
  const normalize = (v: number) => (v / maxY) * (H - 8);

  // Build SVG path for the curve fill
  const pts = yValues.map((v, pi) => {
    const x = (pi / (POINTS - 1)) * W;
    const y = H - normalize(v);
    return `${x},${y}`;
  });
  const pathD = `M0,${H} L${pts[0]} ${pts.slice(1).map((p) => `L${p}`).join(" ")} L${W},${H} Z`;

  // Gradient stops from band colors
  const stops = bands.map((b) => {
    const [nmLo, nmHi] = b.nm.split("–").map(Number);
    const pct1 = ((nmLo - NM_START) / NM_RANGE) * 100;
    const pct2 = ((nmHi - NM_START) / NM_RANGE) * 100;
    const v = vals[b.key] ?? b.weight;
    const opacity = 0.25 + (v / 100) * 0.7;
    return [
      { offset: `${pct1}%`, color: b.color, opacity },
      { offset: `${pct2}%`, color: b.color, opacity },
    ];
  }).flat();

  // nm axis ticks
  const nmTicks = [300, 400, 500, 600, 700, 780];

  return (
    <svg width="100%" height={H + 22} viewBox={`0 0 ${W} ${H + 22}`} preserveAspectRatio="none" style={{ display: "block" }}>
      <defs>
        <linearGradient id="specGrad" x1="0" y1="0" x2="1" y2="0">
          {stops.map((s, i) => (
            <stop key={i} offset={s.offset} stopColor={s.color} stopOpacity={s.opacity} />
          ))}
        </linearGradient>
        <filter id="specGlow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* baseline */}
      <line x1={0} y1={H} x2={W} y2={H} stroke="#37e08a" strokeWidth={0.5} opacity={0.2} />
      {/* filled curve */}
      <path d={pathD} fill="url(#specGrad)" filter="url(#specGlow)" />
      {/* band boundary lines */}
      {bands.map((b) => {
        const [nmLo] = b.nm.split("–").map(Number);
        const x = ((nmLo - NM_START) / NM_RANGE) * W;
        return <line key={b.key} x1={x} y1={0} x2={x} y2={H} stroke={b.color} strokeWidth={0.8} strokeDasharray="3 4" opacity={0.3} />;
      })}
      {/* axis ticks */}
      {nmTicks.map((nm) => {
        const x = ((nm - NM_START) / NM_RANGE) * W;
        return (
          <g key={nm}>
            <line x1={x} y1={H} x2={x} y2={H + 4} stroke="#4a5568" strokeWidth={1} />
            <text x={x} y={H + 16} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="monospace">
              {nm}
            </text>
          </g>
        );
      })}
      <text x={W / 2} y={H + 22} textAnchor="middle" fontSize={7} fill="#4a5568" fontFamily="monospace">nm</text>
    </svg>
  );
}

/* ── readout chips ────────────────────────────────────────── */
function ReadoutChips({ morph }: { morph: PlantMorphology }) {
  const { lang } = useLang();

  const morphLabel: Bi =
    morph.stretchScore < 25
      ? { en: "Compact & dense", zh: "紧凑致密" }
      : morph.stretchScore < 55
      ? { en: "Balanced", zh: "均衡" }
      : { en: "Leggy / shade-avoiding", zh: "徒长 / 遮荫回避" };

  const driveLabel: Bi =
    morph.photosyntheticDrive > 70
      ? { en: "High drive", zh: "强驱动" }
      : morph.photosyntheticDrive > 40
      ? { en: "Moderate", zh: "适中" }
      : { en: "Low drive", zh: "弱驱动" };

  const chips = [
    {
      label: { en: "Photosynthetic drive", zh: "光合驱动" },
      value: morph.photosyntheticDrive,
      verdict: driveLabel,
      accent: "#f5b329",
      max: 100,
    },
    {
      label: { en: "Morphology", zh: "株型" },
      value: morph.stretchScore,
      verdict: morphLabel,
      accent: "#c46bff",
      max: 100,
      inverse: false,
    },
    {
      label: { en: "Total PPF", zh: "总光量子" },
      value: morph.totalPPF,
      verdict: { en: `${morph.totalPPF}% of max`, zh: `最大值的 ${morph.totalPPF}%` },
      accent: "#37e08a",
      max: 100,
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-3 mt-3">
      {chips.map((chip) => (
        <div
          key={chip.label.en}
          className="rounded-xl border p-3"
          style={{ borderColor: chip.accent + "30", background: chip.accent + "08" }}
        >
          <div className="text-[10px] font-mono uppercase tracking-wider mb-1" style={{ color: chip.accent + "aa" }}>
            {chip.label[lang]}
          </div>
          <div className="w-full h-1.5 rounded-full mb-1.5 overflow-hidden" style={{ background: "#1a1a2e" }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${chip.value}%`, background: chip.accent }}
            />
          </div>
          <div className="text-xs font-semibold" style={{ color: chip.accent }}>
            {chip.verdict[lang]}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── main component ──────────────────────────────────────── */
export default function SpectrumLab() {
  const { lang } = useLang();

  // Slider state: key → 0–100
  const initVals: Record<string, number> = Object.fromEntries(
    SPECTRUM_BANDS.map((b) => [b.key, b.weight])
  );
  const [vals, setVals] = useState<Record<string, number>>(initVals);
  const [activeKey, setActiveKey] = useState<string | null>(null);

  function setVal(key: string, v: number) {
    setVals((prev) => ({ ...prev, [key]: v }));
  }

  const morph = useMemo(() => computeMorphology(vals), [vals]);

  const caption: Bi = {
    en: "Photosynthesis stops being a gift of the season and becomes a recipe you compose by the photon.",
    zh: "光合作用不再是季节的馈赠，而成为一份配方——由你按光子来谱写。",
  };

  const bandEffectDesc: Bi | null = useMemo(() => {
    if (!activeKey) return null;
    const b = SPECTRUM_BANDS.find((x) => x.key === activeKey);
    return b ? b.effect : null;
  }, [activeKey]);

  const sectionTitle: Bi = { en: "LED Spectrum Lab", zh: "LED 光谱实验室" };
  const sectionSub: Bi = {
    en: "Compose your grow light recipe — dial each wavelength band and watch the plant respond.",
    zh: "谱写你的生长灯配方——调节每个波段，观察植物的响应。",
  };
  const mixerTitle: Bi = { en: "Spectrum Mixer", zh: "光谱调音台" };
  const spectrumTitle: Bi = { en: "Composed Spectrum", zh: "合成光谱" };
  const plantTitle: Bi = { en: "Plant Morphology Preview", zh: "株型预览" };
  const envTitle: Bi = { en: "Environmental Controls", zh: "环境控制参数" };
  const envSub: Bi = {
    en: "The other variables a grower dials in alongside light spectrum.",
    zh: "种植者在光谱之外，还需调定的其他变量。",
  };
  const idealLabel: Bi = { en: "Ideal range", zh: "理想范围" };
  const setIdealLabel: Bi = { en: "Set to ideal", zh: "设为理想值" };

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      <style>{`
        .spectrum-slider {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 6px;
          border-radius: 999px;
          outline: none;
          cursor: pointer;
          background: #1a1a2e;
          transition: opacity 0.2s;
        }
        .spectrum-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.15);
          cursor: pointer;
          box-shadow: 0 0 8px rgba(0,0,0,0.5);
        }
        .spectrum-slider:focus {
          outline: none;
        }
        @keyframes flow { 0%,100%{opacity:.7} 50%{opacity:1} }
        @keyframes breathe { 0%,100%{transform:scale(1)} 50%{transform:scale(1.01)} }
        .breathe { animation: breathe 3s ease-in-out infinite; }
        @keyframes rise-in { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        .rise-in { animation: rise-in 0.55s ease both; }
      `}</style>

      {/* Header */}
      <div className="mb-8 rise-in">
        <div className="label-mono text-xs mb-2 leaf-text opacity-60 tracking-widest uppercase">
          <T v={{ en: "Section 03 · Light Engineering", zh: "第 03 节 · 光工程" }} />
        </div>
        <h2 className="display text-2xl md:text-3xl font-bold mb-2 leaf-text">
          <T v={sectionTitle} />
        </h2>
        <p className="text-sm text-ghost-300 max-w-xl leading-relaxed">
          <T v={sectionSub} />
        </p>
      </div>

      {/* Main grid: mixer + plant */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">

        {/* LEFT: Spectrum Mixer sliders */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <div className="label-mono text-[11px] uppercase tracking-widest leaf-text opacity-70 mb-1">
            <T v={mixerTitle} />
          </div>

          {SPECTRUM_BANDS.map((band) => {
            const v = vals[band.key] ?? band.weight;
            const isActive = activeKey === band.key;
            return (
              <div
                key={band.key}
                className="rounded-xl border p-4 transition-all duration-200"
                style={{
                  borderColor: isActive ? band.color + "60" : band.color + "20",
                  background: isActive ? band.color + "0d" : "transparent",
                }}
                onMouseEnter={() => setActiveKey(band.key)}
                onMouseLeave={() => setActiveKey(null)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: band.color, boxShadow: `0 0 6px ${band.color}80` }} />
                    <span className="text-sm font-semibold text-ghost-100">
                      <T v={band.name} />
                    </span>
                    <span className="label-mono text-[10px] text-ghost-500">{band.nm} nm</span>
                  </div>
                  <span
                    className="label-mono text-sm font-bold tnum"
                    style={{ color: band.color }}
                  >
                    {v}
                  </span>
                </div>

                <input
                  type="range"
                  min={0}
                  max={100}
                  value={v}
                  onChange={(e) => setVal(band.key, Number(e.target.value))}
                  onFocus={() => setActiveKey(band.key)}
                  onBlur={() => setActiveKey(null)}
                  className="spectrum-slider"
                  style={{ accentColor: band.color }}
                />

                {/* Band fill bar */}
                <div className="mt-2 h-1 rounded-full overflow-hidden" style={{ background: "#0d0d1a" }}>
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${v}%`, background: `linear-gradient(90deg, ${band.color}60, ${band.color})` }}
                  />
                </div>

                {/* Effect line — always show, highlight when active */}
                <div
                  className="mt-2 text-[11px] leading-relaxed transition-all duration-200"
                  style={{ color: isActive ? band.color + "cc" : "#4a5568" }}
                >
                  {band.effect[lang]}
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT: Plant preview */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="label-mono text-[11px] uppercase tracking-widest leaf-text opacity-70 mb-1">
            <T v={plantTitle} />
          </div>

          {/* Plant SVG */}
          <div
            className="rounded-xl border flex items-end justify-center breathe"
            style={{
              borderColor: "#37e08a20",
              background: "linear-gradient(180deg, #0a0a14 60%, #0d1a0d 100%)",
              minHeight: 220,
              padding: "12px 16px 4px",
            }}
          >
            <div className="flex flex-col items-center gap-1">
              <PlantSVG morph={morph} />
              {/* Soil line */}
              <div className="w-full h-px" style={{ background: "linear-gradient(90deg, transparent, #37e08a30, transparent)" }} />
              <div className="label-mono text-[9px] text-ghost-600 mt-1 tracking-wider">
                <T v={{ en: "nutrient film · aeroponics", zh: "薄膜水培 · 气雾培" }} />
              </div>
            </div>
          </div>

          {/* Morphology readout chips */}
          <ReadoutChips morph={morph} />

          {/* Active band effect callout */}
          {activeKey && bandEffectDesc && (
            <div
              className="rounded-lg border px-3 py-2 text-[11px] leading-relaxed rise-in"
              style={{
                borderColor: (SPECTRUM_BANDS.find((b) => b.key === activeKey)?.color ?? "#37e08a") + "40",
                color: (SPECTRUM_BANDS.find((b) => b.key === activeKey)?.color ?? "#37e08a") + "dd",
                background: (SPECTRUM_BANDS.find((b) => b.key === activeKey)?.color ?? "#37e08a") + "0a",
              }}
            >
              <span className="font-semibold">
                {SPECTRUM_BANDS.find((b) => b.key === activeKey)?.name[lang]}:{" "}
              </span>
              {bandEffectDesc[lang]}
            </div>
          )}
        </div>
      </div>

      {/* Spectrum Curve */}
      <div className="mb-8">
        <div className="label-mono text-[11px] uppercase tracking-widest leaf-text opacity-70 mb-3">
          <T v={spectrumTitle} />
        </div>
        <div
          className="rounded-xl border overflow-hidden"
          style={{ borderColor: "#37e08a15", background: "#07070f", padding: "12px 16px 4px" }}
        >
          <SpectrumCurve vals={vals} />
          {/* Band color legend */}
          <div className="flex flex-wrap gap-3 mt-3 pb-2">
            {SPECTRUM_BANDS.map((b) => (
              <div key={b.key} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: b.color }} />
                <span className="label-mono text-[9px]" style={{ color: b.color + "99" }}>
                  <T v={b.name} /> {b.nm}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Caption */}
      <div className="mb-8">
        <div
          className="rounded-xl border px-4 py-3 text-sm italic text-ghost-300 leading-relaxed"
          style={{ borderColor: "#37e08a18", background: "#37e08a07" }}
        >
          <span className="not-italic leaf-text opacity-50 label-mono text-[10px] uppercase tracking-widest block mb-1">
            <T v={{ en: "Grower's principle", zh: "种植者原则" }} />
          </span>
          <T v={caption} />
        </div>
      </div>

      {/* ENV KNOBS */}
      <div>
        <div className="mb-4">
          <div className="label-mono text-[11px] uppercase tracking-widest leaf-text opacity-70 mb-1">
            <T v={envTitle} />
          </div>
          <p className="text-xs text-ghost-500">
            <T v={envSub} />
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ENV_KNOBS.map((knob) => (
            <div
              key={knob.key}
              className="rounded-xl border p-4 flex flex-col gap-2 transition-all duration-200 hover:scale-[1.01]"
              style={{ borderColor: knob.accent + "30", background: knob.accent + "07" }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full mt-0.5 flex-shrink-0" style={{ background: knob.accent }} />
                  <span className="text-sm font-semibold text-ghost-100">
                    <T v={knob.name} />
                  </span>
                </div>
              </div>
              <div
                className="label-mono text-[10px] rounded-md px-2 py-1 self-start"
                style={{ background: knob.accent + "15", color: knob.accent }}
              >
                <T v={{ en: `Ideal: `, zh: `理想：` }} />
                <T v={knob.ideal} />
              </div>
              <p className="text-[11px] text-ghost-500 leading-relaxed">
                <T v={knob.gloss} />
              </p>
              <div
                className="rounded-md border text-[10px] label-mono px-2 py-1 self-start mt-auto"
                style={{ borderColor: knob.accent + "30", color: knob.accent + "80" }}
              >
                ✓ <T v={setIdealLabel} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
