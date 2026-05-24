"use client";

import { ReactNode } from "react";
import { LangProvider, LangToggle, T, useLang } from "./lang";
import { SECTIONS, FUTURES, BIG_QUESTIONS } from "./content";
import BiosphereField from "./BiosphereField";
import FarmTower from "./FarmTower";
import AgricultureLadder from "./AgricultureLadder";
import SoillessSystems from "./SoillessSystems";
import SpectrumLab from "./SpectrumLab";
import FarmOS from "./FarmOS";
import CityFoodMap from "./CityFoodMap";
import ClimateResilienceSim from "./ClimateResilienceSim";
import BioStack from "./BioStack";
import FarmEconomics from "./FarmEconomics";
import SpaceFarmSim from "./SpaceFarmSim";
import FoodStabilityModel from "./FoodStabilityModel";
import FoodAnalyst from "./FoodAnalyst";
import FoodRecursionSim from "./FoodRecursionSim";

const VIS: Record<string, ReactNode> = {
  origin: <AgricultureLadder />,
  soilless: <SoillessSystems />,
  light: <SpectrumLab />,
  ai: <FarmOS />,
  urban: <CityFoodMap />,
  climate: <ClimateResilienceSim />,
  biology: <BioStack />,
  economics: <FarmEconomics />,
  space: (
    <div className="space-y-8">
      <SpaceFarmSim />
      <FuturesGrid />
    </div>
  ),
  unified: (
    <div className="space-y-8">
      <FoodStabilityModel />
      <QuestionsGrid />
    </div>
  ),
};

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-leaf-500/12 bg-ink-950/80 px-5 py-3 backdrop-blur md:px-9">
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 32 32" className="h-8 w-8">
          <rect x="4.5" y="4.5" width="23" height="23" rx="5.5" fill="none" stroke="#15a866" strokeWidth="1.1" opacity="0.7" />
          <line x1="8" y1="8.5" x2="24" y2="8.5" stroke="#c46bff" strokeWidth="1.4" opacity="0.9" />
          <line x1="8" y1="24" x2="24" y2="24" stroke="#2ad2dd" strokeWidth="1.2" opacity="0.85" />
          <path d="M16 24 L16 13" stroke="#37e08a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <path d="M16 18 C12.5 17.5 11 15 11.5 12.5 C14.5 13 16 15 16 18 Z" fill="#37e08a" />
          <path d="M16 16 C19.5 15.5 21 13 20.5 10.5 C17.5 11 16 13 16 16 Z" fill="#6cf0ad" />
          <circle cx="16" cy="11" r="1.5" fill="#ecceff" />
        </svg>
        <div className="leading-tight">
          <div className="display text-base text-ghost-50">Vertical Farming Engine</div>
          <div className="zh text-[0.6rem] text-ghost-300">垂直农业引擎</div>
        </div>
      </div>
      <nav className="hidden gap-5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ghost-300 xl:flex">
        <a href="#origin" className="hover:text-leaf-400">Origin</a>
        <a href="#soilless" className="hover:text-leaf-400">Soilless</a>
        <a href="#light" className="hover:text-leaf-400">Light</a>
        <a href="#ai" className="hover:text-leaf-400">AI</a>
        <a href="#urban" className="hover:text-leaf-400">Urban</a>
        <a href="#climate" className="hover:text-leaf-400">Climate</a>
        <a href="#biology" className="hover:text-leaf-400">Biology</a>
        <a href="#unified" className="hover:text-leaf-400">Model</a>
      </nav>
      <div className="flex items-center gap-3">
        <LangToggle />
        <a href="https://psyverse.fun" className="hidden font-mono text-[0.58rem] uppercase tracking-[0.18em] text-aqua-400 hover:text-leaf-400 sm:block">← Psyverse</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 z-0 opacity-90"><BiosphereField /></div>
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-ink-950/30 via-transparent to-ink-950" />
      <div className="relative z-20 mx-auto w-full max-w-6xl px-6 md:px-12">
        <div className="label-mono">Psyverse · An atlas of the future of food</div>
        <div className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-ghost-300">
          EN · 中文 · seed → irrigation → fertilizer → green revolution → hydroponics → AI grow-tower → closed-loop habitat
        </div>
        <h1 className="display mt-6 text-5xl leading-[0.95] text-ghost-50 md:text-8xl">
          Vertical Farming <span className="leaf-text">Engine</span>
        </h1>
        <h2 className="zh mt-3 text-3xl text-ghost-200 md:text-5xl">垂直农业引擎</h2>

        <p className="mt-9 max-w-2xl text-lg leading-relaxed text-ghost-100 md:text-xl">
          <T v={{
            en: "For ten thousand years, food meant a bet on the weather — on rivers, seasons, soil and geographic luck. Vertical farming proposes something stranger: food production that is programmable, urbanized, climate-independent, and run by algorithms. This is the story of agriculture's slow migration from land-based survival into intelligent biological infrastructure — told from the first kept seed to a closed-loop greenhouse on Mars.",
            zh: "一万年来，食物意味着一场押在天气上的赌注——押在河流、季节、土壤与地理的运气上。垂直农业提议某种更陌生之物：可编程、城市化、气候独立、由算法运行的食物生产。这是关于农业缓慢迁徙的故事——从依赖土地的生存，迁往智能的生物基础设施——从第一粒被留存的种子，一路讲到火星上一座闭环的温室。",
          }} />
        </p>

        <div className="mt-10 max-w-2xl holo rounded-lg p-6">
          <div className="label-mono">Central thesis · 核心论点</div>
          <p className="mt-3 text-xl leading-relaxed text-ghost-50 md:text-2xl">
            <T v={{
              en: "Agriculture is no longer merely farming. It is becoming infrastructure, computation, environmental engineering, and programmable biology — civilization's attempt to design self-sustaining ecological systems rather than depend on nature to provide them.",
              zh: "农业，已不再仅仅是耕作。它正在成为基础设施、计算、环境工程，与可编程的生物学——文明试图「设计」自持的生态系统，而非「依赖」自然来提供它们。",
            }} />
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ghost-300">
          <span>10 systems · 十大系统</span>
          <span>live farm simulator · 实时农场模拟</span>
          <span>spectrum lab · climate resilience · food-stability model · recursive engine</span>
        </div>
      </div>
    </section>
  );
}

function SectionBlock({ num, id, title, sub, body, vis }: { num: string; id: string; title: any; sub: any; body: any; vis?: ReactNode }) {
  return (
    <section id={id} className="relative border-t border-leaf-500/8 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-5xl text-leaf-500/25">{num}</span>
          <div>
            <h2 className="display text-3xl text-ghost-50 md:text-5xl"><T v={title} /></h2>
            <h3 className="mt-1 text-lg text-aqua-400"><T v={sub} /></h3>
          </div>
        </div>
        <div className="mt-5 h-px rule-leaf opacity-50" />
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ghost-200"><T v={body} /></p>
        {vis && <div className="mt-12">{vis}</div>}
      </div>
    </section>
  );
}

function sectionProps(id: string) {
  const s = SECTIONS.find((x) => x.id === id)!;
  return { num: s.num, id: s.id, title: s.title, sub: s.sub, body: s.body };
}

/* ---- Section 9 : futures grid ---- */
function FuturesGrid() {
  const { lang } = useLang();
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {FUTURES.map((f, i) => (
        <div key={i} className="holo rounded-xl p-5" style={{ borderTopColor: f.accent, borderTopWidth: 2 }}>
          <div className="flex items-center justify-between">
            <span className={`display text-lg text-ghost-50 ${lang === "zh" ? "zh" : ""}`}><T v={f.name} /></span>
            <span className="font-mono text-[0.55rem] uppercase tracking-wider" style={{ color: f.accent }}><T v={f.horizon} /></span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ghost-300"><T v={f.desc} /></p>
        </div>
      ))}
    </div>
  );
}

/* ---- Section 10 : open questions ---- */
function QuestionsGrid() {
  const { lang } = useLang();
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {BIG_QUESTIONS.map((q, i) => (
        <div key={i} className="holo flex gap-4 rounded-xl p-5">
          <span className="mono shrink-0 text-2xl text-leaf-400/60">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <div className={`text-base leading-snug text-ghost-50 ${lang === "zh" ? "zh" : "display"}`}><T v={q.q} /></div>
            <p className="mt-2 font-mono text-[0.68rem] leading-relaxed text-aqua-400/80">{q.lens.en}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Body() {
  const { lang } = useLang();
  return (
    <main className="relative bg-ink-950 text-ghost-100">
      <Header />
      <Hero />

      <div className="grid-bg border-y border-leaf-500/12 bg-ink-900/60 py-2.5 overflow-hidden">
        <div className="whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.3em] text-aqua-400/70 ticker inline-block">
          {(lang === "zh"
            ? "种子 · 灌溉 · 犁 · 化肥 · 绿色革命 · 水培 · 气雾培 · 鱼菜共生 · LED光谱 · 光周期 · 营养液膜 · 传感器 · 数字孪生 · 采收机器人 · 植物工厂 · 食物塔 · 基因编辑 · 细胞农业 · 闭环 · 火星温室 · "
            : "SEED · IRRIGATION · PLOUGH · FERTILIZER · GREEN REVOLUTION · HYDROPONICS · AEROPONICS · AQUAPONICS · LED SPECTRUM · PHOTOPERIOD · NUTRIENT FILM · SENSORS · DIGITAL TWIN · HARVEST ROBOT · PLANT FACTORY · FOOD TOWER · CRISPR · CELLULAR AG · CLOSED LOOP · MARS GREENHOUSE · ").repeat(2)}
        </div>
      </div>

      {/* Flagship — the live tower simulator */}
      <section id="tower" className="relative px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">Flagship simulator · 旗舰模拟器</div>
          <h2 className="display mt-3 text-3xl text-ghost-50 md:text-5xl">
            <T v={{ en: "A farm with no weather", zh: "一座没有天气的农场" }} />
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ghost-200">
            <T v={{
              en: "Begin with the thing itself. Every input that the open field leaves to chance is here a dial you turn — light, day length, nutrient strength, temperature, carbon dioxide. Choose a crop, set the environment, and watch the tower grow toward harvest, governed by the limiting factor and shadowed always by the cost of the light.",
              zh: "从事物本身开始。露天田地交给运气的每一项输入，在此都是一个你来旋转的旋钮——光、昼长、养分浓度、温度、二氧化碳。选一种作物、设定环境，看这座塔朝着收获生长——受限制因子的支配，并始终被那束光的成本所笼罩。",
            }} />
          </p>
          <div className="mt-12"><FarmTower /></div>
        </div>
      </section>

      {SECTIONS.map((s) => (
        <SectionBlock key={s.id} {...sectionProps(s.id)} vis={VIS[s.id]} />
      ))}

      {/* AI layer — the Food Analyst */}
      <section id="analyst" className="relative border-t border-leaf-500/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">AI layer · 人工智能层</div>
          <h2 className="display mt-3 text-3xl text-ghost-50 md:text-5xl">
            <T v={{ en: "Ask the engine", zh: "向引擎发问" }} />
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ghost-200">
            <T v={{
              en: "Six disciplines, one question at a time. The analyst reads food systems structurally — as the long project of bringing the variables of production under control, not as a green-tech pitch — and answers from the lenses of an agricultural scientist, a climate strategist, a systems engineer, an urban futurist, a food-infrastructure analyst, and an ecological systems thinker. It explains mechanisms and trade-offs, not slogans.",
              zh: "六门学科，每次一个问题。这位分析者结构性地阅读食物系统——把它读作「将生产的诸变量纳入控制」这一漫长工程，而非一场绿色科技路演——并从农业科学家、气候战略家、系统工程师、城市未来学家、食物基础设施分析者与生态系统思想者的视角作答。它解释机制与取舍，而非口号。",
            }} />
          </p>
          <div className="mt-12"><FoodAnalyst /></div>
        </div>
      </section>

      {/* Recursive engine */}
      <section id="recursion" className="relative border-t border-leaf-500/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">Recursive engine · 递归引擎</div>
          <h2 className="display mt-3 text-3xl text-ghost-50 md:text-5xl">
            <T v={{ en: "Run the engine, scale by scale", zh: "逐尺度地，运行这台引擎" }} />
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ghost-200">
            <T v={{
              en: "The same move repeats from the first kept seed to a planet-spanning life-support system: take a variable nature once controlled — which seed, the water, the soil, the genes, the light, the whole climate — and bring it under human control. Let it run, from a single field to a civilization that manufactures its own conditions for life.",
              zh: "同一个动作，从第一粒被留存的种子，一路重复到一套横跨行星的生命支持系统：取走一个自然曾经控制的变量——哪粒种子、水、土壤、基因、光、整个气候——把它纳入人类的控制。让它运行，从一块田地，到一个制造自身生命条件的文明。",
            }} />
          </p>
          <div className="mt-12"><FoodRecursionSim /></div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative border-t border-leaf-500/8 px-6 py-32 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="display text-3xl leading-snug text-ghost-50 md:text-6xl">
            <T v={{ en: "A vertical farm is the conditions for life, re-formed into something a civilization can design, control, and carry with it.", zh: "一座垂直农场，是被重新塑造的生命条件——塑造成某种文明能够设计、能够控制、能够随身携带之物。" }} />
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-ghost-300">
            <T v={{
              en: "From a ditch cut to bring the river to the field, to a sealed tower that breathes for its crew on Mars, the same act repeats: take a variable nature once controlled and bring it under human control. Agriculture has been quietly migrating off the land and into infrastructure for ten thousand years; vertical farming is that migration approaching its limit, where food production becomes a programmable, self-sustaining system rather than a gift of the season. The future may hinge on whether we can make these systems cheap, clean and resilient enough to feed dense, warming, planetary-scale societies — and on who comes to own the machinery that grows our food.",
              zh: "从一条引河入田的水渠，到一座在火星上为乘员呼吸的密封塔，同一桩行为不断重复：取走一个自然曾经控制的变量，把它纳入人类的控制。一万年来，农业一直在悄然地从土地迁出、迁入基础设施；垂直农业，正是那场迁徙逼近其极限之处——在那里，食物生产成为一个可编程、自持的系统，而非季节的馈赠。未来，或许系于我们能否把这些系统造得足够廉价、清洁、有韧性，以喂养密集、升温、行星尺度的社会——也系于：谁，将拥有那台种植我们食物的机器。",
            }} />
          </p>
          <div className="mx-auto mt-10 max-w-xl rounded-lg border border-aqua-500/25 bg-ink-900/60 p-5">
            <p className="text-xs leading-relaxed text-ghost-300">
              <T v={{
                en: "An educational synthesis of agricultural science, plant physiology, controlled-environment engineering, climate science, economics and systems thinking. Figures are order-of-magnitude; simulations are illustrative simplifications, not forecasts. It reads food systems by their mechanisms and trade-offs, and states open questions as open.",
                zh: "一份融合农业科学、植物生理学、受控环境工程、气候科学、经济学与系统思维的教育性综述。文中数字为数量级估计；模拟为示意性的简化，而非预测。它以机制与权衡来阅读食物系统，并把悬而未决的问题，如实陈述为悬而未决。",
              }} />
            </p>
          </div>
          <div className="mx-auto mt-12 h-px w-40 rule-leaf" />
          <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-aqua-400/70">
            Vertical Farming Engine · 垂直农业引擎 · Psyverse · 2026
          </p>
        </div>
      </section>

      <footer className="border-t border-leaf-500/12 bg-ink-950 px-6 py-16 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <div className="display text-xl text-ghost-50">Vertical Farming Engine</div>
            <div className="zh mt-1 text-sm text-ghost-300">垂直农业引擎</div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ghost-300">
              <T v={{ en: "The future of food, urban agriculture, controlled environments, and civilizational sustainability.", zh: "食物的未来、城市农业、受控环境，与文明的可持续性。" }} />
            </p>
          </div>
          <div>
            <div className="label-mono">Systems · 系统</div>
            <ul className="mt-4 space-y-1.5 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ghost-300">
              {SECTIONS.slice(0, 6).map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="hover:text-leaf-400">{s.num} · <T v={s.title} /></a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label-mono">Companion archives</div>
            <ul className="mt-4 space-y-1.5 text-sm text-ghost-300">
              <li><a href="https://energy-engine.psyverse.fun" className="hover:text-leaf-300">Energy Engine · 能量引擎</a></li>
              <li><a href="https://health-engine.psyverse.fun" className="hover:text-leaf-300">Health Engine · 健康引擎</a></li>
              <li><a href="https://wealth-engine.psyverse.fun" className="hover:text-leaf-300">Wealth Engine · 财富引擎</a></li>
              <li className="pt-3"><a href="https://psyverse.fun" className="text-aqua-400 hover:text-leaf-300">↩ All Psyverse archives</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 h-px max-w-7xl rule-leaf" />
        <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between text-[0.58rem] uppercase tracking-[0.3em] text-ghost-300">
          <div>© 2026 Gewenbo · Psyverse</div>
          <div>EN · 中文 · educational</div>
        </div>
      </footer>
    </main>
  );
}

export default function VerticalFarmEngine() {
  return (
    <LangProvider>
      <Body />
    </LangProvider>
  );
}
