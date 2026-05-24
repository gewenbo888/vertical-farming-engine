import { Bi } from "./lang";

/* ============================================================
   THE TEN SYSTEMS — section headers + essays
   ============================================================ */
export type Section = { num: string; id: string; title: Bi; sub: Bi; body: Bi };

export const SECTIONS: Section[] = [
  {
    num: "01", id: "origin",
    title: { en: "The Origin of Agriculture", zh: "农业的起源" },
    sub: { en: "How a wild grass became civilization's method of manufacturing calories", zh: "一株野草，如何成为文明制造卡路里的方法" },
    body: {
      en: "For most of the human story there was no agriculture, only the search for it — bands following the herds, reading the seasons, eating what the land happened to offer. Then, in a dozen places at once, people stopped chasing food and began to make it: a seed kept rather than eaten, a wild grass bred toward fatter grain, a ditch cut to bring the river to the field. This was the first great act of environmental control. Each revolution since has been a deeper one — irrigation governed water, the plough and the ox externalized muscle, crop rotation managed the soil, the Haber-Bosch process synthesized fertility from air, the Green Revolution re-coded the plant itself. Read across ten thousand years, the arc is unmistakable: humanity steadily pulling the variables of food production — water, soil, sunlight, genetics, climate — out of nature's hands and into its own. Vertical farming is not a break from that story. It is its logical endpoint: the moment we attempt to control every variable at once.",
      zh: "在人类故事的大部分时间里，并没有农业，只有对它的寻觅——部落跟着兽群、读着季节、吃着土地恰巧给予之物。然后，在十几个地方同时，人们停止追逐食物，开始制造它：一粒被留存而非吃掉的种子、一株被育向更饱满谷粒的野草、一条引河入田的水渠。这是环境控制的第一桩伟业。此后的每一次革命，都是一次更深的控制——灌溉治理了水，犁与牛外化了肌肉，轮作管理了土壤，哈伯—博施法从空气中合成了肥力，绿色革命则重新编码了植物本身。贯穿一万年来读，那道弧线清晰无误：人类稳步地把食物生产的诸变量——水、土、阳光、基因、气候——从自然之手中抽出，握入自己手中。垂直农业并非这故事的断裂。它是它合乎逻辑的终点：我们试图同时控制每一个变量的那一刻。",
    },
  },
  {
    num: "02", id: "soilless",
    title: { en: "Hydroponics, Aeroponics & Aquaponics", zh: "水培、气雾培与鱼菜共生" },
    sub: { en: "When the oldest assumption of farming — that food grows in soil — quietly dissolved", zh: "当农业最古老的假设——食物长在土里——悄然瓦解" },
    body: {
      en: "Soil is not, strictly, food for a plant. It is a delivery system — a slow, crowded, weather-dependent substrate that holds water and dissolved minerals near the roots. Once you understand that, you can replace it. Hydroponics feeds roots directly with a tuned nutrient solution, dosing exactly the nitrogen, phosphorus, potassium and trace elements a crop wants, and recirculating the water so that almost none is lost. Aeroponics goes further, suspending roots in air and misting them, so they breathe as well as drink — the technique NASA refined for orbit. Aquaponics closes a loop instead: fish produce ammonia, bacteria convert it to nitrate, plants drink the nitrate and clean the water that returns to the fish. Freed from soil, the farm is freed from geography. Water use can fall by ninety percent because nothing drains away; yields per area can rise tenfold because the root zone is optimized and the seasons no longer rule. The plant stops being something the land permits, and becomes something a system provides.",
      zh: "严格说来，土壤并不是植物的食物。它是一套递送系统——一种缓慢、拥挤、依赖天气的基质，把水与溶解的矿物质留在根的附近。一旦你理解了这一点，你就能替换它。水培直接以调配好的营养液喂养根系，精确投放一种作物所需的氮、磷、钾与微量元素，并循环利用水，几乎不损失分毫。气雾培走得更远，把根悬于空气中、向其喷雾，于是根既饮也呼吸——这是 NASA 为轨道而精炼的技术。鱼菜共生则闭合一个回路：鱼产生氨，细菌将其转化为硝酸盐，植物饮下硝酸盐、净化那回到鱼处的水。脱离了土壤，农场便脱离了地理。耗水量可下降九成，因为没有什么会渗漏流走；单位面积产量可上升十倍，因为根区被优化、季节不再统治。植物不再是土地所允许之物，而成为一个系统所提供之物。",
    },
  },
  {
    num: "03", id: "light",
    title: { en: "Light, Energy & Photosynthesis Engineering", zh: "光、能量与光合工程" },
    sub: { en: "Treating sunlight not as weather but as a tunable input you dial in by the photon", zh: "把阳光当作一种可调输入——按光子来拨定，而非靠天" },
    body: {
      en: "A plant is a machine that runs on light, and for all of history that machine took whatever light the sky delivered — too little in winter, too much at noon, wrong in spectrum and impossible to schedule. Indoor agriculture ends that dependency by manufacturing the light. LEDs let a grower compose a spectrum the way a sound engineer mixes a track: heavy red around 660 nanometres to drive photosynthesis, blue near 450 to keep leaves compact and dense, a touch of far-red to control how a stem reaches, even ultraviolet to thicken cell walls and sharpen flavor. Beyond color, every other variable becomes a setting — intensity measured as photon flux, day length set to whatever the crop prefers rather than what the planet's tilt allows, temperature, humidity expressed as vapor-pressure deficit, and carbon dioxide enriched far above the open air to push growth harder. Photosynthesis, the slow chemistry that underwrites all food, stops being a gift of the season and becomes a recipe — programmable biology, executed under lamps.",
      zh: "植物是一台靠光运转的机器，而在整个历史中，这台机器只能接受天空递来的任何光——冬天太少，正午太多，光谱不对，且无法排程。室内农业借由「制造光」终结了这种依赖。LED 让种植者像混音师调一条音轨那样去谱写光谱：约 660 纳米的浓重红光驱动光合，约 450 纳米的蓝光令叶片紧凑致密，一抹远红光控制茎如何伸展，甚至以紫外光加厚细胞壁、锐化风味。除颜色之外，其余每一个变量都变成一项设置——以光子通量度量的强度，被设为作物所偏好、而非行星倾角所允许的昼长，温度，以「饱和差」表达的湿度，以及被富集到远高于露天水平的二氧化碳，以更用力地推动生长。光合作用——那撑起一切食物的缓慢化学——不再是季节的馈赠，而成为一份配方：在灯下执行的、可编程的生物学。",
    },
  },
  {
    num: "04", id: "ai",
    title: { en: "AI, Robotics & Autonomous Farming", zh: "人工智能、机器人与自主农业" },
    sub: { en: "The farm becomes a closed control loop that senses, decides, and acts without a farmer in it", zh: "农场成为一个无需农夫在其中、自行感知、决策、行动的闭环" },
    body: {
      en: "Once every input is a setting, a farm becomes a control problem, and control is what machines do best. Sensors read what the eye cannot — root-zone conductivity, leaf temperature, canopy reflectance, the parts-per-million of carbon in the air — thousands of times a day. A model fuses those streams into a picture of how the crop is actually doing, and a digital twin runs the next week forward to test a change before it is made. From that, the system decides: nudge the nitrogen, drop the humidity, dim the far-red, and actuators carry it out without a hand on a valve. Computer vision watches every plant individually, catching a pest or a deficiency days before a human would, and robots transplant, prune and harvest on schedules a crew could never hold. The loop closes — sense, model, predict, decide, actuate, learn — and tightens with every cycle. The farmer's role migrates from labor to supervision to goal-setting, and the open question arrives: when a farm can run itself better than we can run it, what exactly is left for us to decide?",
      zh: "一旦每一个输入都成为一项设置，农场便成为一个控制问题，而控制，正是机器最擅长之事。传感器读取肉眼所不能见之物——根区电导率、叶面温度、冠层反射率、空气中以百万分率计的碳——每天数千次。一个模型把这些数据流融合为「作物实际状况」的图景，而一个数字孪生把未来一周向前推演，以在改动做出之前先行检验。由此，系统做出决策：微调氮、降低湿度、调暗远红，执行器无需一只手碰阀门便贯彻它。计算机视觉逐株注视每一棵植物，在人类察觉之前数天就捕捉到一只害虫或一处缺素，而机器人按一支队伍永远无法维持的节奏移栽、修剪、采收。回路闭合——感知、建模、预测、决策、执行、学习——并随每一个周期愈发收紧。农夫的角色，从劳作，迁往监督，再迁往设定目标，而那个悬而未决的问题随之降临：当一座农场能比我们更好地运行它自己，究竟还剩下什么，留给我们来决定？",
    },
  },
  {
    num: "05", id: "urban",
    title: { en: "Urbanization & Food Infrastructure", zh: "城市化与食物基础设施" },
    sub: { en: "Bringing the farm to the city instead of trucking the city's food across a continent", zh: "把农场带进城市，而非把城市的食物横跨大陆地运来" },
    body: {
      en: "The modern city eats from far away. A salad on a plate in a northern metropolis may have crossed an ocean and a thousand miles of road, losing freshness, nutrients and roughly a third of itself to spoilage before it arrives. This long, fragile supply line is invisible until it breaks — a closed border, a stuck ship, a drought two continents away — and then the shelves empty. Vertical farming proposes a different topology: grow the perishables where the people are. A plant factory in a warehouse, a farm in a shipping container, a grow-wall behind the supermarket, a tower folded into a mixed-use block — each collapses the distance from harvest to plate from weeks to hours. The payoff is not only freshness but resilience and reclaimed land: a single stacked building can match the leafy-green output of many open hectares, returning farmland to forest or wetland. Food shifts from something a city imports to something a city is built to produce, taking its place beside water, power and transit as a utility woven into the fabric of urban life.",
      zh: "现代城市，吃的是远方。北方大都会盘中的一份沙拉，可能已跨越一片海洋与千里公路，在抵达之前流失了新鲜、养分，以及因腐坏而损耗的约三分之一自身。这条漫长而脆弱的供应线在断裂之前一直隐形——一道关闭的边境、一艘搁浅的船、两个大陆之外的一场干旱——然后货架便空了。垂直农业提议一种不同的拓扑：在人所在之处种植易腐之物。仓库里的植物工厂、集装箱里的农场、超市后墙的种植墙、折叠进综合体街区的一座塔——每一个都把「从采收到餐盘」的距离，从数周压缩为数小时。其回报不只是新鲜，还有韧性与被收回的土地：一栋堆叠的建筑，能匹敌许多露天公顷的叶菜产出，把农田还给森林或湿地。食物，从城市所进口之物，转变为城市被建造来生产之物，与水、电、交通并列，成为一项编织进城市生活肌理的公共事业。",
    },
  },
  {
    num: "06", id: "climate",
    title: { en: "Climate Change & Civilizational Resilience", zh: "气候变化与文明韧性" },
    sub: { en: "What it means to grow food in a box when the weather outside can no longer be trusted", zh: "当外界天气不再可信，在一个盒子里种粮意味着什么" },
    body: {
      en: "Agriculture is humanity's largest bet on stable weather, and the weather is becoming less stable. A single bad season — a heatwave that sterilizes pollen, a drought that cracks the soil, a flood that drowns the roots, a freak frost out of season — can wipe out a harvest across an entire region at once, because every open field shares the same sky. As the climate shifts, these shocks grow more frequent and more correlated, and the just-in-time food system that feeds the cities has little slack to absorb them. A sealed, controlled environment is, in this light, less a luxury than insurance: inside it there is no drought because the water recirculates, no heatwave because the air is conditioned, no pests because the doors are closed, no failed season because there are no seasons. This does not make vertical farming a substitute for the field — it cannot feed the world on grain — but it can harden the supply of fresh, perishable, locally critical food against a destabilizing planet. The deeper question is sobering: as nature grows less reliable, does a resilient civilization increasingly have to manufacture the conditions for life rather than find them?",
      zh: "农业，是人类押在「天气稳定」上的最大一注，而天气正变得愈发不稳。单单一个坏季节——一场让花粉绝育的热浪、一场令土壤龟裂的干旱、一场淹没根系的洪水、一场反季的怪霜——就能一次抹去整个地区的收成，因为每一片露天田地，共享着同一片天空。随着气候偏移，这些冲击变得更频繁、更彼此关联，而那喂养城市的准时制食物系统，几乎没有余裕来吸收它们。以此观之，一个密封、受控的环境，与其说是奢侈，不如说是保险：在它内部，没有干旱，因为水在循环；没有热浪，因为空气被调节；没有害虫，因为门是关着的；没有歉收的季节，因为根本没有季节。这并不能使垂直农业成为田地的替代品——它无法以谷物喂饱世界——但它能把新鲜、易腐、对本地至关重要的食物之供应，加固以抵御一个正在失稳的行星。更深的问题令人清醒：当自然变得愈发不可靠，一个有韧性的文明，是否将越来越不得不去「制造」生命的条件，而非「寻找」它们？",
    },
  },
  {
    num: "07", id: "biology",
    title: { en: "Biology, Genetics & Synthetic Food", zh: "生物学、遗传与合成食物" },
    sub: { en: "When the crop itself becomes editable, and food can be grown without the farm", zh: "当作物本身变得可编辑，而食物可以脱离农场而生长" },
    body: {
      en: "Controlling the environment is only half the program; the other half is editing the organism inside it. Humanity has always shaped crops — every domesticated plant is already a heavily engineered thing, bred over millennia from a scrawny wild ancestor — but the tools have sharpened from selection to crossing to direct genetic edits. With CRISPR a trait can be tuned in a single generation: a lettuce optimized for a fast indoor cycle, a tomato bred for flavor rather than shipping, a crop taught to ignore the daylength it was once a slave to. Past the plant lies a stranger frontier. Synthetic biology reprograms microbes into tiny factories: precision fermentation already brews real milk and egg proteins with no animal involved, and microbial cultures grow protein from little more than sugar, air and electricity. Cellular agriculture grows meat from cells in a bioreactor, skipping the animal entirely. The throughline is a convergence: biology, software and manufacturing fusing into one discipline, in which living systems are programmed, debugged and run like code — and food becomes something you can compile.",
      zh: "控制环境只是程序的一半；另一半，是编辑其内部的生命体。人类一直在塑造作物——每一种被驯化的植物，都已是一件被大幅工程化之物，历经千年、从一个干瘪的野生祖先育成——但工具已从「选择」锐化到「杂交」，再到「直接的基因编辑」。借助 CRISPR，一个性状可在单一世代内被调定：一株为快速室内周期而优化的生菜、一颗为风味而非耐运而育的番茄、一种被教会去无视它曾经为其奴隶的昼长的作物。越过植物，是一片更陌生的疆域。合成生物学把微生物重编程为微小的工厂：精准发酵已在不涉及任何动物的情况下酿出真正的乳与蛋白质，而微生物培养能仅凭糖、空气与电力生长出蛋白质。细胞农业在生物反应器中由细胞培育肉类，完全跳过了动物。贯穿其中的，是一场汇聚：生物学、软件与制造，熔合为同一门学科——在其中，活的系统被像代码一样编程、调试、运行——而食物，成为某种你可以「编译」之物。",
    },
  },
  {
    num: "08", id: "economics",
    title: { en: "Economics, Capital & Scalability", zh: "经济学、资本与可扩展性" },
    sub: { en: "Why the technology works long before the spreadsheet does — and what has to change", zh: "为何这项技术早在财务模型成立之前就已奏效——以及什么必须改变" },
    body: {
      en: "The biology of indoor farming is largely solved; the economics is the hard part. A vertical farm trades the free inputs of the open field — sunlight, rain, a vast flat ground — for inputs you must buy: a building, racking, pumps, sensors, and above all electricity, since every photon a plant uses must first be paid for as power. Lighting and climate control can dominate the operating cost, which is why the math closes today only for crops that are light, fast, fragile and valuable — leafy greens, herbs, microgreens, some berries — and fails badly for the calorie staples, wheat and rice and maize, whose cheap field economics no lamp can beat. The path to scale is therefore not botanical but industrial: cheaper renewable electricity, more efficient LEDs, automation that strips out labor, and the brutal learning curve that turned solar panels and batteries from boutique to commodity. Bet on vertical farming and you are really betting that the cost of clean energy and automation keeps falling faster than the cost of land, water and climate risk keeps rising. Where those curves cross, the farm comes indoors.",
      zh: "室内农业的生物学大体已被解决；难的是经济学。一座垂直农场，以露天田地的免费输入——阳光、雨水、一片辽阔的平地——换来你必须购买的输入：一栋建筑、栽培架、水泵、传感器，以及首要的电力，因为植物所用的每一个光子，都必须先作为电费被付清。照明与气候控制能主导运营成本，这正是为何今日的账，只对那些轻、快、娇、贵的作物算得平——叶菜、香草、微型菜苗、某些浆果——而对热量主粮（小麦、稻米、玉米）则惨败，它们廉价的田间经济学，没有哪盏灯能击败。因此，通往规模的路径不是植物学的，而是工业的：更廉价的可再生电力、更高效的 LED、剥离人力的自动化，以及那条曾把太阳能板与电池从精品变为大宗商品的、残酷的学习曲线。押注垂直农业，你其实是在押：清洁能源与自动化的成本持续下降，快过土地、水与气候风险的成本持续上升。在那两条曲线交叉之处，农场便走进室内。",
    },
  },
  {
    num: "09", id: "space",
    title: { en: "Space Farming & Planetary Expansion", zh: "太空农业与行星扩张" },
    sub: { en: "The hardest version of the problem — and the one that proves it can be solved completely", zh: "这道难题最艰难的版本——也是那个证明它能被彻底解决的版本" },
    body: {
      en: "There is no soil on the Moon, no rain on Mars, no growing season in a submarine or under the Antarctic ice. Anywhere humans go beyond the thin habitable band of Earth, they must bring the conditions for life with them — and food cannot be shipped indefinitely across the void. So the off-world habitat is forced to do what the vertical farm only approximates: close the loop entirely. In a bioregenerative life-support system, plants are not just food but lungs and plumbing: they breathe in the carbon dioxide the crew breathes out and give back oxygen, they purify wastewater through their roots, and their inedible parts are composted back into the nutrients that feed the next crop. Light comes from reactors or the raw sun; nothing is allowed to leave the cycle, because nothing can be replaced. This is vertical farming taken to its absolute limit — agriculture as a sealed, self-sustaining organ of a habitat — and it runs the logic in reverse: the techniques a colony will need to survive on Mars are precisely the techniques a crowded, warming, resource-strained Earth is beginning to need at home.",
      zh: "月球上没有土壤，火星上没有雨，潜艇里、南极冰下没有生长季。人类一旦走出地球那条稀薄的宜居带，便必须随身携带生命的条件——而食物，无法无限地横跨虚空运送。于是，地外栖息地被迫去做垂直农场仅仅近似之事：彻底闭合回路。在一套生物再生生命支持系统中，植物不只是食物，更是肺与管道：它们吸入乘员呼出的二氧化碳、回赠氧气，它们以根系净化废水，它们不可食用的部分被堆肥、化回喂养下一茬作物的养分。光来自反应堆或原始的太阳；没有什么被允许离开这个循环，因为没有什么能被补充。这是垂直农业被推至其绝对极限——农业，作为一个栖息地密封、自持的器官——而它把逻辑反转过来：一个殖民地在火星上生存所需的技术，恰恰是一个拥挤、升温、资源紧张的地球，正开始在家园所需的技术。",
    },
  },
  {
    num: "10", id: "unified",
    title: { en: "The Unified Food Infrastructure Model", zh: "统一食物基础设施模型" },
    sub: { en: "One framework for the irrigation ditch, the grow-tower, and the Martian greenhouse", zh: "为灌溉水渠、种植塔与火星温室，提供同一个框架" },
    body: {
      en: "Strip away the era — the ditch, the plough, the greenhouse, the lamp-lit tower — and every advance in agriculture performs the same essential act: it takes a variable that nature once controlled and brings it under human control, trading dependence on luck for dependence on engineering. The first farmer controlled which seed grew; the irrigation engineer controlled the water; the breeder controlled the genes; the indoor grower controls light, air, temperature, nutrients and time all at once. Seen this way, the whole history of food is a single rising curve of control. The unified model proposes that the stability of a future food system can be read as the sum of eight capacities — how completely it controls the environment, how deeply it optimizes the biology, how well it coordinates everything with intelligence, how efficiently it uses water, land and nutrients, how tightly it integrates with the cities it feeds, how resilient it stands against climate shock, how reliably it is powered, and how autonomously its infrastructure can run. Run that model forward and a destination appears: food production migrating from a thing we harvest from a generous but unreliable planet into a thing we manufacture in intelligent, programmable, self-sustaining systems — life support, scaled to a civilization.",
      zh: "剥去时代——水渠、犁、温室、灯火通明的塔——农业的每一次进步都执行着同一桩本质的行为：它取走一个自然曾经控制的变量，把它纳入人类的控制，以「对运气的依赖」换「对工程的依赖」。第一位农夫控制了哪粒种子生长；灌溉工程师控制了水；育种者控制了基因；室内种植者则一举控制了光、气、温、养分与时间。如此看来，整部食物的历史，是一条单一的、不断上升的控制曲线。这个统一模型提议：一个未来食物系统的稳定性，可被读作八项能力之和——它多么彻底地控制环境、它多么深地优化生物、它多么好地以智能协调一切、它多么高效地利用水土与养分、它多么紧密地与它所喂养的城市整合、它在气候冲击前多么有韧性、它被供能得多么可靠，以及它的基础设施能多么自主地运行。让这个模型向前运行，一个目的地便浮现出来：食物生产，从一件「我们从一个慷慨却不可靠的行星上收获」之物，迁徙为一件「我们在智能、可编程、自持的系统中制造」之物——生命支持，被扩展到一个文明的尺度。",
    },
  },
];

/* ============================================================
   SECTION 1 — agricultural revolutions: the rising curve of control
   ============================================================ */
export type AgEra = { key: string; era: Bi; name: Bi; leap: Bi; controls: Bi; output: number; accent: string };
export const AG_REVOLUTIONS: AgEra[] = [
  { key: "forage", era: { en: "to ~10k BCE", zh: "至约前1万" }, name: { en: "Foraging", zh: "采集狩猎" }, leap: { en: "eat what the land happens to offer", zh: "吃土地恰巧给予之物" }, controls: { en: "nothing — food is found, not made", zh: "无——食物被寻得，而非被造" }, output: 4, accent: "#889990" },
  { key: "domestic", era: { en: "~10k BCE", zh: "约前1万" }, name: { en: "Domestication", zh: "驯化" }, leap: { en: "keep the seed, breed the wild grass", zh: "留存种子，驯育野草" }, controls: { en: "which organisms grow", zh: "哪些生命体生长" }, output: 14, accent: "#37e08a" },
  { key: "irrigate", era: { en: "~6000 BCE", zh: "约前6000" }, name: { en: "Irrigation", zh: "灌溉" }, leap: { en: "cut a ditch, bring the river to the field", zh: "凿渠引河入田" }, controls: { en: "water supply", zh: "水的供给" }, output: 26, accent: "#2ad2dd" },
  { key: "plough", era: { en: "~3000 BCE", zh: "约前3000" }, name: { en: "Plough & ox", zh: "犁与牛" }, leap: { en: "externalize muscle into the animal and tool", zh: "把肌肉外化进牲畜与工具" }, controls: { en: "soil and labor", zh: "土壤与劳力" }, output: 38, accent: "#f5b329" },
  { key: "rotation", era: { en: "~1700", zh: "约1700" }, name: { en: "Rotation & manure", zh: "轮作与施肥" }, leap: { en: "manage fertility instead of exhausting it", zh: "管理地力，而非耗尽它" }, controls: { en: "soil fertility", zh: "土壤肥力" }, output: 50, accent: "#f5b329" },
  { key: "mechanize", era: { en: "~1850", zh: "约1850" }, name: { en: "Mechanization", zh: "机械化" }, leap: { en: "the engine replaces the horse and the hand", zh: "引擎取代马匹与人手" }, controls: { en: "scale of labor", zh: "劳作的规模" }, output: 64, accent: "#f5b329" },
  { key: "haber", era: { en: "1910", zh: "1910" }, name: { en: "Synthetic fertilizer", zh: "合成化肥" }, leap: { en: "Haber–Bosch pulls fertility from the air", zh: "哈伯—博施法从空气中提取肥力" }, controls: { en: "nutrient supply", zh: "养分的供给" }, output: 76, accent: "#2ad2dd" },
  { key: "green", era: { en: "~1960", zh: "约1960" }, name: { en: "Green Revolution", zh: "绿色革命" }, leap: { en: "high-yield varieties re-code the plant", zh: "高产品种重新编码植物" }, controls: { en: "the genetics of yield", zh: "产量的遗传学" }, output: 88, accent: "#37e08a" },
  { key: "cea", era: { en: "now →", zh: "当下 →" }, name: { en: "Controlled environment", zh: "受控环境" }, leap: { en: "control every variable at once, indoors", zh: "在室内，一举控制每一个变量" }, controls: { en: "the entire environment", zh: "整个环境" }, output: 99, accent: "#c46bff" },
];

/* ============================================================
   SECTION 2 — soilless systems + resource comparison vs the field
   ============================================================ */
export type SoillessSystem = { key: string; name: Bi; principle: Bi; medium: Bi; strength: Bi; tradeoff: Bi; accent: string };
export const SOILLESS_SYSTEMS: SoillessSystem[] = [
  {
    key: "hydro", name: { en: "Hydroponics", zh: "水培" },
    principle: { en: "roots bathe in a recirculating nutrient solution", zh: "根系浸于循环的营养液中" },
    medium: { en: "water + tuned mineral salts", zh: "水 + 调配的矿物盐" },
    strength: { en: "precise, proven, scalable; the workhorse of indoor farms", zh: "精确、成熟、可扩展；室内农场的主力" },
    tradeoff: { en: "a pump failure can starve the roots fast", zh: "一次泵故障，能迅速使根系挨饿" },
    accent: "#2ad2dd",
  },
  {
    key: "aero", name: { en: "Aeroponics", zh: "气雾培" },
    principle: { en: "roots hang in air and are misted with nutrients", zh: "根系悬于空气中，被喷以营养雾" },
    medium: { en: "air + a fine nutrient mist", zh: "空气 + 细密的营养雾" },
    strength: { en: "maximum oxygen at the root, least water of all — NASA's choice", zh: "根部氧气最大，耗水最少——NASA 之选" },
    tradeoff: { en: "unforgiving; nozzles clog, roots dry in minutes", zh: "毫不宽容；喷嘴易堵，根数分钟即干" },
    accent: "#37e08a",
  },
  {
    key: "aqua", name: { en: "Aquaponics", zh: "鱼菜共生" },
    principle: { en: "fish waste feeds plants; plants clean the fish's water", zh: "鱼的排泄喂养植物；植物净化鱼的水" },
    medium: { en: "a living fish–bacteria–plant loop", zh: "一个鱼—细菌—植物的活回路" },
    strength: { en: "closes the nutrient loop; yields two crops, fish and greens", zh: "闭合养分回路；一举两收，鱼与菜" },
    tradeoff: { en: "a living balance — harder to tune, slower to change", zh: "一种活的平衡——更难调校，改变更慢" },
    accent: "#c46bff",
  },
];

export type ResourceMetric = { key: string; metric: Bi; field: number; vertical: number; better: "low" | "high"; note: Bi };
export const RESOURCE_METRICS: ResourceMetric[] = [
  { key: "water", metric: { en: "Water per kg", zh: "每公斤耗水" }, field: 100, vertical: 5, better: "low", note: { en: "recirculation loses almost none to soil or sky", zh: "循环利用几乎不向土壤或天空流失" } },
  { key: "land", metric: { en: "Land per kg", zh: "每公斤占地" }, field: 100, vertical: 2, better: "low", note: { en: "stacking and year-round cycles multiply density", zh: "堆叠与全年周期，倍增产出密度" } },
  { key: "yield", metric: { en: "Yield per m² footprint", zh: "每平方米地面产量" }, field: 12, vertical: 100, better: "high", note: { en: "many tiers, no fallow season, tuned conditions", zh: "多层、无休耕季、调定的条件" } },
  { key: "pesticide", metric: { en: "Pesticide use", zh: "农药使用" }, field: 100, vertical: 4, better: "low", note: { en: "a closed room keeps most pests out entirely", zh: "封闭的房间，将多数害虫完全拒之门外" } },
  { key: "weather", metric: { en: "Weather risk", zh: "天气风险" }, field: 100, vertical: 6, better: "low", note: { en: "no drought, frost or flood reaches a sealed farm", zh: "干旱、霜冻与洪水，都到不了密封的农场" } },
  { key: "miles", metric: { en: "Food miles", zh: "食物里程" }, field: 100, vertical: 8, better: "low", note: { en: "grown beside the city that eats it", zh: "在吃它的城市旁种植" } },
  { key: "energy", metric: { en: "Energy per kg", zh: "每公斤耗能" }, field: 14, vertical: 100, better: "low", note: { en: "the hard trade-off: the sun was free, the lamp is not", zh: "艰难的取舍：太阳是免费的，灯不是" } },
];

/* ============================================================
   SECTION 3 — light spectrum bands + environmental knobs
   ============================================================ */
export type SpectrumBand = { key: string; name: Bi; nm: string; effect: Bi; color: string; weight: number };
export const SPECTRUM_BANDS: SpectrumBand[] = [
  { key: "uv", name: { en: "Ultraviolet", zh: "紫外" }, nm: "280–400", effect: { en: "thickens cell walls, sharpens color & flavor, stresses defensively", zh: "加厚细胞壁，锐化色彩与风味，激发防御性逆境反应" }, color: "#9a3fe0", weight: 8 },
  { key: "blue", name: { en: "Blue", zh: "蓝光" }, nm: "400–500", effect: { en: "compact, dense leaves; opens stomata; drives early growth", zh: "紧凑致密的叶片；开放气孔；驱动早期生长" }, color: "#3d8bfd", weight: 30 },
  { key: "green", name: { en: "Green", zh: "绿光" }, nm: "500–600", effect: { en: "penetrates the canopy to lower leaves; mostly reflected (why plants look green)", zh: "穿透冠层抵达下部叶片；大部被反射（故植物呈绿）" }, color: "#37e08a", weight: 12 },
  { key: "red", name: { en: "Red", zh: "红光" }, nm: "600–700", effect: { en: "the main engine of photosynthesis; biomass and flowering", zh: "光合作用的主引擎；生物量与开花" }, color: "#ff5470", weight: 42 },
  { key: "farred", name: { en: "Far-red", zh: "远红" }, nm: "700–780", effect: { en: "signals 'shade': stems stretch, leaves expand, flowering shifts", zh: "发出「遮荫」信号：茎伸长、叶展开、花期偏移" }, color: "#c8324f", weight: 8 },
];

export type EnvKnob = { key: string; name: Bi; ideal: Bi; gloss: Bi; accent: string };
export const ENV_KNOBS: EnvKnob[] = [
  { key: "ppfd", name: { en: "Light intensity (PPFD)", zh: "光强 (PPFD)" }, ideal: { en: "200–600 µmol·m⁻²·s⁻¹", zh: "200–600 µmol·m⁻²·s⁻¹" }, gloss: { en: "how many photons land on the canopy each second", zh: "每秒落在冠层上的光子数" }, accent: "#f5b329" },
  { key: "photoperiod", name: { en: "Photoperiod", zh: "光周期" }, ideal: { en: "16–18 h for greens", zh: "叶菜 16–18 小时" }, gloss: { en: "day length set by the grower, not the planet's tilt", zh: "由种植者、而非行星倾角设定的昼长" }, accent: "#c46bff" },
  { key: "temp", name: { en: "Temperature", zh: "温度" }, ideal: { en: "18–24 °C", zh: "18–24 °C" }, gloss: { en: "the pace of every metabolic reaction", zh: "每一项代谢反应的速度" }, accent: "#ff5470" },
  { key: "vpd", name: { en: "Humidity (VPD)", zh: "湿度 (VPD)" }, ideal: { en: "0.8–1.2 kPa", zh: "0.8–1.2 kPa" }, gloss: { en: "how hard the air pulls water from the leaf", zh: "空气从叶片中拉走水分的力度" }, accent: "#2ad2dd" },
  { key: "co2", name: { en: "CO₂ concentration", zh: "二氧化碳浓度" }, ideal: { en: "800–1200 ppm", zh: "800–1200 ppm" }, gloss: { en: "enriched far above open air to push growth", zh: "富集至远高于露天，以推动生长" }, accent: "#37e08a" },
];

/* ============================================================
   SECTION 4 — the autonomous control loop + AI tasks
   ============================================================ */
export type ControlStage = { key: string; name: Bi; gloss: Bi; accent: string };
export const CONTROL_LOOP: ControlStage[] = [
  { key: "sense", name: { en: "Sense", zh: "感知" }, gloss: { en: "thousands of readings a day the eye can't take", zh: "每天数千次肉眼无法采的读数" }, accent: "#2ad2dd" },
  { key: "model", name: { en: "Model", zh: "建模" }, gloss: { en: "fuse the streams into a picture of the crop", zh: "把数据流融合为作物的图景" }, accent: "#37e08a" },
  { key: "predict", name: { en: "Predict", zh: "预测" }, gloss: { en: "a digital twin runs next week forward", zh: "数字孪生把下一周向前推演" }, accent: "#c46bff" },
  { key: "decide", name: { en: "Decide", zh: "决策" }, gloss: { en: "choose the nudge that maximizes the goal", zh: "选择那个最大化目标的微调" }, accent: "#f5b329" },
  { key: "actuate", name: { en: "Actuate", zh: "执行" }, gloss: { en: "valves, lamps and robots carry it out", zh: "阀门、灯与机器人贯彻它" }, accent: "#ff5470" },
  { key: "learn", name: { en: "Learn", zh: "学习" }, gloss: { en: "the outcome tunes the next decision", zh: "结果，校准下一个决策" }, accent: "#5fe6ee" },
];

export type AITask = { key: string; name: Bi; gloss: Bi; accent: string };
export const AI_TASKS: AITask[] = [
  { key: "vision", name: { en: "Computer vision", zh: "计算机视觉" }, gloss: { en: "watches every plant; catches stress days early", zh: "注视每株植物；提前数天捕捉逆境" }, accent: "#37e08a" },
  { key: "sensors", name: { en: "Sensor networks", zh: "传感器网络" }, gloss: { en: "the nervous system of the farm", zh: "农场的神经系统" }, accent: "#2ad2dd" },
  { key: "twin", name: { en: "Digital twin", zh: "数字孪生" }, gloss: { en: "a live simulation to test changes safely", zh: "一个实时模拟，安全地检验改动" }, accent: "#c46bff" },
  { key: "dosing", name: { en: "Nutrient dosing", zh: "营养投放" }, gloss: { en: "mixes the recipe to the part-per-million", zh: "把配方混合到百万分率级别" }, accent: "#f5b329" },
  { key: "robots", name: { en: "Harvest robots", zh: "采收机器人" }, gloss: { en: "transplant, prune and pick on schedule", zh: "按时移栽、修剪、采摘" }, accent: "#ff5470" },
  { key: "forecast", name: { en: "Yield forecasting", zh: "产量预测" }, gloss: { en: "promises the buyer a date and a weight", zh: "向买家承诺一个日期与一个重量" }, accent: "#5fe6ee" },
];

/* ============================================================
   SECTION 5 — urban food integration + the food-mile collapse
   ============================================================ */
export type UrbanForm = { key: string; name: Bi; gloss: Bi; accent: string };
export const URBAN_FORMS: UrbanForm[] = [
  { key: "rooftop", name: { en: "Rooftop greenhouse", zh: "屋顶温室" }, gloss: { en: "dead roof space turned into a farm", zh: "把闲置屋顶变成农场" }, accent: "#37e08a" },
  { key: "container", name: { en: "Container farm", zh: "集装箱农场" }, gloss: { en: "a sealed climate in a shipping box, anywhere", zh: "一个集装箱里的密封气候，置于任何地方" }, accent: "#2ad2dd" },
  { key: "plant-factory", name: { en: "Plant factory", zh: "植物工厂" }, gloss: { en: "a warehouse of stacked, lamp-lit racks", zh: "一座堆叠着灯照栽培架的仓库" }, accent: "#c46bff" },
  { key: "tower", name: { en: "Food tower", zh: "食物塔" }, gloss: { en: "growing floors folded into a mixed-use block", zh: "折叠进综合体街区的种植楼层" }, accent: "#f5b329" },
  { key: "grocery", name: { en: "In-store grow-wall", zh: "店内种植墙" }, gloss: { en: "harvest happens behind the produce aisle", zh: "采收，就发生在生鲜货架的后面" }, accent: "#ff5470" },
];

export type FoodChainStep = { key: string; name: Bi; conv: Bi; vert: Bi; accent: string };
export const FOOD_CHAIN: FoodChainStep[] = [
  { key: "grow", name: { en: "Grow", zh: "种植" }, conv: { en: "a distant rural region, one harvest a year", zh: "遥远的乡村地区，一年一收" }, vert: { en: "inside the city, all year round", zh: "在城市内部，全年无休" }, accent: "#37e08a" },
  { key: "transport", name: { en: "Transport", zh: "运输" }, conv: { en: "trucks, ships, 1,000+ miles, days of road", zh: "卡车、船舶，逾千英里，数日路途" }, vert: { en: "an elevator or a short van ride", zh: "一部电梯，或一段短途货运" }, accent: "#2ad2dd" },
  { key: "store", name: { en: "Store", zh: "仓储" }, conv: { en: "warehouses, cold chain, days on a shelf", zh: "仓库、冷链、货架上数日" }, vert: { en: "picked to order, hours old", zh: "按需采摘，仅数小时" }, accent: "#c46bff" },
  { key: "waste", name: { en: "Spoilage", zh: "损耗" }, conv: { en: "~30% lost before it is ever eaten", zh: "在被吃掉之前，约 30% 已损失" }, vert: { en: "near-zero; nothing has time to spoil", zh: "近乎为零；没有什么有时间腐坏" }, accent: "#f5b329" },
];

/* ============================================================
   SECTION 6 — climate shocks: the field vs the sealed farm
   ============================================================ */
export type ClimateShock = { key: string; name: Bi; gloss: Bi; fieldImpact: number; ceaImpact: number; accent: string };
export const CLIMATE_SHOCKS: ClimateShock[] = [
  { key: "drought", name: { en: "Drought", zh: "干旱" }, gloss: { en: "the soil cracks and the crop withers", zh: "土壤龟裂，作物枯萎" }, fieldImpact: 92, ceaImpact: 6, accent: "#f5b329" },
  { key: "flood", name: { en: "Flood", zh: "洪水" }, gloss: { en: "roots drown, fields turn to mud", zh: "根系溺亡，田地化为泥沼" }, fieldImpact: 85, ceaImpact: 4, accent: "#2ad2dd" },
  { key: "heat", name: { en: "Heatwave", zh: "热浪" }, gloss: { en: "extreme heat sterilizes pollen, halts set", zh: "极端高温令花粉绝育，停止坐果" }, fieldImpact: 78, ceaImpact: 5, accent: "#ff5470" },
  { key: "frost", name: { en: "Out-of-season frost", zh: "反季霜冻" }, gloss: { en: "an unexpected freeze kills tender growth", zh: "一场意外的冰冻，杀死娇嫩的新生" }, fieldImpact: 80, ceaImpact: 3, accent: "#5fe6ee" },
  { key: "pest", name: { en: "Pest outbreak", zh: "虫害爆发" }, gloss: { en: "an insect wave sweeps an open region", zh: "一波虫潮席卷露天地区" }, fieldImpact: 70, ceaImpact: 8, accent: "#37e08a" },
  { key: "soil", name: { en: "Soil degradation", zh: "土壤退化" }, gloss: { en: "erosion and salinity slowly ruin the ground", zh: "侵蚀与盐碱，缓慢毁掉土地" }, fieldImpact: 65, ceaImpact: 2, accent: "#c46bff" },
  { key: "supply", name: { en: "Supply shock", zh: "供应冲击" }, gloss: { en: "a border closes, a shipping lane jams", zh: "一道边境关闭，一条航道堵塞" }, fieldImpact: 74, ceaImpact: 18, accent: "#f5b329" },
];

/* ============================================================
   SECTION 7 — the biology-control ladder
   ============================================================ */
export type BioLayer = { key: string; name: Bi; gloss: Bi; example: Bi; horizon: Bi; accent: string };
export const BIO_LAYERS: BioLayer[] = [
  { key: "select", name: { en: "Selective breeding", zh: "选择育种" }, gloss: { en: "keep the best seed, repeat for millennia", zh: "留存最优的种子，重复千年" }, example: { en: "teosinte → maize", zh: "类蜀黍 → 玉米" }, horizon: { en: "ancient", zh: "远古" }, accent: "#889990" },
  { key: "marker", name: { en: "Marker-assisted breeding", zh: "分子标记辅助育种" }, gloss: { en: "read the genome to pick crosses faster", zh: "读取基因组，更快择选杂交" }, example: { en: "disease-resistant rice", zh: "抗病水稻" }, horizon: { en: "1990s", zh: "1990年代" }, accent: "#37e08a" },
  { key: "transgenic", name: { en: "Transgenics (GMO)", zh: "转基因 (GMO)" }, gloss: { en: "insert a gene from another organism", zh: "插入一段来自其他生命体的基因" }, example: { en: "Bt corn, golden rice", zh: "Bt 玉米、黄金大米" }, horizon: { en: "1996", zh: "1996" }, accent: "#2ad2dd" },
  { key: "crispr", name: { en: "Gene editing (CRISPR)", zh: "基因编辑 (CRISPR)" }, gloss: { en: "tune a trait precisely in one generation", zh: "在单一世代内精确调定一个性状" }, example: { en: "non-browning, fast-cycle greens", zh: "不褐变、快周期的叶菜" }, horizon: { en: "now", zh: "当下" }, accent: "#f5b329" },
  { key: "fermentation", name: { en: "Precision fermentation", zh: "精准发酵" }, gloss: { en: "reprogram microbes to brew real proteins", zh: "重编程微生物，酿出真正的蛋白质" }, example: { en: "animal-free milk & egg protein", zh: "无动物的乳与蛋白" }, horizon: { en: "now →", zh: "当下 →" }, accent: "#ff5470" },
  { key: "cellular", name: { en: "Cellular agriculture", zh: "细胞农业" }, gloss: { en: "grow meat from cells, skip the animal", zh: "由细胞培育肉类，跳过动物" }, example: { en: "cultivated meat in a bioreactor", zh: "生物反应器中的培养肉" }, horizon: { en: "emerging", zh: "正浮现" }, accent: "#c46bff" },
  { key: "synthetic", name: { en: "Programmable organisms", zh: "可编程生物" }, gloss: { en: "design living systems like code", zh: "像写代码一样设计活的系统" }, example: { en: "synthetic-biology food factories", zh: "合成生物学食物工厂" }, horizon: { en: "frontier", zh: "前沿" }, accent: "#d9a0ff" },
];

/* ============================================================
   SECTION 8 — farm economics: models scored on axes + crop fit
   ============================================================ */
export type EconAxis = { key: string; name: Bi };
export const ECON_AXES: EconAxis[] = [
  { key: "capex", name: { en: "Capital intensity", zh: "资本密集度" } },
  { key: "energy", name: { en: "Energy cost", zh: "能源成本" } },
  { key: "yield", name: { en: "Yield density", zh: "产量密度" } },
  { key: "climate", name: { en: "Climate independence", zh: "气候独立性" } },
  { key: "labor", name: { en: "Labor intensity", zh: "劳动密集度" } },
  { key: "range", name: { en: "Crop range", zh: "作物范围" } },
];

export type FarmModel = { key: string; name: Bi; era: Bi; gloss: Bi; scores: Record<string, number>; accent: string };
export const FARM_MODELS: FarmModel[] = [
  {
    key: "field", name: { en: "Open field", zh: "露天田地" }, era: { en: "10k BCE →", zh: "前1万 →" },
    gloss: { en: "free sun and rain, vast cheap land — but hostage to the sky and able to grow anything.", zh: "免费的阳光与雨水、辽阔廉价的土地——却被天空挟持，且什么都能种。" },
    scores: { capex: 25, energy: 14, yield: 12, climate: 8, labor: 55, range: 98 }, accent: "#f5b329",
  },
  {
    key: "greenhouse", name: { en: "Greenhouse", zh: "温室" }, era: { en: "1850 →", zh: "1850 →" },
    gloss: { en: "glass borrows the sun but buffers the weather; a practical middle path widely proven at scale.", zh: "玻璃借用阳光、却缓冲天气；一条务实的中间路径，已被大规模验证。" },
    scores: { capex: 55, energy: 45, yield: 48, climate: 55, labor: 45, range: 70 }, accent: "#37e08a",
  },
  {
    key: "vertical", name: { en: "Vertical CEA", zh: "垂直受控农业" }, era: { en: "now →", zh: "当下 →" },
    gloss: { en: "every variable controlled, stacked high in any location — at the cost of buying all the light.", zh: "每个变量受控，于任何地点高高堆叠——代价是购买全部的光。" },
    scores: { capex: 92, energy: 95, yield: 100, climate: 98, labor: 30, range: 35 }, accent: "#c46bff",
  },
];

export type CropFit = { key: string; crop: Bi; fit: number; note: Bi };
export const CROP_FIT: CropFit[] = [
  { key: "leafy", crop: { en: "Leafy greens", zh: "叶类蔬菜" }, fit: 96, note: { en: "light, fast, fragile, valuable — the perfect indoor crop", zh: "轻、快、娇、贵——完美的室内作物" } },
  { key: "herbs", crop: { en: "Herbs", zh: "香草" }, fit: 94, note: { en: "high value per gram, premium for freshness", zh: "每克高价值，为新鲜而溢价" } },
  { key: "microgreens", crop: { en: "Microgreens", zh: "微型菜苗" }, fit: 92, note: { en: "harvested in days, sold at a premium", zh: "数日即收，高价售出" } },
  { key: "berries", crop: { en: "Strawberries", zh: "草莓" }, fit: 72, note: { en: "high value, but slower and light-hungry", zh: "高价值，但更慢且耗光" } },
  { key: "tomato", crop: { en: "Tomatoes", zh: "番茄" }, fit: 58, note: { en: "work in greenhouses; marginal under full lighting", zh: "在温室可行；全人工照明下勉强" } },
  { key: "staple", crop: { en: "Wheat · rice · maize", zh: "小麦 · 稻 · 玉米" }, fit: 12, note: { en: "calorie staples — field economics no lamp can beat", zh: "热量主粮——田间经济学，没有灯能击败" } },
];

/* ============================================================
   SECTION 9 — space habitats + the closed ecological loop
   ============================================================ */
export type Habitat = { key: string; name: Bi; gloss: Bi; challenge: Bi; accent: string };
export const HABITATS: Habitat[] = [
  { key: "iss", name: { en: "Orbit / ISS", zh: "轨道 / 国际空间站" }, gloss: { en: "the first crops grown and eaten in microgravity", zh: "首批在微重力中种植并食用的作物" }, challenge: { en: "no gravity to settle water or roots", zh: "没有重力来沉降水或根系" }, accent: "#2ad2dd" },
  { key: "moon", name: { en: "Lunar base", zh: "月球基地" }, gloss: { en: "a buried, pressurized grow-module under regolith", zh: "月壤之下，一个深埋、加压的种植舱" }, challenge: { en: "14-day nights, radiation, dust", zh: "14天的长夜、辐射、月尘" }, accent: "#889990" },
  { key: "mars", name: { en: "Mars colony", zh: "火星殖民地" }, gloss: { en: "food the colony must grow to survive at all", zh: "殖民地必须种出、方能存活的食物" }, challenge: { en: "thin CO₂ air, cold, perchlorate soil", zh: "稀薄的二氧化碳大气、严寒、高氯酸盐土壤" }, accent: "#ff5470" },
  { key: "sub", name: { en: "Submarine", zh: "潜艇" }, gloss: { en: "fresh greens on a months-long sealed patrol", zh: "数月密封巡航中的新鲜叶菜" }, challenge: { en: "no light, no resupply, tight volume", zh: "无光、无补给、空间逼仄" }, accent: "#c46bff" },
  { key: "polar", name: { en: "Polar station", zh: "极地站" }, gloss: { en: "vegetables grown through the Antarctic winter", zh: "在南极冬季中种出的蔬菜" }, challenge: { en: "−60 °C, total darkness, isolation", zh: "−60 °C、彻底黑暗、与世隔绝" }, accent: "#5fe6ee" },
  { key: "bunker", name: { en: "Deep habitat", zh: "深层栖所" }, gloss: { en: "a sealed shelter that must feed itself indefinitely", zh: "一处必须无限期自给的密封庇护所" }, challenge: { en: "no outside input of any kind", zh: "没有任何形式的外部输入" }, accent: "#f5b329" },
];

export type LoopNode = { key: string; name: Bi; gloss: Bi; accent: string };
export const LOOP_NODES: LoopNode[] = [
  { key: "energy", name: { en: "Energy in", zh: "能量输入" }, gloss: { en: "reactor or raw sun powers the lamps", zh: "反应堆或原始太阳，为灯供能" }, accent: "#f5b329" },
  { key: "plants", name: { en: "Plants", zh: "植物" }, gloss: { en: "food, oxygen, and water purification at once", zh: "食物、氧气与水净化，一举完成" }, accent: "#37e08a" },
  { key: "crew", name: { en: "Crew", zh: "乘员" }, gloss: { en: "eat the food, breathe the oxygen", zh: "吃下食物，呼吸氧气" }, accent: "#2ad2dd" },
  { key: "air", name: { en: "Air recycling", zh: "空气循环" }, gloss: { en: "exhaled CO₂ feeds straight back to the plants", zh: "呼出的二氧化碳，直接回喂植物" }, accent: "#c46bff" },
  { key: "waste", name: { en: "Waste & water", zh: "废物与水" }, gloss: { en: "wastewater and scraps composted to nutrients", zh: "废水与残渣，堆肥为养分" }, accent: "#5fe6ee" },
];

/* ============================================================
   SECTION 9 — futures of the food system
   ============================================================ */
export type Future = { name: Bi; horizon: Bi; desc: Bi; accent: string };
export const FUTURES: Future[] = [
  { name: { en: "Urban farm ubiquity", zh: "城市农场普及" }, horizon: { en: "near", zh: "近期" }, desc: { en: "Container and rooftop farms behind every grocery store; fresh greens grown on the block they are sold on.", zh: "每家杂货店后都有集装箱与屋顶农场；新鲜叶菜，就长在出售它的街区上。" }, accent: "#37e08a" },
  { name: { en: "Desert & coastal megafarms", zh: "沙漠与海岸超级农场" }, horizon: { en: "near", zh: "近期" }, desc: { en: "Sealed farms on land too hot or too salty to till, run on solar and desalinated brine.", zh: "建在太热或太咸而无法耕作之地的密封农场，靠太阳能与淡化海水运行。" }, accent: "#f5b329" },
  { name: { en: "Autonomous farm networks", zh: "自主农场网络" }, horizon: { en: "mid", zh: "中期" }, desc: { en: "Lights-out plant factories run by AI as a networked utility, dispatched like power across a city.", zh: "由 AI 运行的熄灯植物工厂，作为联网公共事业，如电力般在城市间调度。" }, accent: "#c46bff" },
  { name: { en: "Cultivated & fermented food", zh: "培养与发酵食物" }, horizon: { en: "mid", zh: "中期" }, desc: { en: "Real protein brewed by microbes and grown from cells, decoupling food from the farm entirely.", zh: "由微生物酿造、由细胞培育的真实蛋白质，让食物彻底脱离农场。" }, accent: "#ff5470" },
  { name: { en: "Carbon-negative food", zh: "负碳食物" }, horizon: { en: "far", zh: "远期" }, desc: { en: "Closed-loop farms that store more carbon than they emit, with land returned to wild ecosystems.", zh: "储存的碳多于排放的闭环农场，并把土地还给野生生态系统。" }, accent: "#6cf0ad" },
  { name: { en: "Planetary life support", zh: "行星生命支持" }, horizon: { en: "far", zh: "远期" }, desc: { en: "Bioregenerative systems that feed off-world colonies — and harden Earth's cities against collapse.", zh: "喂养地外殖民地的生物再生系统——也加固地球城市以抵御崩溃。" }, accent: "#a3f2f6" },
];

/* ============================================================
   SECTION 10 — the unified food-stability model (8 terms)
   ============================================================ */
export type Capacity = { sym: string; name: Bi; gloss: Bi; field: number; greenhouse: number; vertical: number };
export const CAPACITIES: Capacity[] = [
  { sym: "E", name: { en: "Environmental control", zh: "环境控制" }, gloss: { en: "how many variables it pulls from nature's hands", zh: "它从自然手中抽走了多少变量" }, field: 8, greenhouse: 55, vertical: 98 },
  { sym: "B", name: { en: "Biological optimization", zh: "生物优化" }, gloss: { en: "how finely the crop itself is tuned to the system", zh: "作物本身被调校得多么贴合这个系统" }, field: 45, greenhouse: 60, vertical: 92 },
  { sym: "A", name: { en: "AI coordination", zh: "智能协调" }, gloss: { en: "how much intelligence runs the whole operation", zh: "多少智能在运行整个作业" }, field: 25, greenhouse: 50, vertical: 95 },
  { sym: "R", name: { en: "Resource efficiency", zh: "资源效率" }, gloss: { en: "how little water, land and nutrient it wastes", zh: "它浪费了多少水、土与养分" }, field: 30, greenhouse: 62, vertical: 94 },
  { sym: "U", name: { en: "Urban integration", zh: "城市整合" }, gloss: { en: "how tightly it weaves into the cities it feeds", zh: "它与所喂养的城市编织得多么紧密" }, field: 10, greenhouse: 40, vertical: 96 },
  { sym: "C", name: { en: "Climate resilience", zh: "气候韧性" }, gloss: { en: "how well it stands against a destabilizing planet", zh: "它在失稳的行星前站得多稳" }, field: 12, greenhouse: 58, vertical: 97 },
  { sym: "P", name: { en: "Energy availability", zh: "能源供给" }, gloss: { en: "how reliably it can be powered — its great dependency", zh: "它能被多么可靠地供能——它最大的依赖" }, field: 95, greenhouse: 70, vertical: 40 },
  { sym: "I", name: { en: "Autonomous infrastructure", zh: "自主基础设施" }, gloss: { en: "how completely the system can run itself", zh: "这个系统能多么彻底地运行它自己" }, field: 20, greenhouse: 48, vertical: 90 },
];

/* ============================================================
   RECURSIVE ENGINE — the same control-move at every scale
   ============================================================ */
export type RecursionLayer = { k: string; name: Bi; scale: Bi; move: Bi; color: string };
export const RECURSION_LAYERS: RecursionLayer[] = [
  { k: "forage", name: { en: "Foraging", zh: "采集" }, scale: { en: "the wild biosphere", zh: "野生生物圈" }, move: { en: "take what grows; control nothing, depend on everything.", zh: "取走自然所长之物；控制无一，依赖一切。" }, color: "#889990" },
  { k: "field", name: { en: "Primitive farming", zh: "原始农耕" }, scale: { en: "a field", zh: "一块田地" }, move: { en: "control which seed grows and where — the first variable seized.", zh: "控制哪粒种子、在何处生长——第一个被夺取的变量。" }, color: "#37e08a" },
  { k: "irrigation", name: { en: "Irrigation civilization", zh: "灌溉文明" }, scale: { en: "a river valley", zh: "一道河谷" }, move: { en: "control the water; a surplus is born and with it the city.", zh: "控制水；盈余诞生，城市随之而来。" }, color: "#2ad2dd" },
  { k: "industrial", name: { en: "Industrial agriculture", zh: "工业化农业" }, scale: { en: "a nation", zh: "一个国家" }, move: { en: "control fertility, muscle and genetics; feed billions, strain the soil.", zh: "控制肥力、肌肉与基因；喂饱数十亿，却拉伤土壤。" }, color: "#f5b329" },
  { k: "greenhouse", name: { en: "Protected cultivation", zh: "设施栽培" }, scale: { en: "a region", zh: "一个地区" }, move: { en: "control the weather under glass; the season starts to dissolve.", zh: "在玻璃下控制天气；季节开始消融。" }, color: "#6cf0ad" },
  { k: "hydro", name: { en: "Soilless vertical farm", zh: "无土垂直农场" }, scale: { en: "a city block", zh: "一个街区" }, move: { en: "control water and nutrients exactly; stack the field into the sky.", zh: "精确控制水与养分；把田地堆叠入天空。" }, color: "#5fe6ee" },
  { k: "light", name: { en: "Light-engineered growth", zh: "光工程化生长" }, scale: { en: "a building", zh: "一栋建筑" }, move: { en: "control the spectrum and the day; photosynthesis becomes a recipe.", zh: "控制光谱与昼夜；光合成为一份配方。" }, color: "#c46bff" },
  { k: "ai", name: { en: "AI-controlled ecosystem", zh: "AI 受控生态" }, scale: { en: "a city", zh: "一座城市" }, move: { en: "close the loop; the farm senses, decides and acts on its own.", zh: "闭合回路；农场自行感知、决策、行动。" }, color: "#d9a0ff" },
  { k: "autonomous", name: { en: "Autonomous food infrastructure", zh: "自主食物基础设施" }, scale: { en: "a megacity network", zh: "一张特大城市网络" }, move: { en: "food becomes a utility, networked and self-running like power and water.", zh: "食物成为一项公共事业，如水电般联网、自运行。" }, color: "#a6f8cf" },
  { k: "space", name: { en: "Closed-loop habitat", zh: "闭环栖息地" }, scale: { en: "an off-world outpost", zh: "一个地外前哨" }, move: { en: "control everything; nothing leaves the cycle, because nothing can be replaced.", zh: "控制一切；没有什么离开循环，因为没有什么能被补充。" }, color: "#a3f2f6" },
  { k: "planetary", name: { en: "Planetary biological engineering", zh: "行星生物工程" }, scale: { en: "a civilization", zh: "一个文明" }, move: { en: "life support designed at the scale of a world; a species manufactures its own conditions for life.", zh: "在一个世界的尺度上设计生命支持；一个物种，制造自身生命的条件。" }, color: "#e3c3ff" },
];

/* ============================================================
   SECTION 10 — open questions
   ============================================================ */
export type BigQ = { q: Bi; lens: { en: string } };
export const BIG_QUESTIONS: BigQ[] = [
  { q: { en: "Can controlled-environment food ever be cheap enough to feed more than the rich world's salads?", zh: "受控环境食物，能否廉价到足以喂养富裕世界沙拉之外的更多人？" }, lens: { en: "Energy & automation cost curves vs land, water and climate risk" } },
  { q: { en: "Does growing food indoors free farmland for nature, or just add a new energy burden?", zh: "室内种粮，是把农田还给自然，还是只是添了一项新的能源负担？" }, lens: { en: "Land-sparing, embodied energy, and the source of the electricity" } },
  { q: { en: "If a farm runs better without us, what is the farmer's role in the food system to come?", zh: "若一座农场没有我们反而运行得更好，未来食物系统中农夫的角色是什么？" }, lens: { en: "Autonomy, labor, supervision, and who sets the goals" } },
  { q: { en: "When the crop, the microbe and the meat are all editable, what counts as 'natural' food?", zh: "当作物、微生物与肉类皆可编辑，什么才算「天然」食物？" }, lens: { en: "Gene editing, cellular agriculture, and the politics of the natural" } },
  { q: { en: "Does a resilient civilization have to manufacture the conditions for life rather than find them?", zh: "一个有韧性的文明，是否必须「制造」生命的条件，而非「寻找」它们？" }, lens: { en: "Climate adaptation, closed loops, and food sovereignty" } },
  { q: { en: "Who controls the food supply when it becomes infrastructure owned and run by a few?", zh: "当食物供应成为由少数人拥有、运行的基础设施，谁来控制它？" }, lens: { en: "Concentration, dependency, and the governance of a vital utility" } },
];

/* ============================================================
   AI LAYER — the Food Analyst: six lenses on the deep questions
   ============================================================ */
export type AnalystLens = { key: string; role: Bi; blurb: Bi; accent: string };
export const ANALYST_LENSES: AnalystLens[] = [
  { key: "agronomist", role: { en: "Agricultural scientist", zh: "农业科学家" }, blurb: { en: "crops, soil, nutrients, yield", zh: "作物、土壤、养分、产量" }, accent: "#37e08a" },
  { key: "climate", role: { en: "Climate strategist", zh: "气候战略家" }, blurb: { en: "weather, risk, resilience, adaptation", zh: "天气、风险、韧性、适应" }, accent: "#2ad2dd" },
  { key: "engineer", role: { en: "Systems engineer", zh: "系统工程师" }, blurb: { en: "control loops, energy, automation", zh: "控制回路、能源、自动化" }, accent: "#f5b329" },
  { key: "urbanist", role: { en: "Urban futurist", zh: "城市未来学家" }, blurb: { en: "cities, logistics, infrastructure", zh: "城市、物流、基础设施" }, accent: "#c46bff" },
  { key: "economist", role: { en: "Food infrastructure analyst", zh: "食物基础设施分析者" }, blurb: { en: "cost, capital, scale, markets", zh: "成本、资本、规模、市场" }, accent: "#ff5470" },
  { key: "ecologist", role: { en: "Ecological systems thinker", zh: "生态系统思想者" }, blurb: { en: "loops, limits, the long arc", zh: "循环、极限、长程弧线" }, accent: "#a6f8cf" },
];

export type AnalystTopic = { key: string; q: Bi; views: { lens: string; text: Bi }[] };
export const ANALYST_TOPICS: AnalystTopic[] = [
  {
    key: "what-is-vf",
    q: { en: "What is vertical farming, really?", zh: "垂直农业，究竟是什么？" },
    views: [
      { lens: "agronomist", text: { en: "At the crop level it is decoupling. A plant needs light, water, dissolved nutrients, the right air and a stable temperature — nothing more. Vertical farming supplies each of those directly and optimally, removing soil and weather as middlemen. The result is a plant grown at its biological maximum, every variable held at its ideal instead of whatever the field happened to provide.", zh: "在作物层面，它是「解耦」。一株植物需要光、水、溶解的养分、合适的空气与稳定的温度——别无其他。垂直农业直接而最优地供给其中每一项，移除了「土壤」与「天气」这两个中间商。结果是一株被种在其生物学极限上的植物，每个变量都被维持在理想值，而非田地恰巧所能提供之物。" } },
      { lens: "engineer", text: { en: "Structurally it is a control system wearing a greenhouse. Once light, water, nutrients, temperature and CO₂ are all settings rather than weather, growing food becomes a closed feedback loop: sense the state, predict the trajectory, actuate a correction, repeat. The farm is less a field than a bioreactor with a recipe — and recipes can be copied, improved and run anywhere.", zh: "在结构上，它是一个披着温室外衣的控制系统。一旦光、水、养分、温度与二氧化碳都成为「设置」而非「天气」，种植食物便成为一个闭合的反馈回路：感知状态、预测轨迹、执行修正、重复。这座农场，与其说是田地，不如说是一个带配方的生物反应器——而配方，可被复制、改进，并在任何地方运行。" } },
      { lens: "ecologist", text: { en: "In the long view it is the latest step in a ten-thousand-year project: pulling the variables of food production out of nature's hands and into our own. The forager controlled nothing; the indoor grower controls everything. Vertical farming is not a new idea so much as the old idea — environmental control — finally run to completion.", zh: "从长程看，它是一个一万年项目的最新一步：把食物生产的诸变量，从自然之手中抽出，握入我们自己手中。采集者控制无一；室内种植者控制一切。垂直农业与其说是一个新想法，不如说是那个古老的想法——环境控制——终于被运行至完成。" } },
    ],
  },
  {
    key: "feed-the-world",
    q: { en: "Can vertical farming feed the world?", zh: "垂直农业能喂饱世界吗？" },
    views: [
      { lens: "economist", text: { en: "Not the calories — and that is the crucial distinction. The energy cost of replacing the sun makes staple grains, which are cheap, bulky and light-hungry, hopeless indoors. Where the math closes is on light, fast, perishable, high-value crops: greens, herbs, berries. Vertical farming will not grow the world's bread; it can secure the world's salad, and that is a real and useful thing.", zh: "喂不饱「热量」——而这正是关键的区分。替代太阳的能源成本，使主粮（廉价、笨重、耗光）在室内毫无希望。账算得平的，是那些轻、快、易腐、高价值的作物：叶菜、香草、浆果。垂直农业不会种出世界的面包；它能保住世界的沙拉，而这是一件真实且有用之事。" } },
      { lens: "agronomist", text: { en: "Think of it as a portfolio, not a replacement. The field will keep growing the calorie staples it grows cheaply and well; the indoor farm takes over the fragile, nutrient-dense, water-hungry crops that travel badly and fail in heatwaves. The two are complements. The goal is not to abolish the field but to relieve it of the crops it grows worst.", zh: "把它看作一个组合，而非一个替代。田地会继续种它廉价而擅长的热量主粮；室内农场则接管那些娇嫩、营养密集、耗水、不耐运、且在热浪中歉收的作物。两者是互补的。目标不是废除田地，而是替它卸下那些它种得最差的作物。" } },
      { lens: "ecologist", text: { en: "And there is a land argument. If dense indoor farms take over a slice of production, a far larger slice of farmland could be returned to forest and wetland — ecosystems that store carbon and shelter life. Whether that land-sparing actually happens depends on policy and price, not technology; the tool enables it but does not guarantee it.", zh: "还有一个土地论点。若密集的室内农场接管一部分生产，远大得多的一部分农田，便可被还给森林与湿地——那些封存碳、庇护生命的生态系统。这种「土地节约」是否真的发生，取决于政策与价格，而非技术；工具使之可能，却不保证它。" } },
    ],
  },
  {
    key: "energy-problem",
    q: { en: "Isn't the energy cost the fatal flaw?", zh: "能源成本，难道不是致命缺陷吗？" },
    views: [
      { lens: "engineer", text: { en: "It is the central flaw, not a fatal one — and it is a moving target. The sun delivers light for free; indoors you pay for every photon as electricity, and lighting plus climate control dominate the bill. But LED efficiency keeps climbing and clean electricity keeps getting cheaper. The bet is not that physics changes, but that the cost of a usable photon keeps falling.", zh: "它是核心缺陷，而非致命缺陷——且它是一个移动的靶子。太阳免费递送光；在室内，你为每一个光子付电费，而照明加气候控制主导着账单。但 LED 效率持续攀升，清洁电力持续变廉。这一注押的不是物理改变，而是「一个可用光子的成本」持续下降。" } },
      { lens: "climate", text: { en: "And the cost has to be weighed against what it avoids. A field crop looks cheap until you price in the failed harvests, the water drawn from a drying aquifer, the emissions of shipping it across a continent, and the spoilage on the way. Indoor energy is a visible cost replacing a pile of hidden ones. Whether the trade is good depends entirely on where the electricity comes from.", zh: "而这成本，必须与它所避免之物相权衡。一茬田间作物看起来廉价，直到你把歉收、从干涸含水层抽取的水、横跨大陆运输的排放，以及途中的损耗都计入价格。室内能源，是一笔可见的成本，替换了一堆隐藏的成本。这笔交易是否划算，完全取决于电从何处来。" } },
      { lens: "economist", text: { en: "Follow the learning curve. Solar panels and batteries went from boutique to commodity because every doubling of production cut their cost on a predictable slope. Indoor farming rides the same curves from the outside — cheaper renewables, cheaper LEDs, cheaper automation. The technology can be uneconomic today and inevitable in twenty years if those slopes hold.", zh: "追随学习曲线。太阳能板与电池从精品变为大宗商品，因为产量每翻一番，其成本就沿一条可预测的斜率下降。室内农业从外部搭乘着同样的曲线——更廉的可再生能源、更廉的 LED、更廉的自动化。若那些斜率保持，这项技术可以今日不经济，二十年后却不可避免。" } },
    ],
  },
  {
    key: "who-controls",
    q: { en: "What happens when food becomes infrastructure?", zh: "当食物成为基础设施，会发生什么？" },
    views: [
      { lens: "urbanist", text: { en: "It joins the list of things a city is expected to provide — water, power, transit, and now fresh food — woven into buildings and zoning rather than trucked in from afar. That is a gain in resilience and freshness, and a shift in responsibility: producing food becomes an urban function, planned and permitted like any other utility.", zh: "它加入了一座城市被期望提供之物的清单——水、电、交通，如今还有新鲜食物——被编织进建筑与区划，而非从远方运来。这是韧性与新鲜的增益，也是责任的转移：生产食物成为一项城市职能，像任何其他公共事业一样被规划、被许可。" } },
      { lens: "economist", text: { en: "Infrastructure is capital-intensive, and capital concentrates. The same automation that drives the cost down also raises the barrier to entry, so a handful of operators could come to own the indoor food supply of a region. A vital utility run by a few is a familiar pattern — efficient, and quietly fragile, because dependency is power.", zh: "基础设施是资本密集的，而资本会集中。那把成本压下去的同一种自动化，也抬高了进入门槛，于是少数运营者可能逐渐拥有一个地区的室内食物供应。一项由少数人运行的关键公共事业，是一种熟悉的模式——高效，且悄然脆弱，因为「依赖」即「权力」。" } },
      { lens: "climate", text: { en: "The strategic upside is food sovereignty. A city or nation that can grow critical fresh food within its own walls is far less hostage to a closed border, a stuck ship, or a drought two continents away. In a destabilizing world, the ability to manufacture food locally is not just convenience — it is a form of security.", zh: "其战略上的好处，是食物主权。一个能在自己城墙之内种出关键新鲜食物的城市或国家，远不会被一道关闭的边境、一艘搁浅的船，或两个大陆之外的一场干旱所挟持。在一个失稳的世界里，本地制造食物的能力，不只是便利——它是一种安全。" } },
    ],
  },
  {
    key: "natural-food",
    q: { en: "When everything is editable, what is 'natural' food?", zh: "当一切皆可编辑，什么是「天然」食物？" },
    views: [
      { lens: "agronomist", text: { en: "Strictly, almost nothing we eat is natural already. Maize was bred from a scrawny grass, the banana from a seedy ancestor, wheat from wild grasses over ten thousand years. Every crop is a heavily engineered organism; gene editing only speeds a process humanity has run since the first kept seed. 'Natural' has always been a story we tell about food, not a fact about it.", zh: "严格说来，我们吃的几乎没有什么已是天然的。玉米是从一株干瘪的草育成的，香蕉源自一个多籽的祖先，小麦在一万多年间由野草而来。每一种作物都是一个被大幅工程化的生命体；基因编辑只是加速了一个人类自第一粒被留存的种子起就在运行的过程。「天然」一直是我们讲给食物的一个故事，而非关于它的一个事实。" } },
      { lens: "ecologist", text: { en: "The meaningful question is not natural versus engineered but closed versus open — does the food system run within the planet's limits or overshoot them? A gene-edited, indoor-grown crop that uses a tenth of the water and spares wild land can be far more ecologically sound than a 'natural' field crop that drains an aquifer. Judge food by its loops, not its label.", zh: "有意义的问题，不是「天然 vs 工程化」，而是「闭合 vs 开放」——这个食物系统，是在行星的极限之内运行，还是超出了它们？一种基因编辑、室内种植、只用十分之一的水、并节约了荒野土地的作物，可以远比一种抽干含水层的「天然」田间作物在生态上更健全。以食物的「循环」、而非它的「标签」来评判它。" } },
      { lens: "economist", text: { en: "Markets will split, as they always do. A premium tier will sell 'natural', 'soil-grown' and 'heirloom' as luxury stories, while engineered and cultivated food competes on price, consistency and footprint for the mass market. Both will exist; what 'natural' means will be decided less in a lab than in branding, regulation and what people are willing to pay for a word.", zh: "市场会分化，一如既往。一个高端层级，会把「天然」「土培」「传家宝品种」当作奢侈故事来卖，而工程化与培养的食物，则在价格、一致性与足迹上为大众市场竞争。两者都会存在；「天然」意味着什么，将更少在实验室、而更多在品牌、监管，以及人们愿为一个词付多少钱之中被决定。" } },
    ],
  },
];
