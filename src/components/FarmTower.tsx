"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { T, useLang } from "./lang";
import type { Bi } from "./lang";

/**
 * FLAGSHIP — a live vertical-farm tower. Set the light, day length, nutrient
 * strength, temperature and CO₂ for a chosen crop and watch the stacked trays
 * respond: plants grow toward harvest at a rate set by the limiting factor
 * (Liebig's law), while the readouts track crop health, the daily light integral,
 * cumulative yield, and — the great trade-off — the energy it costs to manufacture
 * the conditions. The thesis made tangible: every input is now a setting.
 */

type Crop = {
  key: string;
  name: Bi;
  idealPPFD: number;
  idealPhoto: number;
  idealEC: number;
  idealTemp: number;
  idealCO2: number;
  idealDLI: number;
  cycleDays: number;
  accent: string;
};

const CROPS: Crop[] = [
  { key: "lettuce", name: { en: "Lettuce", zh: "生菜" }, idealPPFD: 250, idealPhoto: 17, idealEC: 1.4, idealTemp: 20, idealCO2: 900, idealDLI: 15, cycleDays: 35, accent: "#37e08a" },
  { key: "basil", name: { en: "Basil", zh: "罗勒" }, idealPPFD: 320, idealPhoto: 16, idealEC: 1.8, idealTemp: 24, idealCO2: 1000, idealDLI: 18, cycleDays: 42, accent: "#6cf0ad" },
  { key: "strawberry", name: { en: "Strawberry", zh: "草莓" }, idealPPFD: 450, idealPhoto: 13, idealEC: 1.5, idealTemp: 19, idealCO2: 1100, idealDLI: 21, cycleDays: 90, accent: "#ff5470" },
];

type Knobs = { ppfd: number; photo: number; ec: number; temp: number; co2: number };

const KNOB_META: { key: keyof Knobs; name: Bi; min: number; max: number; step: number; unit: string; tol: number; ideal: (c: Crop) => number }[] = [
  { key: "ppfd", name: { en: "Light intensity", zh: "光强" }, min: 50, max: 600, step: 10, unit: "µmol", tol: 170, ideal: (c) => c.idealPPFD },
  { key: "photo", name: { en: "Photoperiod", zh: "光周期" }, min: 8, max: 24, step: 1, unit: "h", tol: 6, ideal: (c) => c.idealPhoto },
  { key: "ec", name: { en: "Nutrient (EC)", zh: "养分 (EC)" }, min: 0.4, max: 3.0, step: 0.1, unit: "mS", tol: 0.9, ideal: (c) => c.idealEC },
  { key: "temp", name: { en: "Temperature", zh: "温度" }, min: 10, max: 35, step: 1, unit: "°C", tol: 7, ideal: (c) => c.idealTemp },
  { key: "co2", name: { en: "CO₂", zh: "二氧化碳" }, min: 400, max: 1500, step: 50, unit: "ppm", tol: 600, ideal: (c) => c.idealCO2 },
];

const TIERS = 5;
const PLANTS_PER_TIER = 7;

function vitality(x: number, ideal: number, tol: number) {
  const z = (x - ideal) / tol;
  return Math.exp(-(z * z)); // 1 at ideal, falls off with deviation
}

function mix(a: string, b: string, t: number) {
  const pa = [parseInt(a.slice(1, 3), 16), parseInt(a.slice(3, 5), 16), parseInt(a.slice(5, 7), 16)];
  const pb = [parseInt(b.slice(1, 3), 16), parseInt(b.slice(3, 5), 16), parseInt(b.slice(5, 7), 16)];
  const r = pa.map((v, i) => Math.round(v + (pb[i] - v) * t));
  return `rgb(${r[0]},${r[1]},${r[2]})`;
}

export default function FarmTower() {
  const { lang } = useLang();
  const [cropKey, setCropKey] = useState("lettuce");
  const crop = useMemo(() => CROPS.find((c) => c.key === cropKey)!, [cropKey]);
  const [knobs, setKnobs] = useState<Knobs>({ ppfd: 250, photo: 17, ec: 1.4, temp: 20, co2: 900 });
  const [play, setPlay] = useState(true);
  const [progress, setProgress] = useState(0.12); // 0..1 through the cycle
  const [harvests, setHarvests] = useState(0);
  const [yieldKg, setYieldKg] = useState(0);

  // per-factor vitality + overall health (limiting-factor weighted)
  const vits = useMemo(() => {
    const v: Record<string, number> = {};
    for (const m of KNOB_META) v[m.key] = vitality(knobs[m.key], m.ideal(crop), m.tol);
    return v;
  }, [knobs, crop]);

  const health = useMemo(() => {
    const arr = KNOB_META.map((m) => vits[m.key]);
    const min = Math.min(...arr);
    const mean = arr.reduce((s, x) => s + x, 0) / arr.length;
    return 0.55 * min + 0.45 * mean; // Liebig-flavored
  }, [vits]);

  const dli = useMemo(() => (knobs.ppfd * knobs.photo * 3600) / 1e6, [knobs.ppfd, knobs.photo]);
  // energy index: lamps (ppfd × photoperiod) + climate work (|temp−ambient|, CO₂ injection)
  const energyIdx = useMemo(() => {
    const lamp = (knobs.ppfd / 600) * (knobs.photo / 24);
    const hvac = Math.abs(knobs.temp - 16) / 25 + (knobs.co2 - 400) / 1100 * 0.4;
    return Math.round((lamp * 70 + hvac * 30));
  }, [knobs]);

  // advance the grow cycle while playing
  const raf = useRef<number | null>(null);
  useEffect(() => {
    if (!play) return;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const dliFactor = Math.min(1.15, dli / crop.idealDLI);
      const rate = (dt / 2.2) * (0.25 + 0.75 * health) * dliFactor * (35 / crop.cycleDays);
      setProgress((p) => {
        let np = p + rate;
        if (np >= 1) {
          np = 0.05;
          setHarvests((h) => h + 1);
          setYieldKg((y) => +(y + (0.18 + 0.32 * health)).toFixed(2));
        }
        return np;
      });
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
  }, [play, health, dli, crop]);

  function selectCrop(k: string) {
    const c = CROPS.find((x) => x.key === k)!;
    setCropKey(k);
    setKnobs({ ppfd: c.idealPPFD, photo: c.idealPhoto, ec: c.idealEC, temp: c.idealTemp, co2: c.idealCO2 });
    setProgress(0.1); setHarvests(0); setYieldKg(0);
  }

  // plant color: stressed yellow → healthy crop accent, with grow-light tint
  const leafColor = mix("#caa84a", crop.accent, Math.max(0, Math.min(1, health)));
  const stage: Bi =
    progress < 0.25 ? { en: "Seedling", zh: "幼苗" }
    : progress < 0.55 ? { en: "Vegetative", zh: "营养生长" }
    : progress < 0.85 ? { en: "Maturing", zh: "成熟中" }
    : { en: "Ready to harvest", zh: "可采收" };

  const verdict: Bi =
    health > 0.82 ? { en: "Thriving — every input near its optimum.", zh: "茁壮——每一项输入都接近其最优值。" }
    : health > 0.55 ? { en: "Growing, but a limiting factor is holding it back.", zh: "在生长，但有一个限制因子在拖累它。" }
    : health > 0.3 ? { en: "Stressed — find the bottleneck and fix it first.", zh: "受逼迫——先找到那个瓶颈并修复它。" }
    : { en: "Failing. One variable is far from where this crop needs it.", zh: "正在衰败。有一个变量，远离了这作物所需之处。" };

  // weakest factor for the hint
  const weakest = KNOB_META.reduce((w, m) => (vits[m.key] < vits[w.key] ? m : w), KNOB_META[0]);

  const SVG_W = 320, SVG_H = 360;
  const tierH = (SVG_H - 30) / TIERS;

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="label-mono">{lang === "zh" ? "实时垂直农场模拟器" : "live vertical-farm simulator"}</div>
          <h3 className={`mt-1 display text-2xl text-leaf-300 ${lang === "zh" ? "zh" : ""}`}>
            <T v={{ en: "Grow the tower", zh: "运行这座塔" }} />
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {CROPS.map((c) => (
            <button
              key={c.key}
              onClick={() => selectCrop(c.key)}
              aria-pressed={c.key === cropKey}
              className="mono rounded-full border px-3 py-1 text-[0.62rem] uppercase tracking-wider transition"
              style={{
                borderColor: c.key === cropKey ? c.accent : "rgba(88,107,98,0.5)",
                color: c.key === cropKey ? c.accent : "#889990",
                background: c.key === cropKey ? `${c.accent}1a` : "transparent",
              }}
            >
              <T v={c.name} />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* THE TOWER */}
        <div className="relative mx-auto w-full max-w-[320px]">
          <svg viewBox={`0 0 ${SVG_W} ${SVG_H}`} className="w-full">
            {/* tower frame */}
            <rect x="14" y="10" width={SVG_W - 28} height={SVG_H - 20} rx="10" fill="rgba(13,23,21,0.6)" stroke="rgba(166,248,207,0.14)" />
            {/* nutrient riser pipe */}
            <line x1="24" y1="20" x2="24" y2={SVG_H - 20} stroke="rgba(42,210,221,0.3)" strokeWidth="3" strokeLinecap="round" />
            <line x1="24" y1="20" x2="24" y2={SVG_H - 20} stroke="#2ad2dd" strokeWidth="1.6" strokeLinecap="round" className="flow" opacity={0.5 + 0.5 * vits.ec} />

            {Array.from({ length: TIERS }).map((_, ti) => {
              const top = 16 + ti * tierH;
              const trayY = top + tierH - 12;
              const lightOn = knobs.ppfd / 600;
              return (
                <g key={ti}>
                  {/* grow-light bar above the tray */}
                  <rect x="32" y={top + 2} width={SVG_W - 50} height="3" rx="1.5" fill="#c46bff" opacity={0.25 + 0.6 * lightOn} />
                  <rect x="32" y={top + 2} width={SVG_W - 50} height="9" rx="3" fill="#c46bff" opacity={0.05 + 0.12 * lightOn} />
                  {/* the tray */}
                  <rect x="30" y={trayY} width={SVG_W - 46} height="6" rx="2" fill="rgba(42,210,221,0.18)" stroke="rgba(42,210,221,0.3)" />
                  {/* plants */}
                  {Array.from({ length: PLANTS_PER_TIER }).map((_, pi) => {
                    const px = 44 + pi * ((SVG_W - 72) / (PLANTS_PER_TIER - 1));
                    const maxH = tierH - 22;
                    const ph = Math.max(3, maxH * progress);
                    const baseY = trayY;
                    const topY = baseY - ph;
                    const lw = 2 + 5 * progress;
                    return (
                      <g key={pi}>
                        {/* stem */}
                        <line x1={px} y1={baseY} x2={px} y2={topY} stroke={leafColor} strokeWidth="1.4" opacity="0.9" />
                        {/* leaves scale with progress */}
                        <ellipse cx={px - lw} cy={topY + ph * 0.32} rx={lw} ry={lw * 0.55} fill={leafColor} opacity={0.85} transform={`rotate(-28 ${px - lw} ${topY + ph * 0.32})`} />
                        <ellipse cx={px + lw} cy={topY + ph * 0.5} rx={lw} ry={lw * 0.55} fill={leafColor} opacity={0.8} transform={`rotate(28 ${px + lw} ${topY + ph * 0.5})`} />
                        <circle cx={px} cy={topY} r={1.6 + 2.4 * progress} fill={leafColor} opacity={0.95} />
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </svg>
        </div>

        {/* CONTROLS + READOUTS */}
        <div>
          {/* readout strip */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <Readout label={{ en: "Crop health", zh: "作物健康" }} value={`${Math.round(health * 100)}%`} color={leafColor} />
            <Readout label={{ en: "DLI", zh: "日累计光" }} value={`${dli.toFixed(1)}`} sub={{ en: "mol·m⁻²·d⁻¹", zh: "mol·m⁻²·d⁻¹" }} color="#f5b329" />
            <Readout label={{ en: "Harvests", zh: "采收次数" }} value={`${harvests}`} color="#37e08a" />
            <Readout label={{ en: "Yield", zh: "累计产量" }} value={`${yieldKg}`} sub={{ en: "kg / m²", zh: "kg / m²" }} color="#6cf0ad" />
          </div>

          {/* energy + stage */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-spectrum-500/20 bg-ink-900/50 px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <span className="mono text-[0.6rem] uppercase tracking-wider text-ghost-300">{lang === "zh" ? "能耗指数" : "energy index"}</span>
              <div className="h-2 w-28 overflow-hidden rounded-full bg-ink-700">
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${energyIdx}%`, background: "linear-gradient(90deg,#f5b329,#c46bff)" }} />
              </div>
              <span className="mono tnum text-xs text-solar-300">{energyIdx}</span>
            </div>
            <span className="mono text-[0.62rem] uppercase tracking-wider" style={{ color: crop.accent }}>
              <T v={stage} />
            </span>
          </div>

          {/* knobs */}
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {KNOB_META.map((m) => {
              const v = vits[m.key];
              const vColor = mix("#ff5470", "#37e08a", v);
              const val = knobs[m.key];
              return (
                <div key={m.key}>
                  <div className="flex items-baseline justify-between">
                    <span className={`text-xs text-ghost-200 ${lang === "zh" ? "zh" : ""}`}><T v={m.name} /></span>
                    <span className="mono tnum text-[0.66rem]" style={{ color: vColor }}>
                      {m.step < 1 ? val.toFixed(1) : val}<span className="ml-0.5 text-ghost-300">{m.unit}</span>
                    </span>
                  </div>
                  <input
                    type="range"
                    min={m.min} max={m.max} step={m.step} value={val}
                    onChange={(e) => setKnobs((k) => ({ ...k, [m.key]: parseFloat(e.target.value) }))}
                    className="vf-range mt-1.5 w-full"
                    style={{ accentColor: vColor }}
                    aria-label={m.name.en}
                  />
                </div>
              );
            })}
          </div>

          {/* verdict + hint */}
          <div className="mt-4 rounded-lg border border-leaf-500/20 bg-ink-950/60 px-3.5 py-3">
            <p className="text-sm leading-relaxed text-ghost-100"><T v={verdict} /></p>
            {health < 0.85 && (
              <p className="mt-1.5 mono text-[0.66rem] leading-relaxed text-aqua-300">
                {lang === "zh" ? "限制因子：" : "limiting factor: "}
                <span style={{ color: "#ff5470" }}><T v={weakest.name} /></span>
                {lang === "zh" ? " — 把它调向理想值。" : " — nudge it toward its ideal."}
              </p>
            )}
          </div>

          <div className="mt-3 flex gap-2">
            <button onClick={() => setPlay((p) => !p)} className="rounded-full border border-leaf-500/40 px-4 py-1.5 mono text-[0.62rem] uppercase tracking-wider text-leaf-300 transition hover:border-leaf-400">
              {play ? (lang === "zh" ? "暂停生长" : "pause growth") : (lang === "zh" ? "恢复生长" : "resume growth")}
            </button>
            <button onClick={() => selectCrop(cropKey)} className="rounded-full border border-aqua-500/30 px-4 py-1.5 mono text-[0.62rem] uppercase tracking-wider text-aqua-400 transition hover:border-aqua-400">
              {lang === "zh" ? "重置为理想" : "reset to ideal"}
            </button>
          </div>
        </div>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-ghost-300">
        <T v={{
          en: "Growth follows the limiting factor: the crop grows only as fast as its worst-tuned variable allows, no matter how perfect the rest. Push the light up and yield rises — but watch the energy index climb with it. That single tension, between biological output and the cost of manufacturing the conditions, is the whole economic argument of vertical farming in one slider.",
          zh: "生长服从限制因子：作物只能以其「调得最差的那个变量」所允许的速度生长，无论其余有多完美。把光推高，产量上升——但请看能耗指数随之攀升。正是这唯一的张力——「生物产出」与「制造条件之成本」之间——把垂直农业的整个经济学论证，压进了一根滑块里。",
        }} />
      </p>

      <style jsx>{`
        .vf-range { -webkit-appearance: none; appearance: none; height: 4px; border-radius: 4px; background: #142228; outline: none; }
        .vf-range::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 14px; height: 14px; border-radius: 50%; background: currentColor; cursor: pointer; box-shadow: 0 0 8px rgba(55,224,138,0.5); }
        .vf-range::-moz-range-thumb { width: 14px; height: 14px; border: none; border-radius: 50%; background: currentColor; cursor: pointer; }
      `}</style>
    </div>
  );
}

function Readout({ label, value, sub, color }: { label: Bi; value: string; sub?: Bi; color: string }) {
  return (
    <div className="rounded-lg border border-ghost-700/40 bg-ink-900/50 px-3 py-2">
      <div className="mono text-[0.55rem] uppercase tracking-wider text-ghost-300"><T v={label} /></div>
      <div className="mt-0.5 mono tnum text-xl" style={{ color }}>{value}</div>
      {sub && <div className="mono text-[0.5rem] text-ghost-300"><T v={sub} /></div>}
    </div>
  );
}
