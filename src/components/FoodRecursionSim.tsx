"use client";

import { useEffect, useState } from "react";
import { RECURSION_LAYERS } from "./content";
import { T, useLang } from "./lang";

/**
 * The recursive engine. The same agricultural move — take a variable nature once
 * controlled and bring it under human control — re-emerges at every layer, from a
 * forager taking what grows to a civilization manufacturing its own conditions for
 * life at planetary scale. A rising signal lights each layer in turn. The claim:
 * agriculture is not many things. It is one act — environmental control — iterated.
 */
export default function FoodRecursionSim() {
  const { lang } = useLang();
  const n = RECURSION_LAYERS.length;
  const [step, setStep] = useState(n);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    if (!play) return;
    const id = setInterval(() => setStep((s) => (s + 1) % (n + 1)), 850);
    return () => clearInterval(id);
  }, [play, n]);

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="label-mono">{lang === "zh" ? "递归食物引擎" : "recursive food engine"}</div>
          <h3 className={`mt-1 display text-2xl text-leaf-300 ${lang === "zh" ? "zh" : ""}`}>
            <T v={{ en: "One move, every scale", zh: "同一个动作，每一种尺度" }} />
          </h3>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setPlay((p) => !p)} className="rounded-full border border-leaf-500/40 px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider text-leaf-300 transition hover:border-leaf-400">
            {play ? (lang === "zh" ? "暂停" : "pause") : (lang === "zh" ? "运行模拟" : "run sim")}
          </button>
          <button onClick={() => { setPlay(false); setStep((s) => (s >= n ? 1 : s + 1)); }} className="rounded-full border border-aqua-500/30 px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider text-aqua-400 transition hover:border-aqua-400">
            {lang === "zh" ? "单步 ▸" : "step ▸"}
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-2.5">
        {RECURSION_LAYERS.map((l, i) => {
          const lit = i < step;
          const cur = i === step - 1;
          return (
            <div
              key={l.k}
              className="grid grid-cols-[150px_1fr] items-center gap-3 rounded-lg border px-3 py-2.5 transition-all duration-500 sm:grid-cols-[230px_1fr_1.6fr]"
              style={{
                borderColor: lit ? l.color + "66" : "rgba(166,248,207,0.08)",
                background: cur ? l.color + "16" : lit ? "rgba(166,248,207,0.03)" : "transparent",
                opacity: lit ? 1 : 0.32,
              }}
            >
              <div className="flex items-center gap-2.5">
                <span className="mono text-[0.62rem] text-ghost-300">{String(i + 1).padStart(2, "0")}</span>
                <span className="h-2.5 w-2.5 shrink-0 rounded-full transition" style={{ background: lit ? l.color : "transparent", border: `2px solid ${l.color}`, boxShadow: cur ? `0 0 14px ${l.color}` : "none" }} />
                <span className={`display text-sm ${lang === "zh" ? "zh" : ""}`} style={{ color: lit ? l.color : "#586b62" }}><T v={l.name} /></span>
              </div>
              <div className="mono text-[0.66rem] text-ghost-200"><T v={l.scale} /></div>
              <div className="text-sm leading-snug text-ghost-200">
                <span className="text-ghost-300">{lang === "zh" ? "控制在此：" : "control here: "}</span><T v={l.move} />
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-5 text-sm leading-relaxed text-ghost-300">
        <T v={{
          en: "Run it bottom to top. At each layer the scale changes — a field, a river valley, a nation, a region, a city block, a building, a city, a megacity network, an off-world outpost, a whole civilization — but the move is identical: take a variable nature once controlled and bring it under human control, trading dependence on luck for dependence on engineering. Agriculture is not eleven things. It is one act — environmental control — recursing from the first kept seed all the way up to a species that manufactures its own conditions for life.",
          zh: "从下往上运行它。在每一层，尺度都在变化——一块田、一道河谷、一个国家、一个地区、一个街区、一栋建筑、一座城市、一张特大城市网络、一个地外前哨、一个完整的文明——但那个动作始终如一：取走一个自然曾经控制的变量，把它纳入人类的控制，以「对运气的依赖」换「对工程的依赖」。农业，不是十一样东西。它是同一桩行为——环境控制——从第一粒被留存的种子，一路递归到一个制造自身生命条件的物种。",
        }} />
      </p>
    </div>
  );
}
