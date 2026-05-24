"use client";

import { T, useLang } from "./lang";
import type { Bi } from "./lang";
import { useState } from "react";
import { BIO_LAYERS, type BioLayer } from "./content";

/* ============================================================
   EXPANSION COPY — one bilingual paragraph per BioLayer key
   ============================================================ */
const EXPANSIONS: Record<string, Bi> = {
  select: {
    en: "Selective breeding is the founding act of agriculture: observe variation, keep the best individual, repeat. Over hundreds of generations the wild teosinte grass became maize; the scrawny wolf became the collie. No understanding of heredity was required — only patience and an eye for quality. The control here is indirect and statistical, operating across decades rather than seasons, and the genetic changes achieved are modest compared to what follows. Yet every subsequent technique stands on this foundation: the insight that biology is not fixed, and that human preference can accumulate into the genome one generation at a time.",
    zh: "选择育种是农业的奠基之举：观察变异，留存最优个体，反复重复。经过数百个世代，野生的类蜀黍草成为玉米；消瘦的狼成为牧羊犬。这不需要对遗传学的任何理解——只需耐心与一双识优的眼睛。此处的控制是间接的、统计性的，以十年而非季节为单位运作，所实现的遗传变化，与后来的技术相比也颇为有限。然而，此后每一种技术都立于这一基础之上：生物并非一成不变，而人类的偏好，能以每代一点的方式积累进基因组。",
  },
  marker: {
    en: "Marker-assisted breeding keeps the traditional logic of selection but adds genomic intelligence: read the plant's DNA with molecular markers, identify which individual already carries the genes you want, and pick it immediately rather than waiting years for the trait to express. This collapses breeding timelines from decades to a few seasons, and lets breeders stack multiple traits — disease resistance, drought tolerance, yield — without expensive field trials for each combination. The genome becomes a map you can read before you plant. The organism is still reproduced conventionally; only the selection is faster and more precise.",
    zh: "分子标记辅助育种保留了传统选择的逻辑，但加入了基因组智能：用分子标记读取植物的 DNA，识别哪个个体已携带你想要的基因，并立即择选它，而非等上数年让性状显现。这把育种时间线从数十年压缩到数个季节，并让育种者能叠加多个性状——抗病、耐旱、产量——而无需为每一种组合付出昂贵的田间试验。基因组成为一张你可以在播种之前就能读懂的地图。生物体仍以传统方式繁殖；只有选择变得更快、更精确。",
  },
  transgenic: {
    en: "Transgenics cross the species boundary: a gene from a soil bacterium, an insect, or another plant can be inserted into a crop's genome, conferring traits that no amount of conventional crossing could produce. Bt crops carry a bacterial gene that makes them toxic to specific insects but harmless to humans; Golden Rice carries genes for beta-carotene synthesis borrowed from daffodils. The technique is powerful and imprecise — the inserted gene lands somewhat randomly — but it opened a new conceptual door: the organism is no longer limited to traits found in its own gene pool. Biology becomes, for the first time, a substrate you can engineer across the boundaries of species.",
    zh: "转基因技术跨越了物种界限：一段来自土壤细菌、昆虫或另一种植物的基因，可以被插入一种作物的基因组，赋予任何传统杂交都无法产生的性状。Bt 作物携带一段细菌基因，使其对特定昆虫有毒而对人无害；黄金大米携带从水仙花借来的合成 β-胡萝卜素的基因。这项技术强大而不精准——插入的基因在某种程度上随机着陆——但它打开了一扇新的概念之门：生物体不再局限于其自身基因库中存在的性状。生物学，第一次成为一种你能跨物种边界进行工程化的基底。",
  },
  crispr: {
    en: "CRISPR-Cas9 is a molecular scalpel borrowed from bacterial immunity: it finds a precise sequence in the genome and cuts it, allowing a single base pair or a short stretch to be deleted, corrected, or replaced. Where transgenics insert foreign material, CRISPR mostly edits what is already there — a tuning dial rather than a cut-and-paste. A lettuce can be optimized for a short indoor cycle in a single generation; a tomato can be adjusted for flavor rather than shelf life; a crop can be taught to ignore the daylength cue it was once a slave to. The speed and precision compress what once took decades of breeding into a single research cycle.",
    zh: "CRISPR-Cas9 是一把借自细菌免疫系统的分子手术刀：它在基因组中找到精确的序列并切割，允许单个碱基对或一小段被删除、校正或替换。转基因技术插入外来物质，CRISPR 则主要编辑已有之物——一个调谐旋钮，而非剪切粘贴。一株生菜可在单一世代内被优化为适应短暂的室内周期；一颗番茄可被调整为偏向风味而非货架寿命；一种作物可被教会去无视它曾经为其奴隶的昼长信号。这种速度与精度，把曾经需要数十年育种的工作，压缩进一个研究周期。",
  },
  fermentation: {
    en: "Precision fermentation reprograms a microbe — a yeast, a bacterium, a fungus — to produce a specific protein that the organism would never naturally make. Give it the gene for bovine casein, and it brews real milk protein in a fermentation tank with no cow involved. The process already produces the whey protein in many protein shakes, the enzymes in most cheeses, and the heme that makes plant-based burgers bleed. The organism is the factory; the DNA is the recipe. Energy, sugar, water and mineral salts go in; target molecules come out at food-grade purity. At scale, fermentation can produce protein with a fraction of the land and greenhouse gas of animal agriculture.",
    zh: "精准发酵将一种微生物——酵母、细菌或真菌——重编程，使其产生该生物从不会自然产生的特定蛋白质。给它牛酪蛋白的基因，它便在发酵罐中酿出真正的乳蛋白，无需任何奶牛介入。这一过程已在生产许多蛋白粉中的乳清蛋白、大多数奶酪中的酶，以及让植物基汉堡「渗血」的血红素。生物体是工厂；DNA 是配方。能量、糖、水与矿物盐流入；目标分子以食品级纯度流出。在规模化的情况下，发酵可以以动物农业占用的土地与温室气体的极小分数来生产蛋白质。",
  },
  cellular: {
    en: "Cellular agriculture takes a small biopsy from a living animal, isolates the muscle stem cells, and grows them in a nutrient-rich bioreactor. The cells multiply and differentiate into muscle fiber — the same tissue as conventional meat — without the animal ever being slaughtered, fed, or transported. The product is genuine meat: same protein structure, same amino acid profile, potentially the same texture and taste. Early cultivated burgers cost hundreds of thousands of dollars; the price is falling along a steep learning curve. The bottleneck is scale: producing enough scaffolding, growth factors and reactor volume to compete with industrial animal agriculture on cost per kilogram.",
    zh: "细胞农业从活体动物身上取一小块活检组织，分离出肌肉干细胞，在营养丰富的生物反应器中培育它们。细胞增殖并分化为肌肉纤维——与传统肉类相同的组织——而动物从未被宰杀、喂养或运输。产品是真正的肉：相同的蛋白质结构、相同的氨基酸谱，可能具有相同的质地与味道。早期的培养肉汉堡价格高达数十万美元；成本正沿着陡峭的学习曲线下降。瓶颈在于规模：生产足够的支架、生长因子与反应器容量，以在每公斤成本上与工业化动物农业竞争。",
  },
  synthetic: {
    en: "Programmable organisms are the frontier of synthetic biology: designing living systems from the ground up, like writing code — assembling genetic circuits, regulatory networks and metabolic pathways that perform a function no natural organism was ever designed to do. A microorganism might be engineered to synthesize a complex flavor molecule, to detect a pathogen and signal it, to produce a biopolymer for packaging, or to grow into a structural material on demand. The food application is the most dramatic: organisms programmed to produce every macronutrient and micronutrient in a controlled environment, transforming food from something you grow into something you compile — and closing, finally, the distance between the lab and the harvest.",
    zh: "可编程生物是合成生物学的前沿：从头设计活的系统，如同编写代码——组装基因回路、调控网络与代谢通路，执行任何自然生物体都从未被设计去完成的功能。一种微生物可能被工程化，以合成复杂的风味分子、检测病原体并发出信号、生产用于包装的生物聚合物，或按需生长为结构材料。食物的应用是最为戏剧性的：被编程以在受控环境中产出每一种宏量与微量营养素的生物体，把食物从你所种植之物，转变为你所编译之物——最终消弭实验室与收获之间的距离。",
  },
};

/* ============================================================
   DNA HELIX — decorative inline SVG
   ============================================================ */
function HelixSVG() {
  return (
    <svg
      width="24"
      height="480"
      viewBox="0 0 24 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="flex-shrink-0 opacity-40"
    >
      {/* strand A */}
      <path
        d="M12 0 C22 30 2 60 12 90 C22 120 2 150 12 180 C22 210 2 240 12 270 C22 300 2 330 12 360 C22 390 2 420 12 450 C22 480 12 480 12 480"
        stroke="#37e08a"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="animate-[pulse_4s_ease-in-out_infinite]"
      />
      {/* strand B */}
      <path
        d="M12 0 C2 30 22 60 12 90 C2 120 22 150 12 180 C2 210 22 240 12 270 C2 300 22 330 12 360 C2 390 22 420 12 450 C2 480 12 480 12 480"
        stroke="#c46bff"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="animate-[pulse_4s_ease-in-out_0.5s_infinite]"
      />
      {/* rungs */}
      {[45, 90, 135, 180, 225, 270, 315, 360, 405, 450].map((y) => (
        <line
          key={y}
          x1="4"
          y1={y}
          x2="20"
          y2={y}
          stroke="#2ad2dd"
          strokeWidth="1"
          opacity="0.6"
        />
      ))}
      {/* rung dots */}
      {[45, 90, 135, 180, 225, 270, 315, 360, 405, 450].map((y) => (
        <circle key={`dot-${y}`} cx="12" cy={y} r="2" fill="#2ad2dd" opacity="0.5" />
      ))}
    </svg>
  );
}

/* ============================================================
   INTENSITY BAR
   ============================================================ */
function IntensityBar({ pct, accent }: { pct: number; accent: string }) {
  return (
    <div className="h-1.5 w-full rounded-full bg-ink-800 overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{ width: `${pct}%`, backgroundColor: accent, boxShadow: `0 0 6px ${accent}66` }}
      />
    </div>
  );
}

/* ============================================================
   LAYER ROW
   ============================================================ */
function LayerRow({
  layer,
  index,
  total,
  isSelected,
  onSelect,
}: {
  layer: BioLayer;
  index: number; // 0 = most frontier (top), 6 = most ancient (bottom)
  total: number;
  isSelected: boolean;
  onSelect: () => void;
}) {
  // index 0 = top = most controlled (frontier), index 6 = bottom = least controlled (ancient)
  // intensity increases as we go UP (lower index = higher intensity)
  const controlPct = Math.round(((total - index) / total) * 100);
  const expansion = EXPANSIONS[layer.key];
  const { lang } = useLang();

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => e.key === "Enter" && onSelect()}
      className={[
        "group relative cursor-pointer rounded-lg border transition-all duration-300 outline-none",
        "focus-visible:ring-2 focus-visible:ring-leaf-400",
        isSelected
          ? "bg-ink-800 border-l-2 border-t border-r border-b border-ink-700"
          : "bg-ink-900 border-ink-800 hover:bg-ink-850 hover:border-ink-700",
      ].join(" ")}
      style={isSelected ? { borderLeftColor: layer.accent } : {}}
      aria-expanded={isSelected}
    >
      {/* collapsed row */}
      <div className="flex items-center gap-3 px-4 py-3">
        {/* index indicator */}
        <span
          className="label-mono text-xs w-5 text-right flex-shrink-0 tabular-nums"
          style={{ color: layer.accent }}
        >
          {String(total - index).padStart(2, "0")}
        </span>

        {/* name */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span
              className="display text-sm font-semibold leading-tight"
              style={{ color: layer.accent }}
            >
              <T v={layer.name} />
            </span>
            <span className="label-mono text-xs text-ghost-500 hidden sm:inline">
              <T v={layer.gloss} />
            </span>
          </div>
        </div>

        {/* horizon badge */}
        <span
          className="label-mono text-[0.6rem] px-2 py-0.5 rounded-full border flex-shrink-0"
          style={{ borderColor: `${layer.accent}55`, color: layer.accent, backgroundColor: `${layer.accent}11` }}
        >
          <T v={layer.horizon} />
        </span>

        {/* example chip */}
        <span className="hidden md:inline label-mono text-[0.6rem] px-2 py-0.5 rounded bg-ink-800 text-ghost-400 flex-shrink-0 border border-ink-700">
          <T v={layer.example} />
        </span>

        {/* intensity bar */}
        <div className="w-20 flex-shrink-0 hidden sm:block">
          <IntensityBar pct={controlPct} accent={layer.accent} />
        </div>

        {/* chevron */}
        <svg
          className={`w-3 h-3 flex-shrink-0 transition-transform duration-300 text-ghost-600 ${isSelected ? "rotate-90" : ""}`}
          fill="none"
          viewBox="0 0 12 12"
          aria-hidden="true"
        >
          <path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* expanded panel */}
      {isSelected && (
        <div className="px-4 pb-4 border-t border-ink-700 mt-1">
          {/* mobile: gloss + example that are hidden on wider screens */}
          <p className="sm:hidden label-mono text-xs text-ghost-400 mb-2">
            <T v={layer.gloss} />
          </p>

          {/* intensity bar (mobile) */}
          <div className="sm:hidden mb-3">
            <div className="flex items-center gap-2">
              <span className="label-mono text-[0.6rem] text-ghost-500">
                {lang === "en" ? "CONTROL INTENSITY" : "控制强度"}
              </span>
              <div className="flex-1">
                <IntensityBar pct={controlPct} accent={layer.accent} />
              </div>
              <span className="label-mono text-[0.6rem]" style={{ color: layer.accent }}>
                {controlPct}%
              </span>
            </div>
          </div>

          {/* meta row */}
          <div className="flex flex-wrap gap-3 mt-3 mb-3">
            <div className="flex flex-col gap-0.5">
              <span className="label-mono text-[0.6rem] text-ghost-600 uppercase tracking-wider">
                {lang === "en" ? "Example" : "实例"}
              </span>
              <span className="mono text-xs text-ghost-300">
                <T v={layer.example} />
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="label-mono text-[0.6rem] text-ghost-600 uppercase tracking-wider">
                {lang === "en" ? "Horizon" : "时间维度"}
              </span>
              <span className="mono text-xs" style={{ color: layer.accent }}>
                <T v={layer.horizon} />
              </span>
            </div>
            <div className="hidden sm:flex flex-col gap-0.5">
              <span className="label-mono text-[0.6rem] text-ghost-600 uppercase tracking-wider">
                {lang === "en" ? "Control" : "控制强度"}
              </span>
              <span className="mono text-xs" style={{ color: layer.accent }}>
                {controlPct}%
              </span>
            </div>
          </div>

          {/* expansion text */}
          {expansion && (
            <p
              className={`text-sm leading-relaxed text-ghost-300 ${lang === "zh" ? "zh" : ""}`}
              style={{ borderLeft: `2px solid ${layer.accent}44`, paddingLeft: "0.75rem" }}
            >
              {expansion[lang]}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/* ============================================================
   MAIN COMPONENT
   ============================================================ */
export default function BioStack() {
  const { lang } = useLang();
  // default-select CRISPR (index 3 from top in reversed array)
  const [selectedKey, setSelectedKey] = useState<string>("crispr");

  // Reverse so frontier (most control) is at the top
  const layersTopToBottom = [...BIO_LAYERS].reverse();

  const caption: Bi = {
    en: "Controlling the environment is only half the program; the other half is editing the organism inside it — until food becomes something you can compile.",
    zh: "控制环境只是程序的一半；另一半，是编辑其内部的生命体——直到食物，成为某种你可以「编译」之物。",
  };

  const axisLabel: Bi = {
    en: "biological control",
    zh: "生物控制强度",
  };

  return (
    <section className="holo py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* header */}
      <div className="mb-10">
        <div className="label-mono text-xs text-leaf-500 mb-2 tracking-widest uppercase">
          {lang === "en" ? "Section 07 · Biology Control Ladder" : "第07节 · 生物控制阶梯"}
        </div>
        <h2 className="display text-2xl sm:text-3xl font-bold text-ghost-50 mb-3">
          <T
            v={{
              en: "The Biology-Control Ladder",
              zh: "生物控制阶梯",
            }}
          />
        </h2>
        <p className={`text-ghost-400 text-sm leading-relaxed max-w-2xl ${lang === "zh" ? "zh" : ""}`}>
          <T v={caption} />
        </p>
      </div>

      {/* axis label — top */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-1.5">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M6 10V2M6 2l-3 3M6 2l3 3" stroke="#d9a0ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="label-mono text-[0.6rem] tracking-widest uppercase" style={{ color: "#d9a0ff" }}>
            {lang === "en" ? "FRONTIER · MAXIMUM CONTROL" : "前沿 · 最大控制"}
          </span>
        </div>
        <div className="flex-1 h-px bg-gradient-to-r from-purple-500/40 to-transparent" />
      </div>

      {/* the ladder */}
      <div className="flex gap-4">
        {/* decorative helix */}
        <div className="flex-shrink-0 flex items-start pt-2 hidden sm:block">
          <HelixSVG />
        </div>

        {/* axis track + rows */}
        <div className="flex-1 flex gap-3">
          {/* vertical axis bar */}
          <div className="flex-shrink-0 flex flex-col items-center pt-1">
            <div className="w-px flex-1 bg-gradient-to-b from-purple-500/60 via-leaf-500/30 to-ink-700/30" />
          </div>

          {/* layer rows */}
          <div className="flex-1 flex flex-col gap-2">
            {layersTopToBottom.map((layer, i) => (
              <LayerRow
                key={layer.key}
                layer={layer}
                index={i}
                total={layersTopToBottom.length}
                isSelected={selectedKey === layer.key}
                onSelect={() =>
                  setSelectedKey((prev) => (prev === layer.key ? "" : layer.key))
                }
              />
            ))}
          </div>
        </div>
      </div>

      {/* axis label — bottom */}
      <div className="flex items-center gap-3 mt-4">
        <div className="flex-1 h-px bg-gradient-to-l from-leaf-500/20 to-transparent" />
        <div className="flex items-center gap-1.5">
          <span className="label-mono text-[0.6rem] tracking-widest uppercase text-ghost-600">
            {lang === "en" ? "ANCIENT · MINIMUM CONTROL" : "远古 · 最小控制"}
          </span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M6 2v8M6 10l-3-3M6 10l3-3" stroke="#889990" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      {/* convergence footer */}
      <div className="mt-10 p-4 rounded-lg bg-ink-900 border border-ink-800 grid-bg">
        <div className="flex items-start gap-3">
          {/* molecule icon */}
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="flex-shrink-0 mt-0.5">
            <circle cx="16" cy="16" r="4" fill="#37e08a" opacity="0.2" />
            <circle cx="16" cy="16" r="2" fill="#37e08a" />
            <circle cx="6" cy="10" r="2" fill="#c46bff" />
            <circle cx="26" cy="10" r="2" fill="#2ad2dd" />
            <circle cx="6" cy="22" r="2" fill="#f5b329" />
            <circle cx="26" cy="22" r="2" fill="#c46bff" />
            <line x1="14" y1="14.5" x2="7.7" y2="11.2" stroke="#37e08a" strokeWidth="1" opacity="0.5" />
            <line x1="18" y1="14.5" x2="24.3" y2="11.2" stroke="#37e08a" strokeWidth="1" opacity="0.5" />
            <line x1="14" y1="17.5" x2="7.7" y2="20.8" stroke="#37e08a" strokeWidth="1" opacity="0.5" />
            <line x1="18" y1="17.5" x2="24.3" y2="20.8" stroke="#37e08a" strokeWidth="1" opacity="0.5" />
          </svg>
          <div>
            <div className="label-mono text-[0.6rem] text-aqua-400 uppercase tracking-widest mb-1.5">
              <T v={{ en: "The Convergence", zh: "三界汇聚" }} />
            </div>
            <p className={`text-ghost-400 text-xs leading-relaxed ${lang === "zh" ? "zh" : ""}`}>
              <T
                v={{
                  en: "Biology, software and manufacturing are fusing into one discipline. Living systems are programmed, debugged and run like code. The ladder does not end at programmable organisms — it continues into a future where the boundary between organism and machine, between harvest and compilation, dissolves entirely.",
                  zh: "生物学、软件与制造，正在熔合为同一门学科。活的系统被像代码一样编程、调试与运行。这道阶梯并不终止于「可编程生物」——它延伸进一个未来：在那里，生物体与机器之间、收获与编译之间的界限，将彻底消融。",
                }}
              />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
