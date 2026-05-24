"use client";

import { T, useLang } from "./lang";
import { CAPACITIES } from "./content";

const SERIES = [
  { key: "field" as const, label: { en: "Open field", zh: "露天田地" }, color: "#f5b329" },
  { key: "greenhouse" as const, label: { en: "Greenhouse", zh: "温室" }, color: "#37e08a" },
  { key: "vertical" as const, label: { en: "Vertical CEA", zh: "垂直受控农业" }, color: "#c46bff" },
];

export default function FoodStabilityModel() {
  const { lang } = useLang();
  return (
    <div className="holo rounded-2xl p-5 md:p-8">
      {/* the formula */}
      <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3 text-center">
        <span className="display text-lg text-ghost-50 md:text-2xl">{lang === "zh" ? "未来食物稳定性" : "Future Food Stability"}</span>
        <span className="display text-xl text-leaf-400 md:text-2xl">=</span>
        {CAPACITIES.map((c, i) => (
          <span key={c.sym} className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-md border border-leaf-500/30 bg-ink-900 mono text-leaf-300">{c.sym}</span>
            {i < CAPACITIES.length - 1 && <span className="leaf-text display text-lg">+</span>}
          </span>
        ))}
      </div>
      <p className="mx-auto mt-4 max-w-2xl text-center text-xs leading-relaxed text-ghost-300">
        <T v={{
          en: "A working definition: the stability of a future food system is not any one term but the sum of eight — how completely it controls the environment, how deeply it optimizes the biology, how well it coordinates with intelligence, how efficiently it uses resources, how tightly it integrates with cities, how resilient it is to climate shock, how reliably it is powered, and how autonomously it can run. Note the single term where the field still leads: energy. The sun is free.",
          zh: "一个可操作的定义：一个未来食物系统的稳定性，不在于任何单一项，而在于八项之和——它多么彻底地控制环境、多么深地优化生物、多么好地以智能协调、多么高效地利用资源、多么紧密地与城市整合、对气候冲击多么有韧性、被供能得多么可靠，以及能多么自主地运行。注意那唯一一项田地仍领先之处：能源。太阳是免费的。",
        }} />
      </p>

      <div className="mt-7 h-px rule-leaf opacity-50" />

      {/* legend */}
      <div className="mt-6 mb-4 flex flex-wrap justify-center gap-5">
        {SERIES.map((s) => (
          <span key={s.key} className="flex items-center gap-2 text-sm text-ghost-200">
            <span className="h-3 w-3 rounded-sm" style={{ background: s.color }} /><T v={s.label} />
          </span>
        ))}
      </div>

      {/* grouped capacity bars */}
      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {CAPACITIES.map((c) => (
          <div key={c.sym}>
            <div className="flex items-baseline justify-between gap-3">
              <span className={`text-sm text-ghost-100 ${lang === "zh" ? "zh" : "display"}`}>
                <span className="mono mr-2 text-leaf-400">{c.sym}</span><T v={c.name} />
              </span>
              <span className="text-[0.68rem] text-ghost-300"><T v={c.gloss} /></span>
            </div>
            <div className="mt-2 space-y-1">
              {SERIES.map((s) => (
                <div key={s.key} className="flex items-center gap-2">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-ink-700">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${c[s.key]}%`, background: s.color, boxShadow: `0 0 8px ${s.color}66` }} />
                  </div>
                  <span className="mono tnum w-7 text-right text-[0.6rem] text-ghost-300">{c[s.key]}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
