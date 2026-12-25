import type { Metadata } from "next";
import "./globals.css";
import SovereignFunnel from "./SovereignFunnel";
import Script from "next/script";

const TITLE_EN =
  "Vertical Farming Engine · The Future of Food, Urban Agriculture, Controlled Environments & Civilizational Sustainability";
const TITLE_ZH = "垂直农业引擎 · 食物的未来、城市农业、受控环境与文明可持续性";
const DESC =
  "A civilization-scale, bilingual exploration of vertical farming — not as a gardening trend but as the digitization of agriculture: food production becoming programmable, urbanized, climate-independent, and algorithmically optimized. From the first irrigation ditch to AI-run grow-towers and closed-loop space habitats, how humanity is transforming farming from land-based survival into intelligent biological infrastructure.";

export const metadata: Metadata = {
  metadataBase: new URL("https://vertical-farming-engine.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "vertical farming", "controlled environment agriculture", "CEA", "hydroponics", "aeroponics", "aquaponics",
    "indoor farming", "urban agriculture", "food systems", "food security", "future of food", "soilless growing",
    "LED grow lights", "photosynthesis", "plant factory", "grow tower", "vertical farm", "greenhouse",
    "AI agriculture", "agricultural robotics", "autonomous farming", "precision agriculture", "digital twin farm",
    "climate resilience", "food infrastructure", "sustainable cities", "resource efficiency", "water efficiency",
    "synthetic biology", "gene-edited crops", "cellular agriculture", "lab-grown food", "microbial protein",
    "space farming", "Mars agriculture", "closed-loop ecology", "bioregenerative life support", "desert agriculture",
    "industrial agriculture", "irrigation", "domestication", "green revolution", "agricultural revolution",
    "programmable biology", "food economics", "automation", "civilization", "planetary sustainability",
    "Psyverse",
    "垂直农业", "受控环境农业", "水培", "气雾培", "鱼菜共生", "无土栽培", "室内农业", "城市农业",
    "食物系统", "食品安全", "食物的未来", "植物工厂", "种植塔", "温室", "LED 补光", "光合作用",
    "人工智能农业", "农业机器人", "自主农业", "精准农业", "数字孪生农场", "气候韧性", "食物基础设施",
    "可持续城市", "资源效率", "节水", "合成生物学", "基因编辑作物", "细胞农业", "实验室培育食物",
    "微生物蛋白", "太空农业", "火星农业", "闭环生态", "生物再生生命支持", "沙漠农业", "工业化农业",
    "灌溉", "驯化", "绿色革命", "可编程生物学", "食物经济学", "自动化", "文明", "行星可持续性",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Vertical Farming Engine · 垂直农业引擎 — The Future of Food" }],
    title: TITLE_EN,
    description:
      "From the first irrigation ditch to AI-run grow-towers and closed-loop space habitats. A bilingual atlas of vertical farming — soilless systems, light engineering, autonomous agriculture, urban food infrastructure, climate resilience, synthetic biology, and a unified model of future food stability.",
    url: "https://vertical-farming-engine.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: TITLE_EN,
    description: "Agriculture is no longer merely farming. It is becoming infrastructure, computation, environmental engineering, and programmable biology. A bilingual exploration of the future of food.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#04080a" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&family=Manrope:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500&family=Noto+Sans+SC:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://vertical-farming-engine.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="bg-ink-950 text-ghost-100 antialiased">
        {children}
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
        <SovereignFunnel />
      </body>
    </html>
  );
}
