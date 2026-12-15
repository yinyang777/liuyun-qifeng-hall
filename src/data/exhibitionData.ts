export interface BilingualText {
  zh: string;
  en: string;
}

export interface HeroMetric {
  id: string;
  value: string;
  unit?: BilingualText;
  label: BilingualText;
  sublabel: BilingualText;
  targetSection: string;
}

export interface CultureSite {
  id: string;
  date: string;
  name: BilingualText;
  tag: BilingualText;
  summary: BilingualText;
  highlight: BilingualText;
  relatedTermIds: string[];
}

export interface CraftCompareDimension {
  id: string;
  dimension: BilingualText;
  handmade: BilingualText;
  machine: BilingualText;
  curatorTip: BilingualText;
}

export interface CraftProcessStep {
  stepNumber: number;
  id: string;
  title: BilingualText;
  temperature: BilingualText;
  durationHint: BilingualText;
  summary: BilingualText;
  difficulty: BilingualText;
  failureRisk: BilingualText;
  relatedTermIds: string[];
}

export interface GlazePendantExperience {
  id: string;
  name: BilingualText;
  symbolism: BilingualText;
  craftNote: BilingualText;
  accentColor: string;
}

export interface SmartAgriSensor {
  id: string;
  name: BilingualText;
  category: BilingualText;
  role: BilingualText;
  relatedTermId?: string;
}

export interface CoopPainPoint {
  id: string;
  title: BilingualText;
  challenge: BilingualText;
  solution: BilingualText;
  discipline: BilingualText;
  relatedTermIds: string[];
}

export interface LocalProduceItem {
  id: string;
  name: BilingualText;
  category: 'fruit' | 'vegetable' | 'planned';
  categoryLabel: BilingualText;
  certification: BilingualText;
  features: BilingualText;
  glazePairing: BilingualText;
  storyNote: BilingualText;
  relatedTermIds: string[];
}

export interface LivestreamSession {
  id: string;
  dateLabel: BilingualText;
  phase: 'promo-baseline' | 'promo-glaze' | 'sales-bundle';
  phaseLabel: BilingualText;
  exposureNum: number;
  exposureText: BilingualText;
  viewsNum: number;
  viewsText: BilingualText;
  avgStaySeconds: number;
  avgStayText: BilingualText;
  commentsText: string;
  likesNum?: number;
  likesText: string;
  sharesText: string;
  newFollowers: number;
  orders: number;
  note: BilingualText;
}

export interface FieldworkPhoto {
  id: string;
  image: string;
  date: string;
  dayLabel: BilingualText;
  location: BilingualText;
  title: BilingualText;
  caption: BilingualText;
  anonymousTitle: BilingualText;
  anonymousCaption: BilingualText;
  hasSchoolFlag: boolean;
  evidenceCode: string;
}

export interface CommunicationLayer {
  id: string;
  layerName: BilingualText;
  coreTask: BilingualText;
  actors: BilingualText;
  keyActions: BilingualText;
  metrics: BilingualText;
  relatedTermIds: string[];
}

export interface EvaluationDimension {
  id: string;
  name: BilingualText;
  weight: number;
  coreQuestion: BilingualText;
  indicators: BilingualText;
  source: BilingualText;
  status: BilingualText;
}

export interface ReferenceItem {
  index: number;
  citation: string;
}

export const SITE_META = {
  brand: {
    zh: '琉韵齐风',
    en: 'Glaze & Qi Heritage',
  },
  fullTitle: {
    zh: '琉韵齐风 · 博山琉璃与齐地农业双语云端展厅',
    en: 'Glaze & Qi Heritage · Bilingual Digital Exhibition of Boshan Colored Glaze & Smart Agriculture',
  },
  subtitle: {
    zh: '非遗文化在地传播的合作模式考察——以淄博博山琉璃与桓台农业合作社为例',
    en: 'A Field Study on Localized Intangible Cultural Heritage Communication: Boshan Colored Glaze, Huantai Agricultural Cooperative, Cloud Livestreaming & Bilingual Translation',
  },
  fieldworkDates: {
    zh: '2026年8月7日 — 8月11日（及 7–8月、11月云端助农直播跟踪）',
    en: 'August 7–11, 2026 Fieldwork (with July–August & November Livestream Tracking)',
  },
  attributionFull: {
    school: {
      zh: '青岛农业大学 · 巴瑟斯未来农业科技学院',
      en: 'Qingdao Agricultural University · Bath College of Future Agricultural Science and Technology',
    },
    team: {
      zh: '“琉韵齐风·青春传承齐鲁文脉”青年实践团',
      en: '"Liuyun Qifeng" Youth Qi Culture Heritage Practice Team',
    },
    program: {
      zh: '入选“青春传承齐鲁文脉”山东省 2026 年“三下乡”专项活动',
      en: 'Selected for 2026 Shandong Provincial "Youth Inheriting Qilu Heritage" Special Practice Program',
    },
    members: ['李昊龙', '翟心瑜', '罗梦瑶', '郑嘉晖', '童宇然', '曹家瑞'],
    advisors: ['刘焕奇', '许大伟'],
    mediaReach: {
      zh: '获山东教育卫视“校园新播报”、多彩大学生、三下乡网、社会实践网、大学生之声等平台报道，累计投稿 6 篇，收到表扬信 4 张。',
      en: 'Covered by Shandong Education TV "Campus Newscast" and youth practice portals (6 published articles, 4 commendation letters).',
    },
  },
  attributionAnonymous: {
    notice: {
      zh: '评审匿名模式已开启：已自动隐去学校名称、团队成员、指导教师及含校旗标识的实拍画面，仅保留脱敏研究事实与实证数据。',
      en: 'Anonymous Review Mode Active: University name, team roster, advisors, and photos containing institutional flags are automatically masked.',
    },
    teamLabel: {
      zh: '高校青年非遗与乡村调研实践团队（评审匿名版）',
      en: 'University Youth ICH & Rural Fieldwork Team (Anonymous Review Edition)',
    },
  },
};

export const HERO_METRICS: HeroMetric[] = [
  {
    id: 'glossary-count',
    value: '78',
    unit: { zh: '条', en: 'Terms' },
    label: { zh: '中英双语文化术语库', en: 'Bilingual Cultural Glossary' },
    sublabel: {
      zh: '覆盖工艺、齐风、器型、窑炉、智慧农业与传播六大类',
      en: 'Craft, Qi heritage, vessels, kilns, smart agri & communication',
    },
    targetSection: 'glossary',
  },
  {
    id: 'livestream-count',
    value: '7',
    unit: { zh: '场', en: 'Streams' },
    label: { zh: '云端助农实证直播', en: 'Empirical Cloud Livestreams' },
    sublabel: {
      zh: '7–8 月 4 场宣传直播对照 + 11 月 3 场组合售卖实践',
      en: '4 Jul–Aug promotional baselines + 3 Nov bundle sales streams',
    },
    targetSection: 'agriculture',
  },
  {
    id: 'nov-conversion',
    value: '6.20万 / 74单',
    label: { zh: '11 月曝光与首次破零转化', en: 'Nov Exposure & First 74 Orders' },
    sublabel: {
      zh: '观看 1.07 万（9,240 人），琉璃与农产品组合打通交易链路',
      en: '10.7K views (9,240 viewers); glaze-produce bundles unlocked sales',
    },
    targetSection: 'agriculture',
  },
  {
    id: 'volunteer-hours',
    value: '8',
    unit: { zh: '小时', en: 'Hours' },
    label: { zh: '中陶琉馆深度志愿服务', en: 'Museum Volunteer Service' },
    sublabel: {
      zh: '中国陶瓷琉璃博物馆现场导览、展品守护与实证记录',
      en: 'On-site guiding, artifact observation & verified certificate',
    },
    targetSection: 'fieldwork',
  },
];

export const QI_CULTURE_SITES: CultureSite[] = [
  {
    id: 'zibo-library',
    date: '2026-08-08',
    name: { zh: '淄博市图书馆 · 《淄博年鉴》文献考据', en: 'Zibo Library · Zibo Yearbook Archives' },
    tag: { zh: '齐风典籍', en: 'Archival Research' },
    summary: {
      zh: '系统查阅《淄博年鉴》（现存 2009—2024 年）及齐文化、稷下学、管仲与聊斋文献，梳理淄博以齐文化节与稷下学论坛推动传统文化由学术走向大众普及的政策脉络。',
      en: 'Reviewed Zibo Yearbooks (2009–2024) alongside Jixia Academy, Guan Zhong, and Liaozhai archives, tracing how Qi Culture Festivals translate scholarship into public cultural literacy.',
    },
    highlight: {
      zh: '博山陶瓷古镇千年陶琉文脉 + 齐文化研学线路持续构建',
      en: 'Millennium-old Boshan ceramic & glaze lineage linked to public study routes',
    },
    relatedTermIds: ['qi-culture', 'boshan-liuli'],
  },
  {
    id: 'ceramic-glaze-museum',
    date: '2026-08-09',
    name: { zh: '中国陶瓷琉璃博物馆 · 8 小时志愿守护', en: 'China Ceramic & Colored Glaze Museum · 8-Hour Service' },
    tag: { zh: '活态场馆', en: 'Living Museum' },
    summary: {
      zh: '队员开展 8 小时志愿服务：引导展厅、讲解部分展品历史、协助回复线上咨询、登记“红领巾志愿者”信息并近距离观察保护形态各异的琉璃与陶瓷艺术品。',
      en: 'Team members completed 8 verified volunteer hours—guiding visitors, interpreting artifacts, assisting online inquiries, and closely observing diverse glaze and ceramic collections.',
    },
    highlight: {
      zh: '取得官方志愿服务证明（证据编号 B02）',
      en: 'Official 8-hour museum volunteer certificate verified (Evidence B02)',
    },
    relatedTermIds: ['boshan-liuli', 'huotai-chuancheng'],
  },
  {
    id: 'qi-culture-museum',
    date: '2026-08-09',
    name: { zh: '齐文化博物馆与周村古商城 · 器物与商风', en: 'Qi Culture Museum & Zhoucun Ancient Town' },
    tag: { zh: '历史根脉', en: 'Historical Roots' },
    summary: {
      zh: '探访齐文化博物馆三展厅，驻足镇馆之宝“牺尊”前梳理齐桓公与管仲历史渊源；走访管仲墓、聊斋城、蒲松龄故居与周村古商城，体会齐文化“开放包容、务实尚功”的精神底蕴。',
      en: 'Explored three halls of the Qi Culture Museum—pausing before its signature bronze Xizun vessel—and visited Zhoucun Ancient Town to trace Qi culture’s pragmatic, open-minded ethos.',
    },
    highlight: {
      zh: '镇馆之宝“牺尊” · 齐国故都两千余年文脉',
      en: 'Signature treasure "Xizun" & over 2,000 years of Qi capital heritage',
    },
    relatedTermIds: ['qi-culture', 'shengchanxing-baohu'],
  },
  {
    id: 'yanshen-ancient-town',
    date: '2026-08-10',
    name: { zh: '颜神古镇 · 拜访“石榴王”传承人宋苗', en: 'Yanshen Ancient Town · Visiting Master Song Miao' },
    tag: { zh: '窑火匠心', en: 'Kiln Craftsmanship' },
    summary: {
      zh: '深入博山颜神古镇古窑群，深度访谈“石榴王”第二代琉璃非遗传承人宋苗，走进工作室观察手工琉璃完整工序，并就“琉璃+农业”跨界构想展开面对面验证。',
      en: 'Entered Boshan’s historic kiln town to interview Song Miao, second-generation inheritor of the "Pomegranate King" glaze lineage, inspecting full workshop workflows and validating the "Glaze + Agriculture" concept.',
    },
    highlight: {
      zh: '确认手工与机制辨别依据，获传承人高度肯定“琉璃+农业”构想',
      en: 'Verified handmade-vs-machine criteria and secured master endorsement for "Glaze + Agriculture"',
    },
    relatedTermIds: ['yanshen-guzhen', 'shiliuwang', 'shougong-dujian'],
  },
];

export const SONGMIAO_INTERVIEW = {
  name: { zh: '宋苗', en: 'Song Miao' },
  title: {
    zh: '“石榴王”第二代博山琉璃非遗传承人',
    en: 'Second-Generation Inheritor of "Pomegranate King" Boshan Colored Glaze',
  },
  date: '2026-08-10',
  location: { zh: '淄博博山 · 颜神古镇工作室', en: 'Yanshen Ancient Town Studio, Boshan, Zibo' },
  image: './images/field-songmiao-interview.jpg',
  coreQuote: {
    zh: '“当代琉璃传承最重要的一点就是意志，没有顽强的意志，什么都无法完成，传承工艺需要坚强的意志来支撑，我们的工作和学习更是如此。”',
    en: '"The most vital element in inheriting colored glaze today is willpower. Without steadfast resolve, nothing can be accomplished—sustaining a craft demands strong will, just as work and study do."',
  },
  agriEndorsementQuote: {
    zh: '“这是可以的，而且非常有前景。农业是根本，这是一个很好的想法，这样既能提高农业的发展，也能促进琉璃的传承，一举两得。”',
    en: '"It is completely feasible and very promising. Agriculture is the foundation—combining the two can both elevate farm development and advance glaze heritage, achieving two goals at once."',
  },
  youthChallengeNote: {
    zh: '许多青年满怀热忱踏入琉璃手艺，却难以承受一次次烧制炸裂、心血破碎与漫长枯燥的窑炉守候，在反复挫败中流失。执着的匠人在窑火起落之间将破碎的遗憾沉淀为手感与经验。',
    en: 'Many young apprentices enter with enthusiasm yet leave after repeated kiln fractures, shattered pieces, and long solitary vigils. Seasoned artisans turn broken attempts into tactile mastery beside the furnace.',
  },
  innovationInsight: {
    zh: '访谈启发团队认识到：单纯临摹无法形成风格，必须在扎实技法之上回应现实需求；将废弃农具与琉璃艺术结合，可让农耕文化依托非遗焕发新生。',
    en: 'The dialogue highlighted that pure imitation cannot forge an authentic voice: craft must answer contemporary needs—even pairing retired farm tools with glaze art to revitalize agrarian memory.',
  },
  evidenceCode: 'B03',
};

export const HANDMADE_VS_MACHINE: CraftCompareDimension[] = [
  {
    id: 'morphology',
    dimension: { zh: '形态一致性', en: 'Morphological Uniqueness' },
    handmade: {
      zh: '手工琉璃每件形态各异：火中挑料、塑形全凭匠人手眼拿捏，绝无两件完全相同的弧度与神韵（宋苗访谈核心辨别依据）。',
      en: 'Every handmade glaze piece varies subtly in contour and posture—shaped freehand at molten heat with no two pieces identical (Master Song Miao’s key identification rule).',
    },
    machine: {
      zh: '机制模具压制出品，尺寸、轮廓与对称度高度一致，呈现工业化标准复制特征。',
      en: 'Machine-molded glass exhibits uniform dimensions, contours, and mechanical symmetry across every batch.',
    },
    curatorTip: {
      zh: '直播间用“对比叙事”并置展示手工件与机制件，是破解受众“看不懂”的第一步。',
      en: 'Placing handmade and machine-made pieces side by side on camera is the fastest way to solve the "cannot see the value" barrier.',
    },
  },
  {
    id: 'texture',
    dimension: { zh: '窑火气泡与釉色层次', en: 'Kiln Bubbles & Color Depth' },
    handmade: {
      zh: '高温熔炼与多层套色中自然留存细微流动纹理与呼吸感气泡，光线穿透时呈现温润过渡的琉璃光泽。',
      en: 'High-temperature melting and layered color casing leave organic flow lines and subtle micro-bubbles, yielding warm optical depth.',
    },
    machine: {
      zh: '工业脱泡均质透明，色泽偏平直单一，缺少高温手工挑料形成的自然色晕与厚度变化。',
      en: 'Industrially degassed and homogeneous, lacking the organic color diffusion and hand-gathered thickness gradients.',
    },
    curatorTip: {
      zh: '微气泡不是瑕疵，而是高温炉火与手工呼吸的自然印记。',
      en: 'Subtle micro-bubbles are not defects—they are natural signatures of live kiln fire and handwork.',
    },
  },
  {
    id: 'risk',
    dimension: { zh: '守窑耗时与成品风险', en: 'Kiln Vigil & Yield Risk' },
    handmade: {
      zh: '历经高温熔炼、火中塑形与漫长梯度退火，火候稍有偏差即可能炸裂前功尽弃，成品凝结高失败率背后的时间与意志。',
      en: 'Requires continuous furnace tending and slow gradient annealing; slight thermal errors cause cracking, embedding high risk and resolve into each survivor.',
    },
    machine: {
      zh: '流水线自动控温成型，节拍快、良率稳定、单件人工时间极低。',
      en: 'Automated conveyor molding ensures rapid throughput, predictable yield, and minimal labor per unit.',
    },
    curatorTip: {
      zh: '在直播中把“时间与失败”拍出来，观众才能真正理解“手工”二字的重量。',
      en: 'Showing time and failure rate on screen helps viewers understand what "handmade" truly entails.',
    },
  },
  {
    id: 'value',
    dimension: { zh: '文化承载与赠礼心意', en: 'Cultural Meaning & Gifting' },
    handmade: {
      zh: '承载博山千年陶琉脉络与匠人个体温度，与桓台特色果蔬组合后成为“可带回家的齐风地方文化记忆”。',
      en: 'Carries Boshan’s millennium glaze lineage and personal artisan warmth—turning local fruit boxes into tangible Qi cultural keepsakes.',
    },
    machine: {
      zh: '偏向实用装饰或低价促销赠品，难以建立地域文化联想与长期情感记忆。',
      en: 'Functions primarily as utilitarian decor or generic promotional giveaways with weak cultural resonance.',
    },
    curatorTip: {
      zh: '一句可复述的“关系叙事”：“一颗葡萄带一件博山手工琉璃，把博山的手艺带回家”。',
      en: 'A memorable relational line: "One bunch of Huantai grapes, one handmade Boshan glaze—bring living craft home."',
    },
  },
];

export const CRAFT_STEPS: CraftProcessStep[] = [
  {
    stepNumber: 1,
    id: 'batching',
    title: { zh: '选料配料', en: 'Raw Material Selection & Batching' },
    temperature: { zh: '常温精准配比', en: 'Ambient Precision Batching' },
    durationHint: { zh: '料性决定成色基础', en: 'Formula dictates color chemistry' },
    summary: {
      zh: '依据器物所需的透光度、发色与延展性，精选石英砂、助熔剂及金属氧化物着色料，反复研磨过筛并掌握不同颜色料棒的“料性”膨胀系数匹配。',
      en: 'Artisans blend silica, fluxes, and metallic-oxide colorants, matching thermal expansion properties ("liaoxing") across base and colored rods so layers bond without stress.',
    },
    difficulty: {
      zh: '不同色料的热膨胀系数差异若未校准，后续套色与退火极易产生内部暗裂。',
      en: 'Even tiny expansion mismatches between colored glass rods create hidden internal stress that fractures the piece later.',
    },
    failureRisk: {
      zh: '杂质混入或配比失衡会导致料浆浑浊、发色偏灰或在冷却期直接炸裂。',
      en: 'Impurities or imbalanced ratios cause cloudy melt, dull color, or spontaneous cracking during cooling.',
    },
    relatedTermIds: ['liaoxing', 'boshan-liuli', 'jiyouhuang'],
  },
  {
    stepNumber: 2,
    id: 'melting',
    title: { zh: '高温熔炼', en: 'High-Temperature Kiln Melting' },
    temperature: { zh: '约 1100°C – 1400°C', en: 'Approx. 1100°C – 1400°C' },
    durationHint: { zh: '数小时至通宵焖炉', en: 'Hours to overnight kiln soak' },
    summary: {
      zh: '将配制好的琉璃原料投入圆窑或坩埚窑内高温熔融，经历熔化、澄清、均化阶段，使固态料块化作如蜜糖般流动性适中的炽热料液。',
      en: 'Batched materials are fired in traditional round kilns or crucible furnaces until solid compounds melt, clarify, and homogenize into glowing, honey-viscous molten glaze.',
    },
    difficulty: {
      zh: '须凭经验把控坩埚炉温与气氛，确保料液黏度恰到好处、既不稀流也不僵滞。',
      en: 'Masters judge furnace atmosphere and melt viscosity by eye so the molten glass gathers cleanly without dripping too thin or stiffening.',
    },
    failureRisk: {
      zh: '窑温波动或澄清不足会残留大量粗大气泡与结石，整炉料液报废。',
      en: 'Temperature swings or incomplete fining leave coarse bubbles and unmelted stones, ruining an entire crucible batch.',
    },
    relatedTermIds: ['yuanyao', 'ganguoyao', 'huohou'],
  },
  {
    stepNumber: 3,
    id: 'shaping',
    title: { zh: '挑料塑形与灯工装饰', en: 'Gathering, Freehand Shaping & Lampworking' },
    temperature: { zh: '约 800°C – 1050°C', en: 'Approx. 800°C – 1050°C' },
    durationHint: { zh: '火中争分夺秒成型', en: 'Seconds-critical hot sculpting' },
    summary: {
      zh: '工匠以铁杆挑取炽热料液，或在火焰喷灯前旋转烧软色料棒，综合运用套色、拉丝、点翠、镊拉塑形等技法，雕琢出石榴、葡萄、柿子等灵动造型。',
      en: 'Gathering molten glaze on a punty rod—or working rods in a torch flame—artisans combine color casing, filament drawing, and fine pincer work to sculpt lifelike pomegranates, grapes, and persimmons.',
    },
    difficulty: {
      zh: '琉璃离开火焰数秒便迅速变硬，必须在软化窗口内一次完成旋转、拉伸与层次堆叠。',
      en: 'Molten glaze stiffens within seconds outside the flame, demanding continuous rotation and decisive shaping in a narrow working window.',
    },
    failureRisk: {
      zh: '手腕停顿或局部受冷不均会导致造型塌陷、接口粘接不牢或表面冷纹。',
      en: 'A hesitant wrist or uneven cooling causes slumping, weak seams, or chill marks on the surface.',
    },
    relatedTermIds: ['denggong', 'taose', 'lasi', 'diancui'],
  },
  {
    stepNumber: 4,
    id: 'vigil',
    title: { zh: '窑炉守候与火候把控', en: 'Kiln Vigil & Fire Mastery' },
    temperature: { zh: '动态控火回温', en: 'Dynamic Reheating Control' },
    durationHint: { zh: '熬过漫长守候的意志考验', en: 'Endurance test beside the fire' },
    summary: {
      zh: '大型摆件与复杂套色件需反复进炉回温、持续守候火候变化。如宋苗老师所言，正是这漫长而枯燥的守窑日夜，最考验手艺人的定力与顽强意志。',
      en: 'Complex cased vessels and sculptural pieces require repeated reheating and patient fire monitoring—the solitary vigil Master Song Miao identifies as the truest test of an artisan’s willpower.',
    },
    difficulty: {
      zh: '全靠匠人以火色、亮度与手感判断器物内部温度，差之毫厘便前功尽弃。',
      en: 'Artisans read thermal readiness through glow color and weight rather than digital automation; misjudging by moments ruins hours of labor.',
    },
    failureRisk: {
      zh: '回温过急导致厚薄交界处骤然崩裂，过火则精细纹饰熔塌失形。',
      en: 'Rushed reheating shocks thick-thin junctions into cracking, while overheating blurs crisp sculptural details.',
    },
    relatedTermIds: ['huohou', 'shiliuwang', 'tuola-zhuzao'],
  },
  {
    stepNumber: 5,
    id: 'annealing',
    title: { zh: '梯度退火', en: 'Gradient Annealing' },
    temperature: { zh: '约 520°C 缓降至室温', en: 'Slow ramp from ~520°C to ambient' },
    durationHint: { zh: '数小时至数日缓慢降温', en: 'Hours to days of gradual cooling' },
    summary: {
      zh: '成型后的琉璃绝不能直接置于空气中冷却，必须迅速送入退火炉保温并按严格降温曲线缓慢退火，消除器物内外温差产生的巨大热应力。',
      en: 'Freshly formed pieces cannot cool in open air; they move immediately into an annealing kiln to soak and cool gradually along a controlled curve, releasing lethal internal thermal stress.',
    },
    difficulty: {
      zh: '器壁越厚、色层越多，退火曲线越复杂，需要精准平衡保温时长与降温斜率。',
      en: 'Thicker walls and multi-layered colors require longer soak periods and gentler cooling ramps.',
    },
    failureRisk: {
      zh: '退火不足的琉璃即便出炉完好，也可能在数小时后甚至运输途中无预警爆裂。',
      en: 'Under-annealed pieces may look intact at first yet shatter unexpectedly hours later or during shipping.',
    },
    relatedTermIds: ['tuihuo', 'liaoxing'],
  },
  {
    stepNumber: 6,
    id: 'finishing',
    title: { zh: '冷工打磨与品质检验', en: 'Cold Working, Polishing & Inspection' },
    temperature: { zh: '常温精修检验', en: 'Ambient Precision Finishing' },
    durationHint: { zh: '精抛底足、核验光韵', en: 'Polishing bases & verifying brilliance' },
    summary: {
      zh: '出炉冷却后，通过切割断口、金刚砂水磨、抛光去毛刺等冷加工工序修整底足与挂孔，并在光下逐件核验色泽、完整性与手工独特韵味。',
      en: 'Once cooled, pieces undergo cold working—trimming punty scars, wet grinding, polishing, and inspecting optical clarity and structural integrity before leaving the workshop.',
    },
    difficulty: {
      zh: '冷工打磨力度不均易崩边划伤，需细致保留手工琉璃温润的棱线与透光感。',
      en: 'Uneven grinding pressure can chip edges or dull brilliance; finishing must preserve crisp hand-formed contours.',
    },
    failureRisk: {
      zh: '前序隐藏应力在切割打磨振动中释放，仍可能在最后一道工序功亏一篑。',
      en: 'Latent stress from earlier stages can still trigger a crack under final grinding vibrations.',
    },
    relatedTermIds: ['shougong-dujian', 'neihua', 'shengchanxing-baohu'],
  },
];

export const CHUNYU_WORKSHOP_EXPERIENCE = {
  workshopName: { zh: '春雨琉璃工作室', en: 'Chunyu Colored Glaze Studio' },
  date: '2026-08-10',
  summary: {
    zh: '8 月 10 日下午，实践团走进春雨琉璃工作室，系统参观手工琉璃制作流程，并在匠人指导下亲手体验制作 5 款农业主题琉璃小挂件；同时采购琉璃类农产品摆件，为次日桓台助农直播做好组合展示准备（报告严格区分亲手体验件与采购展示件）。',
    en: 'On the afternoon of August 10, the team visited Chunyu Studio, observed full handmade workflows, crafted five agriculture-themed glaze pendants firsthand, and purchased glaze produce ornaments for the next day’s Huantai livestream (strictly distinguishing workshop-made pieces from purchased display items).',
  },
  evidenceCode: 'B04',
  pendants: [
    {
      id: 'persimmon',
      name: { zh: '柿子琉璃挂件', en: 'Glaze Persimmon Pendant' },
      symbolism: { zh: '事事如意 · 秋实丰登', en: 'Good Fortune & Autumn Harvest' },
      craftNote: {
        zh: '暖橘与朱红套色塑出饱满果瓣，配深绿琉璃柿蒂，火候控制考验圆润度。',
        en: 'Warm amber-pomegranate casing shaped into plump lobes with a dark green calyx.',
      },
      accentColor: '#B84A39',
    },
    {
      id: 'grape',
      name: { zh: '葡萄琉璃挂件', en: 'Glaze Grape Cluster Pendant' },
      symbolism: { zh: '多子丰收 · 呼应渔洋紫葡萄', en: 'Abundance · Echoing Yuyang Purple Grapes' },
      craftNote: {
        zh: '逐颗烧结紫晶珠粒再聚合成串，与桓台主打特色果品天然呼应。',
        en: 'Individually flame-formed violet beads fused into a cluster, directly echoing Huantai’s signature grapes.',
      },
      accentColor: '#5B3E70',
    },
    {
      id: 'gourd',
      name: { zh: '葫芦琉璃挂件', en: 'Glaze Gourd Pendant' },
      symbolism: { zh: '福禄绵长 · 乡土吉祥', en: 'Prosperity & Rural Auspiciousness' },
      craftNote: {
        zh: '火中旋转收腰形成双球黄金比例，拉丝点缀藤蔓细节。',
        en: 'Rotated in the flame to pinch a balanced twin-bulb waist, accented with drawn-glass vines.',
      },
      accentColor: '#C58E43',
    },
    {
      id: 'cucumber',
      name: { zh: '黄瓜琉璃挂件', en: 'Glaze Cucumber Pendant' },
      symbolism: { zh: '田园鲜翠 · 农学本色', en: 'Fresh Field Greenery & Agrarian Roots' },
      craftNote: {
        zh: '翠绿透明料拉伸塑形，表面点缀细小果刺与淡黄小花，生动体现灯工细腻度。',
        en: 'Drawn translucent green glass dotted with delicate spines and a tiny yellow blossom.',
      },
      accentColor: '#3F6A4E',
    },
    {
      id: 'chili',
      name: { zh: '辣椒琉璃挂件', en: 'Glaze Chili Pepper Pendant' },
      symbolism: { zh: '红火兴旺 · 农家热忱', en: 'Vibrant Prosperity & Rural Vitality' },
      craftNote: {
        zh: '炽红料棒拉尖弯弧，光影通透如火苗，寓意乡村产业红红火火。',
        en: 'Crimson rod tapered into a lively curve, glowing like a kiln flame for rural vitality.',
      },
      accentColor: '#A8382B',
    },
  ] as GlazePendantExperience[],
};

export const HONGJI_COOP_PROFILE = {
  name: { zh: '桓台泓基农业专业合作社', en: 'Huantai Hongji Agricultural Professional Cooperative' },
  honor: {
    zh: '入选农业农村部信息中心《2025全国智慧农业典型案例汇编》',
    en: 'Featured in MARA Information Center’s "2025 National Smart Agriculture Typical Case Compilation"',
  },
  brands: ['泓基悦色', '渔洋悦色'],
  brandsEn: ['Hongji Yuese', 'Yuyang Yuese'],
  visitDate: '2026-08-11',
  directorQuote: {
    zh: '“中华上下五千年，永恒不变的主题永远是农业，种地才能有吃的，吃饱了才能有时间去考虑发展和未来。”',
    en: '"Across five thousand years of Chinese civilization, agriculture has remained the eternal foundation—farming secures our food, and only with full granaries can we pursue development and the future."',
  },
  communityImpact: {
    zh: '合作社吸纳周边村民就近务工，帮助农户实现多重收入；村内配套篮球场、舞台、免费接水处等便民设施，每逢周末或节假日联合举办文艺表演、龙虾节与渔洋紫葡萄节，以产业实干联农带农。',
    en: 'The cooperative employs neighboring villagers locally for diversified income, supports community spaces (basketball court, stage, free drinking water stations), and co-hosts weekend performances, Crayfish Festivals, and the signature Yuyang Purple Grape Festival.',
  },
  dachengVisitNote: {
    zh: '8 月 11 日下午，实践团同步参观山东大成生物化工有限公司，围绕智能机械与人工协作、技术革新驱动农业企业转型升级展开交流。',
    en: 'On the afternoon of August 11, the team also visited Shandong Dacheng Biochemical Co., Ltd., examining human-machine collaboration and technology-driven modernization in agribusiness.',
  },
  smartSystems: [
    {
      id: 'soil-moisture',
      name: { zh: '土壤墒情传感器', en: 'Soil Moisture & EC Sensors' },
      category: { zh: '实时感知', en: 'Sensing' },
      role: {
        zh: '连续监测大棚不同片区土壤含水率与墒情波动，为精准灌溉提供一手数据。',
        en: 'Continuously monitors greenhouse soil moisture across plots to guide precision irrigation.',
      },
      relatedTermId: 'turang-shangqing',
    },
    {
      id: 'env-sensors',
      name: { zh: '温湿度与光照传感器', en: 'Temp, Humidity & Light Sensors' },
      category: { zh: '环境监测', en: 'Microclimate' },
      role: {
        zh: '全天候采集棚内温度、空气湿度与光照强度，护航葡萄与圣女果糖分积累。',
        en: 'Tracks greenhouse temperature, humidity, and solar radiation around the clock to optimize fruit sweetness.',
      },
      relatedTermId: 'zhihui-nongye',
    },
    {
      id: 'fertigation',
      name: { zh: '水肥一体化系统', en: 'Integrated Water-Fertilizer System' },
      category: { zh: '精准供给', en: 'Fertigation' },
      role: {
        zh: '按作物生育期将水溶肥与灌溉精准直达根际，节水省肥并稳步提升果品品质。',
        en: 'Delivers water and soluble nutrients directly to crop roots by growth stage, reducing waste while elevating fruit quality.',
      },
      relatedTermId: 'shuifei-yitihua',
    },
    {
      id: 'remote-control',
      name: { zh: '智能通风与远程卷帘', en: 'Smart Ventilation & Remote Rollers' },
      category: { zh: '云端管控', en: 'Cloud Control' },
      role: {
        zh: '依托云端农业平台，通过手机或电脑一键远程调节通风口与保温卷帘。',
        en: 'Cloud-connected mobile and desktop controls operate greenhouse vents and thermal shutters remotely.',
      },
      relatedTermId: 'zhihui-nongye',
    },
  ] as SmartAgriSensor[],
  painPoints: [
    {
      id: 'deep-processing',
      title: { zh: '痛点一：深加工链条短，附加值偏低', en: 'Challenge 1: Limited Deep Processing & Added Value' },
      challenge: {
        zh: '合作社果蔬目前以鲜果销售为主，深加工能力薄弱；后续计划种植的树莓亟需果酱等加工转化路径以突破鲜果保鲜瓶颈。',
        en: 'Sales rely largely on fresh fruit with thin margins; upcoming raspberry plantings urgently need jam and value-added processing to overcome short shelf life.',
      },
      solution: {
        zh: '食品科学专业定向研发果酱等深加工工艺，并结合“琉璃文创+精品果蔬礼盒”提升单盒文化附加值。',
        en: 'Food science teams can develop raspberry jam processing while "Glaze + Produce" gift sets raise per-box cultural value.',
      },
      discipline: { zh: '食品科学 + 非遗文创赋能', en: 'Food Science + ICH Co-Creation' },
      relatedTermIds: ['hezuoshe', 'guanxi-xushi'],
    },
    {
      id: 'agri-waste',
      title: { zh: '痛点二：农业废弃物处理设备成本高', en: 'Challenge 2: High Cost of Agricultural Waste Treatment' },
      challenge: {
        zh: '农作物秸秆、果蔬残渣等废弃物资源化利用难，市面专业处理设备价格昂贵，基层合作社独立投入压力大。',
        en: 'Handling crop stalks and fruit-vegetable residues is difficult because commercial processing machinery is prohibitively expensive for local cooperatives.',
      },
      solution: {
        zh: '资源与环境专业引入“测土配方施肥”（定期采样测有机质、pH 与氮磷钾），定制生育期配方降本防酸化，并探索秸秆残渣循环利用。',
        en: 'Soil & environmental teams apply soil-testing formulated fertilization (tracking organic matter, pH, N-P-K) to cut fertilizer waste and explore circular residue utilization.',
      },
      discipline: { zh: '资源与环境 · 测土配方施肥', en: 'Soil Science · Formulated Fertilization' },
      relatedTermIds: ['cetu-peifang', 'turang-shangqing'],
    },
    {
      id: 'export-language',
      title: { zh: '痛点三：树莓外贸面临语言与专业术语壁垒', en: 'Challenge 3: Language & Technical Barriers in Raspberry Exports' },
      challenge: {
        zh: '合作社探索树莓外贸时面临语言不通、产品标准/包装规范/检验要求等专业概念对农户晦涩难懂的现实梗阻。',
        en: 'Exploring raspberry exports exposes language gaps and complex technical standards—packaging specs and inspection compliance are hard to translate accurately.',
      },
      solution: {
        zh: '发挥中外合作办学与外语研究生优势，组建双语助农与外贸转译团队，以“术语+解释+示例”三件套构建双语产品与标准卡片。',
        en: 'Leverage Sino-foreign university and foreign-language graduate talent to build bilingual trade glossaries, product cards, and compliance narratives.',
      },
      discipline: { zh: '中外合作办学 · 跨文化转译', en: 'Bilingual & Cross-Cultural Translation' },
      relatedTermIds: ['shumei-waimao', 'kuawenhua-zhuanyi'],
    },
  ] as CoopPainPoint[],
};

export const LOCAL_PRODUCE_ITEMS: LocalProduceItem[] = [
  {
    id: 'yuyang-purple-grape',
    name: { zh: '渔洋紫葡萄', en: 'Yuyang Purple Grape' },
    category: 'fruit',
    categoryLabel: { zh: '特色鲜果', en: 'Signature Fruit' },
    certification: { zh: '绿色食品认证 · 自主商标“渔洋悦色”', en: 'Green Food Certified · "Yuyang Yuese" Brand' },
    features: {
      zh: '桓台泓基合作社明星品种，依托物联网精准控温与水肥一体化栽培，果粒饱满、紫润清甜，是当地“渔洋紫葡萄节”的核心文旅名片。',
      en: 'Flagship variety of Hongji Cooperative grown with IoT microclimate and fertigation; deep purple, crisp-sweet berries anchoring the local Yuyang Purple Grape Festival.',
    },
    glazePairing: {
      zh: '推荐搭配：博山紫晶葡萄手工琉璃挂件 / 琉璃摆件',
      en: 'Paired Craft: Handmade Boshan Amethyst Glaze Grape Pendant',
    },
    storyNote: {
      zh: '调研团田间品鉴并用于 8 月助农直播核心推介：“一颗葡萄带一件博山手工琉璃”。',
      en: 'Tasted in-field by the research team and spotlighted in the August livestreams.',
    },
    relatedTermIds: ['yuyang-ziputao', 'lvse-shipin', 'shuifei-yitihua'],
  },
  {
    id: 'hongxi-cherry-tomato',
    name: { zh: '红西圣女果', en: 'Hongxi Cherry Tomato' },
    category: 'vegetable',
    categoryLabel: { zh: '精品果蔬', en: 'Specialty Produce' },
    certification: { zh: '绿色食品认证 · 智慧大棚标准化种植', en: 'Green Food Certified · Smart Greenhouse' },
    features: {
      zh: '皮薄多汁、酸甜平衡的精品小西红柿，大棚温湿度与光照传感器全程护航，在“小西红柿+琉璃”跨界组合售卖中收获海外买家惊喜好评。',
      en: 'Thin-skinned, sweet-tart cherry tomatoes cultivated under sensor-guided light and humidity; paired with handmade glaze in the bundle praised by a US student buyer.',
    },
    glazePairing: {
      zh: '推荐搭配：柿子/辣椒农趣琉璃小件（已验证“小西红柿+琉璃”组合）',
      en: 'Paired Craft: Persimmon/Chili Glaze Charm (Validated "Tomato + Glaze" Bundle)',
    },
    storyNote: {
      zh: '跨文化实证案例：一位美国学生购买“小西红柿+琉璃”组合后表示收到琉璃非常惊喜。',
      en: 'Cross-cultural highlight: A US student buyer expressed delight at discovering Chinese culture via this bundle.',
    },
    relatedTermIds: ['hongxi-shengnvguo', 'lvse-shipin', 'guanxi-xushi'],
  },
  {
    id: 'yuyang-yellow-pear',
    name: { zh: '渔洋黄梨', en: 'Yuyang Yellow Pear' },
    category: 'fruit',
    categoryLabel: { zh: '特色鲜果', en: 'Signature Fruit' },
    certification: { zh: '自主品牌“泓基悦色/渔洋悦色”培育品种', en: 'Proprietary "Hongji / Yuyang Yuese" Variety' },
    features: {
      zh: '依托齐地沃土与标准化果园管理培育的地方特色黄梨，果色金黄温润、清脆爽口，兼具鲜食与节庆伴手礼潜力。',
      en: 'Locally bred golden-skinned pear grown under standardized orchard care; crisp, refreshing, and well suited for seasonal cultural gift boxes.',
    },
    glazePairing: {
      zh: '推荐搭配：琥珀鸡油黄葫芦琉璃挂件',
      en: 'Paired Craft: Chicken-Fat Yellow Glaze Gourd Pendant',
    },
    storyNote: {
      zh: '金黄果皮与博山传统鸡油黄琉璃色韵天然呼应，视觉记忆点突出。',
      en: 'Golden skin echoes Boshan’s historic chicken-fat yellow glaze for strong visual cohesion.',
    },
    relatedTermIds: ['jiyouhuang', 'hezuoshe'],
  },
  {
    id: 'shine-muscat',
    name: { zh: '阳光玫瑰葡萄', en: 'Shine Muscat Grape' },
    category: 'fruit',
    categoryLabel: { zh: '特色鲜果', en: 'Signature Fruit' },
    certification: { zh: '绿色食品标准 · 智慧园区精品线', en: 'Green Food Standard · Premium Line' },
    features: {
      zh: '翠绿晶莹、带有淡雅玫瑰清香的高端鲜食葡萄，借助传感器精准调控光照与水肥，适合打造高端“非遗+果蔬”礼盒。',
      en: 'Emerald-green table grapes with delicate floral aroma, precision-grown for premium ICH-produce gift editions.',
    },
    glazePairing: {
      zh: '推荐搭配：翠绿灯工葡萄或黄瓜琉璃挂件',
      en: 'Paired Craft: Translucent Green Lampworked Vine Ornament',
    },
    storyNote: {
      zh: '与高端礼盒场景高度契合，提升鲜果议价与礼品辨识度。',
      en: 'Well suited for high-value gifting scenarios that elevate farm margins.',
    },
    relatedTermIds: ['zhihui-nongye', 'lvse-shipin'],
  },
  {
    id: 'cherry',
    name: { zh: '特色樱桃', en: 'Huantai Sweet Cherry' },
    category: 'fruit',
    categoryLabel: { zh: '特色鲜果', en: 'Signature Fruit' },
    certification: { zh: '标准化示范园区时令鲜果', en: 'Standardized Seasonal Orchard Fruit' },
    features: {
      zh: '色泽红润饱满的时令特色鲜果，适合结合春季采摘研学与节气主题云端栏目进行线下体验回流。',
      en: 'Glossy crimson seasonal cherries ideal for spring picking tours and solar-term themed livestreams that drive offline visits.',
    },
    glazePairing: {
      zh: '推荐搭配：石榴红手工琉璃小挂件',
      en: 'Paired Craft: Pomegranate-Red Handmade Glaze Charm',
    },
    storyNote: {
      zh: '串联“云端种草—线下采摘—工坊体验”的春季回流入口。',
      en: 'Acts as a spring gateway linking livestream discovery to orchard picking and studio visits.',
    },
    relatedTermIds: ['xianxia-huiliu', 'shiliuwang'],
  },
  {
    id: 'tomato',
    name: { zh: '生态番茄', en: 'Ecological Greenhouse Tomato' },
    category: 'vegetable',
    categoryLabel: { zh: '精品果蔬', en: 'Specialty Produce' },
    certification: { zh: '物联网温室绿色栽培', en: 'IoT Greenhouse Green Cultivation' },
    features: {
      zh: '采用智能通风、远程卷帘与土壤墒情监测培育的生态番茄，风味浓郁稳定，构成合作社日常惠民供应基盘。',
      en: 'Flavorful greenhouse tomatoes supported by smart ventilation, remote thermal rollers, and soil moisture tracking.',
    },
    glazePairing: {
      zh: '推荐搭配：蔬果农趣系列琉璃冰箱贴/小挂件',
      en: 'Paired Craft: Garden-Theme Glaze Charm / Ornament',
    },
    storyNote: {
      zh: '高频日常果蔬叠加轻量化非遗文创，让琉璃真正走进普通家庭日常消费场景。',
      en: 'Everyday produce paired with accessible glaze charms brings ICH into daily household life.',
    },
    relatedTermIds: ['turang-shangqing', 'shengchanxing-baohu'],
  },
  {
    id: 'qiuyue-pear',
    name: { zh: '秋月梨', en: 'Qiuyue Autumn Pear' },
    category: 'fruit',
    categoryLabel: { zh: '特色鲜果', en: 'Signature Fruit' },
    certification: { zh: '绿色食品认证 · 合作社主打梨品', en: 'Green Food Certified · Autumn Flagship' },
    features: {
      zh: '果形端正圆润、汁水充沛清甜的秋令精品梨，是中秋与国庆等节庆节点开展“非遗+农产品”组合礼盒的理想载体。',
      en: 'Round, ultra-juicy autumn pears tailored for Mid-Autumn and National Day cultural gift bundles.',
    },
    glazePairing: {
      zh: '推荐搭配：暖金琉璃石榴/葫芦摆件',
      en: 'Paired Craft: Warm-Amber Glaze Pomegranate or Gourd Ornament',
    },
    storyNote: {
      zh: '呼应报告提出的“节庆节点栏目化开播”渠道策略。',
      en: 'Aligns with the report’s festival-anchored recurring livestream schedule.',
    },
    relatedTermIds: ['yunduan-zhibo', 'lvse-shipin'],
  },
  {
    id: 'raspberry-planned',
    name: { zh: '树莓（规划深加工）', en: 'Raspberry (Planned Processing)' },
    category: 'planned',
    categoryLabel: { zh: '规划深加工', en: 'Planned Value-Added' },
    certification: { zh: '合作社后续种植与外贸重点规划', en: 'Planned Planting & Export Pipeline' },
    features: {
      zh: '合作社后续重点规划种植品种，针对鲜果保鲜期短与外贸语言壁垒两大痛点，规划联动高校推进树莓果酱深加工与双语外贸标准转译。',
      en: 'Planned future crop targeting jam deep-processing and university-assisted bilingual export documentation to overcome shelf-life and language bottlenecks.',
    },
    glazePairing: {
      zh: '规划方向：树莓果酱伴手礼 + 中英双语非遗故事卡 + 琉璃挂饰',
      en: 'Planned Concept: Raspberry Jam Gift + Bilingual ICH Story Card + Glaze Charm',
    },
    storyNote: {
      zh: '严格标注为“规划方向”，体现调研报告直面痛点、不夸大未落地成果的求实态度。',
      en: 'Explicitly marked as planned—reflecting the study’s commitment to factual reporting.',
    },
    relatedTermIds: ['shumei-waimao', 'kuawenhua-zhuanyi'],
  },
];

export const LIVESTREAM_SESSIONS: LivestreamSession[] = [
  {
    id: 'stream-0728',
    dateLabel: { zh: '2026年7月28日', en: 'Jul 28, 2026' },
    phase: 'promo-baseline',
    phaseLabel: { zh: '宣传直播（未加琉璃对照）', en: 'Promo Baseline (No Glaze)' },
    exposureNum: 17000,
    exposureText: { zh: '1.7万', en: '17.0K' },
    viewsNum: 2980,
    viewsText: { zh: '2,980 进房', en: '2,980 entries' },
    avgStaySeconds: 60,
    avgStayText: { zh: '1.0 分钟', en: '1.0 min' },
    commentsText: '103',
    likesNum: 208,
    likesText: '208',
    sharesText: '2',
    newFollowers: 18,
    orders: 0,
    note: {
      zh: '前期纯农产品宣传场次，未挂商品链接，作前期基线观察。',
      en: 'Early produce-only promotional broadcast without product links; baseline observation.',
    },
  },
  {
    id: 'stream-0802',
    dateLabel: { zh: '2026年8月2日', en: 'Aug 2, 2026' },
    phase: 'promo-baseline',
    phaseLabel: { zh: '宣传直播（未加琉璃对照）', en: 'Promo Baseline (No Glaze)' },
    exposureNum: 28000,
    exposureText: { zh: '2.8万', en: '28.0K' },
    viewsNum: 5929,
    viewsText: { zh: '5,929 进房', en: '5,929 entries' },
    avgStaySeconds: 48,
    avgStayText: { zh: '0.8 分钟', en: '0.8 min' },
    commentsText: '136',
    likesNum: 338,
    likesText: '338',
    sharesText: '3',
    newFollowers: 24,
    orders: 0,
    note: {
      zh: '前期宣传场次，曝光提升但点赞、分享与停留时长仍偏低。',
      en: 'Higher reach than Jul 28, yet likes, shares, and stay duration remained modest.',
    },
  },
  {
    id: 'stream-0811',
    dateLabel: { zh: '2026年8月11日', en: 'Aug 11, 2026' },
    phase: 'promo-glaze',
    phaseLabel: { zh: '宣传直播（加入琉璃+双语）', en: 'Promo + Glaze & Bilingual' },
    exposureNum: 31000,
    exposureText: { zh: '3.1万', en: '31.0K' },
    viewsNum: 5825,
    viewsText: { zh: '5,825 进房', en: '5,825 entries' },
    avgStaySeconds: 102,
    avgStayText: { zh: '1.7 分钟', en: '1.7 min' },
    commentsText: '250',
    likesNum: 8549,
    likesText: '8,549',
    sharesText: '14',
    newFollowers: 31,
    orders: 0,
    note: {
      zh: '调研当日在合作社开展助农直播，加入琉璃农产品摆件展示并尝试英语介绍，点赞与停留显著抬升（未挂商品）。',
      en: 'Fieldwork-day livestream adding handmade glaze ornaments and English intro; likes surged to 8,549 and stay rose to 1.7 min (no shopping cart attached).',
    },
  },
  {
    id: 'stream-0821',
    dateLabel: { zh: '2026年8月21日', en: 'Aug 21, 2026' },
    phase: 'promo-glaze',
    phaseLabel: { zh: '宣传直播（渔文化节组合展示）', en: 'Promo + Festival Glaze Showcase' },
    exposureNum: 43000,
    exposureText: { zh: '4.3万', en: '43.0K' },
    viewsNum: 8543,
    viewsText: { zh: '8,543 进房', en: '8,543 entries' },
    avgStaySeconds: 144,
    avgStayText: { zh: '2.4 分钟', en: '2.4 min' },
    commentsText: '367',
    likesNum: 6960,
    likesText: '6,960',
    sharesText: '124',
    newFollowers: 58,
    orders: 0,
    note: {
      zh: '恰逢渔文化节节点，结合琉璃与农产品展示，曝光、进房、分享与停留达宣传期高点（未挂商品）。',
      en: 'Coinciding with the local culture festival, glaze-produce storytelling achieved peak promotional reach, shares (124), and stay time (2.4 min).',
    },
  },
  {
    id: 'stream-nov-total',
    dateLabel: { zh: '2026年11月（3场合计）', en: 'Nov 2026 (3 Sales Streams)' },
    phase: 'sales-bundle',
    phaseLabel: { zh: '售卖直播（组合挂品转化）', en: 'Sales Streams (Bundled Cart)' },
    exposureNum: 62000,
    exposureText: { zh: '6.20万', en: '62.0K' },
    viewsNum: 10700,
    viewsText: { zh: '观看 1.07万 / 9,240人', en: '10.7K views / 9,240 viewers' },
    avgStaySeconds: 55.7,
    avgStayText: { zh: '55.7 秒', en: '55.7 sec' },
    commentsText: '评论率 3.39%',
    likesText: '点赞率 0.85%',
    sharesText: '分享率 0.23%',
    newFollowers: 39,
    orders: 74,
    note: {
      zh: '合作方账号开展 3 场售卖直播（最高在线 76 人），现场展示琉璃小件并以“果蔬+琉璃”组合挂品推介，首次实现 74 单交易破零。',
      en: 'Three partner-account sales streams (peak concurrent 76) showcasing glaze charms bundled with produce, achieving the first 74 completed orders.',
    },
  },
];

export const LIVESTREAM_SUMMARY = {
  totalSessions: 7,
  promoSessions: 4,
  salesSessions: 3,
  novExposure: { zh: '6.20万', en: '62.0K' },
  novViews: { zh: '1.07万（9,240人）', en: '10.7K views (9,240 viewers)' },
  novPeakOnline: 76,
  novAvgStay: { zh: '55.7 秒', en: '55.7 sec' },
  novRates: {
    commentRate: '3.39%',
    likeRate: '0.85%',
    shareRate: '0.23%',
  },
  novNewFollowers: 39,
  novOrders: 74,
  evidenceCode: 'B09',
  keyFindings: [
    {
      zh: '内容传播能提升参与：8 月加入琉璃小件与农产品组合后，曝光（1.7万/2.8万 → 3.1万/4.3万）、点赞（208/338 → 8,549/6,960）、分享（2/3 → 14/124）与人均停留（1.0/0.8 分钟 → 1.7/2.4 分钟）均呈上升态势。',
      en: 'Storytelling lifts engagement: After introducing glaze-produce content in August, exposure, likes (208/338 to 8,549/6,960), shares (2/3 to 14/124), and stay duration (0.8–1.0 min to 1.7–2.4 min) rose noticeably.',
    },
    {
      zh: '传播需商品承接方能转化：7–8 月宣传场未挂商品故订单为 0；11 月挂品并组合推介后首次形成 74 单成交，说明“内容传播—商品承接”链路开始打通。',
      en: 'Commerce requires fulfillment links: Jul–Aug streams had no shopping links (0 orders); attaching bundled produce-glaze listings in November generated 74 orders, opening the content-to-transaction path.',
    },
  ],
};

export const EVIDENCE_BOUNDARIES: BilingualText[] = [
  {
    zh: '【非因果对照声明】7–8 月前后两组直播分别来自“渔洋紫葡萄”与合作社账号，且开播时长与节点活动不同（8 月 21 日恰逢渔文化节），数据变化仅作“有对照的观察”，不作严格因果推断。',
    en: '[Non-Causal Observation] The Jul–Aug comparison spans different accounts, durations, and events (Aug 21 coincided with a local festival); figures represent comparative observation, not causal proof.',
  },
  {
    zh: '【指标层级区分】平台后台曝光、停留与互动率反映触达度与互动度，不能直接等同于深层文化认同；大规模同条件问卷测量列为下一阶段深化事项（B11）。',
    en: '[Metric Hierarchy] Platform reach and interaction reflect exposure and engagement rather than deep cultural identity; controlled survey measurement is scheduled for the next phase (B11).',
  },
  {
    zh: '【个案样本边界】美国学生购后评价（B07）与海外读者模式评阅（B08）均经本人授权引用、匿名处理，属于珍贵的跨文化质性个案证据，不外推为普遍统计结论。',
    en: '[Case-Study Scope] Both the US student’s post-purchase review (B07) and overseas peer feedback (B08) are authorized, anonymized qualitative cases and are not extrapolated as population-wide statistics.',
  },
];

export const CROSS_CULTURAL_FEEDBACK = {
  buyerFeedback: {
    evidenceCode: 'B07',
    respondent: { zh: '美国学生买家（匿名，已获引用授权）', en: 'US Student Buyer (Anonymized, Authorized Quote)' },
    product: { zh: '“小西红柿 + 博山琉璃”跨界组合', en: '"Cherry Tomatoes + Boshan Glaze" Bundle' },
    summary: {
      zh: '在收到“小西红柿 + 琉璃”组合后表示：拆箱看到手工琉璃小件非常惊喜，并由此主动了解到博山琉璃与中国传统文化，成为跨文化记忆度与认同度的真实个案印证。',
      en: 'Reported being genuinely delighted to find the handmade colored glaze piece inside the cherry tomato bundle, sparking curiosity and appreciation for Chinese intangible cultural heritage.',
    },
  },
  overseasReview: {
    evidenceCode: 'B08',
    authorRole: {
      zh: '外国语学院研究生成员撰写英文模式介绍',
      en: 'English Model Brief Authored by Foreign Languages Graduate Member',
    },
    reviewers: {
      zh: '美国留学生与海外联系人评阅反馈',
      en: 'Reviewed by US International Students & Overseas Contacts',
    },
    summary: {
      zh: '将“手工”“火候”“非遗+在地合作社+云端直播”按英语读者可理解的叙事与证据结构重新转译后，海外评阅者对该跨界模式表达明确认可，印证了模式具备跨文化传播叙事基础。',
      en: 'After reframing "handmade craft," "kiln fire," and the "ICH + Cooperative + Livestream" model in accessible English narrative structures, overseas reviewers affirmed its clarity and cross-cultural resonance.',
    },
  },
};

export const FIELDWORK_GALLERY: FieldworkPhoto[] = [
  {
    id: 'photo-library',
    image: './images/field-library.jpg',
    date: '2026-08-08',
    dayLabel: { zh: '第 2 日 · 文献考据', en: 'Day 2 · Archival Study' },
    location: { zh: '淄博市图书馆', en: 'Zibo Municipal Library' },
    title: { zh: '查阅《淄博年鉴》与齐文化典籍', en: 'Reviewing Zibo Yearbooks & Qi Archives' },
    caption: {
      zh: '青岛农业大学“琉韵齐风”实践团在淄博市图书馆系统查阅 2009—2024 年《淄博年鉴》及齐文化相关文献后的合影。',
      en: 'Team members after reviewing Zibo Yearbooks (2009–2024) and Qi cultural archives at Zibo Municipal Library.',
    },
    anonymousTitle: { zh: '市图书馆文献考据（评审脱敏视图）', en: 'Municipal Library Archival Study (Anonymized)' },
    anonymousCaption: {
      zh: '【评审匿名脱敏】原实拍图含高校实践团旗帜标识，已隐藏画面。当日团队系统查阅 2009—2024 年《淄博年鉴》及齐文化与稷下学文献。',
      en: '[Anonymous Review Mask] Original photo contains institutional banner; masked. Team reviewed Zibo Yearbooks (2009–2024) and Qi cultural archives.',
    },
    hasSchoolFlag: true,
    evidenceCode: 'B01',
  },
  {
    id: 'photo-museum-volunteer',
    image: './images/field-museum-volunteer.png',
    date: '2026-08-09',
    dayLabel: { zh: '第 3 日 · 场馆志愿', en: 'Day 3 · Museum Service' },
    location: { zh: '中国陶瓷琉璃博物馆', en: 'China Ceramic & Colored Glaze Museum' },
    title: { zh: '8 小时博物馆志愿服务与展品守护', en: '8-Hour Museum Volunteering & Artifact Observation' },
    caption: {
      zh: '实践团第一队在中国陶瓷琉璃博物馆开展 8 小时志愿服务，引导游客、讲解展品、登记红领巾志愿者并近距离观察琉璃器物。',
      en: 'First sub-team completing 8 verified volunteer hours—guiding visitors, assisting inquiries, and studying glaze exhibits.',
    },
    anonymousTitle: { zh: '中国陶瓷琉璃博物馆 8 小时志愿服务', en: '8-Hour Museum Volunteer Service' },
    anonymousCaption: {
      zh: '调研团队成员在中国陶瓷琉璃博物馆开展 8 小时志愿服务，协助展厅引导、展品讲解与线上咨询回复（证据 B02）。',
      en: 'Fieldwork members completing 8 verified volunteer hours in gallery guidance, exhibit interpretation, and visitor support (Evidence B02).',
    },
    hasSchoolFlag: false,
    evidenceCode: 'B02',
  },
  {
    id: 'photo-songmiao-interview',
    image: './images/field-songmiao-interview.jpg',
    date: '2026-08-10',
    dayLabel: { zh: '第 4 日 · 匠人访谈', en: 'Day 4 · Master Interview' },
    location: { zh: '博山颜神古镇', en: 'Yanshen Ancient Town, Boshan' },
    title: { zh: '聆听“石榴王”传承人宋苗讲解琉璃技艺', en: 'Interviewing "Pomegranate King" Master Song Miao' },
    caption: {
      zh: '团队成员在颜神古镇聆听“石榴王”第二代琉璃非遗传承人宋苗老师讲解烧制工序、守窑意志与手工机制辨别法。',
      en: 'Listening to second-generation master Song Miao explain kiln perseverance, firing steps, and handmade-vs-machine distinctions.',
    },
    anonymousTitle: { zh: '深度访谈琉璃非遗传承人宋苗', en: 'In-Depth Interview with Master Song Miao' },
    anonymousCaption: {
      zh: '团队成员在颜神古镇访谈“石榴王”第二代琉璃非遗传承人宋苗，记录手工辨别依据与“琉璃+农业”跨界反馈（证据 B03）。',
      en: 'Interviewing second-generation master Song Miao in Yanshen Ancient Town on handmade criteria and "Glaze + Agriculture" feasibility (Evidence B03).',
    },
    hasSchoolFlag: false,
    evidenceCode: 'B03',
  },
  {
    id: 'photo-yanshen-group',
    image: './images/field-yanshen-group.png',
    date: '2026-08-10',
    dayLabel: { zh: '第 4 日 · 校地交流', en: 'Day 4 · Studio Visit' },
    location: { zh: '颜神古镇古窑区', en: 'Yanshen Ancient Kiln Quarter' },
    title: { zh: '在颜神古镇与传承人宋苗合影留念', en: 'Group Visit with Master Song Miao at Yanshen' },
    caption: {
      zh: '学院院长、实践团队与“石榴王”第二代琉璃非遗传承人宋苗老师在颜神古镇交流后合影，当日下午赴春雨琉璃工作室完成制作体验。',
      en: 'Faculty leadership and team with Master Song Miao in Yanshen Ancient Town, followed by hands-on lampworking at Chunyu Studio.',
    },
    anonymousTitle: { zh: '颜神古镇访谈与春雨工作室体验（评审脱敏视图）', en: 'Yanshen Town & Chunyu Studio Visit (Anonymized)' },
    anonymousCaption: {
      zh: '【评审匿名脱敏】原实拍图含校旗及随队领导合影，已隐藏画面。当日完成传承人深度访谈及 5 款农业主题琉璃挂件制作体验（证据 B03/B04）。',
      en: '[Anonymous Review Mask] Original group photo contains institutional banner; masked. Completed master interview and 5 agri-glaze pendant experiences (B03/B04).',
    },
    hasSchoolFlag: true,
    evidenceCode: 'B04',
  },
  {
    id: 'photo-livestream',
    image: './images/field-livestream.jpg',
    date: '2026-08-11',
    dayLabel: { zh: '第 5 日 · 云端助农', en: 'Day 5 · Cloud Livestream' },
    location: { zh: '桓台泓基农业专业合作社', en: 'Huantai Hongji Cooperative' },
    title: { zh: '“琉璃+农产品”双语助农直播现场', en: 'Bilingual "Glaze + Produce" Livestream on Site' },
    caption: {
      zh: '青岛农业大学“琉韵齐风”实践团在泓基农业专业合作社开展助农直播，展示琉璃农产品摆件与合作社果蔬并尝试英语推介。',
      en: 'Conducting the on-site agricultural livestream at Hongji Cooperative, pairing glaze ornaments with local fruit and introducing them in English.',
    },
    anonymousTitle: { zh: '合作社田间云端助农直播（评审脱敏视图）', en: 'On-Site Cooperative Cloud Livestream (Anonymized)' },
    anonymousCaption: {
      zh: '【评审匿名脱敏】原直播实拍含团队旗帜信息，已隐藏画面。当日直播曝光 3.1 万、点赞 8,549、人均停留 1.7 分钟（证据 B05/B09）。',
      en: '[Anonymous Review Mask] Original livestream photo includes institutional flag; masked. Broadcast reached 31K exposure, 8,549 likes, and 1.7 min avg stay (B05/B09).',
    },
    hasSchoolFlag: true,
    evidenceCode: 'B05',
  },
  {
    id: 'photo-dacheng',
    image: './images/field-dacheng.png',
    date: '2026-08-11',
    dayLabel: { zh: '第 5 日 · 现代农企', en: 'Day 5 · Agribusiness Tour' },
    location: { zh: '山东大成生物化工有限公司', en: 'Shandong Dacheng Biochemical Co., Ltd.' },
    title: { zh: '考察现代农业企业技术革新与转型升级', en: 'Inspecting Modern Agribusiness Transformation' },
    caption: {
      zh: '学院院长、副院长与实践团队参观山东大成生物化工有限公司，探讨智能装备与人工经验协同驱动农业现代化。',
      en: 'Visiting Shandong Dacheng Biochemical to study how smart machinery and human expertise jointly drive agricultural modernization.',
    },
    anonymousTitle: { zh: '现代农业企业调研交流（评审脱敏视图）', en: 'Modern Agribusiness Study (Anonymized)' },
    anonymousCaption: {
      zh: '【评审匿名脱敏】原企业参访合影含校旗与师生信息，已隐藏画面。团队实地调研了智能装备与人工协作的现代农企升级路径。',
      en: '[Anonymous Review Mask] Original photo contains institutional identifiers; masked. Team investigated smart equipment and human collaboration in agribusiness.',
    },
    hasSchoolFlag: true,
    evidenceCode: 'B01',
  },
];

export const FOUR_DILEMMAS = [
  {
    id: 'cannot-see',
    title: { zh: '看不懂', en: 'Cannot Perceive Value' },
    symptom: {
      zh: '工艺难度难被外部感知，文化符号与农产品缺少一句清晰转译。',
      en: 'Craft difficulty is invisible to outsiders; glaze beside produce lacks a clear bridge.',
    },
    fix: {
      zh: '工艺过程演示 + 手工/机制对比 + 一句关系转译文案',
      en: 'Process demos + handmade-vs-machine comparison + one-line narrative hook',
    },
  },
  {
    id: 'cannot-understand',
    title: { zh: '听不懂', en: 'Cannot Decode Jargon' },
    symptom: {
      zh: '料性、火候、退火、套色等行话难懂，叠加外贸与跨文化语言门槛。',
      en: 'Kiln jargon (liaoxing, huohou, annealing) and export terminology block comprehension.',
    },
    fix: {
      zh: '“术语 + 解释 + 示例”双语三件套 + 可视化术语库',
      en: '"Term + Explanation + Example" bilingual trio + searchable glossary',
    },
  },
  {
    id: 'cannot-remember',
    title: { zh: '记不住', en: 'Cannot Retain Memory' },
    symptom: {
      zh: '单场直播节奏碎片化，观众只记得热情却留不下工艺与匠人记忆点。',
      en: 'Fragmented broadcasts fade quickly without fixed storytelling structure or anchors.',
    },
    fix: {
      zh: '30 分钟结构化叙事模板 + 动作/金句/对比三大记忆锚点',
      en: 'Structured 30-min script + action, quote & contrast memory anchors',
    },
  },
  {
    id: 'cannot-sustain',
    title: { zh: '传不出', en: 'Cannot Sustain Reach' },
    symptom: {
      zh: '依赖单次活动与热情，缺少三方固定分工与长期栏目运营机制。',
      en: 'Single campaigns stall once volunteers depart without durable division of labor.',
    },
    fix: {
      zh: '工坊 × 合作社 × 高校三方书面分工 + 节庆栏目化 + 线下体验回流',
      en: 'Written Studio-Coop-University roles + recurring schedule + offline return loop',
    },
  },
];

export const THREE_LAYER_MODEL: CommunicationLayer[] = [
  {
    id: 'content-layer',
    layerName: { zh: '内容层 · 讲清楚', en: 'Content Layer · Make It Clear' },
    coreTask: {
      zh: '以过程、对比、人物、关系四种叙事转译工艺与“非遗+农业”逻辑',
      en: 'Translate craft & "ICH + Agri" logic via process, contrast, portrait & relational narratives',
    },
    actors: { zh: '琉璃工坊、青年团队、外国语学院', en: 'Glaze Studios, Youth Team, Foreign Languages Faculty' },
    keyActions: {
      zh: '30 分钟结构化直播（开场3分→工艺10分→匠人7分→产品场景7分→答疑3分）+ 双语术语三件套',
      en: '30-min structured live flow (3-10-7-7-3 min) + bilingual glossary trio',
    },
    metrics: { zh: '记忆度、认同度', en: 'Retention & Identity' },
    relatedTermIds: ['guocheng-xushi', 'duibi-xushi', 'guanxi-xushi'],
  },
  {
    id: 'channel-layer',
    layerName: { zh: '渠道层 · 传得到', en: 'Channel Layer · Reach & Fulfill' },
    coreTask: {
      zh: '打通“云端直播入口—在地合作社枢纽—线下体验回流”三层通道',
      en: 'Connect cloud livestream entry, local cooperative hub, and offline experience return loop',
    },
    actors: { zh: '农业合作社、数字平台、青年传播团队', en: 'Agricultural Cooperative, Platforms, Youth Media Team' },
    keyActions: {
      zh: '节庆/周末栏目化开播 + 合作社承担选品备货履约 + 采摘与工坊制作回流分享',
      en: 'Festival recurring schedule + coop fulfillment + orchard & studio return visits',
    },
    metrics: { zh: '触达度、互动度', en: 'Reach & Engagement' },
    relatedTermIds: ['zaidi-chuanbo', 'yunduan-zhibo', 'xianxia-huiliu'],
  },
  {
    id: 'relation-layer',
    layerName: { zh: '关系层 · 留得住', en: 'Relation Layer · Sustain Bonds' },
    coreTask: {
      zh: '以青年参与、校地共建与跨文化转译把一次性活动升级为长效机制',
      en: 'Turn one-off campaigns into durable mechanisms via youth participation, university-local pacts & translation',
    },
    actors: { zh: '高校、青年学子、乡村社区、海外读者', en: 'Universities, Youth, Rural Communities, Overseas Readers' },
    keyActions: {
      zh: '学期/年度校地实训协议 + 月度四维复盘 + 中英双语外贸与文化传播矩阵',
      en: 'Annual university-local pacts + monthly 4D reviews + bilingual trade & cultural matrix',
    },
    metrics: { zh: '认同度、参与持续性', en: 'Identity & Continuity' },
    relatedTermIds: ['kuawenhua-zhuanyi', 'liannong-dainong', 'huotai-chuancheng'],
  },
];

export const FOUR_DIM_EVALUATION: EvaluationDimension[] = [
  {
    id: 'reach',
    name: { zh: '触达度', en: 'Reach' },
    weight: 0.25,
    coreQuestion: { zh: '有多少人接触到内容？', en: 'How many people encounter the content?' },
    indicators: { zh: '曝光次数、观看人次/人数、最高在线', en: 'Impressions, views/viewers, peak concurrent' },
    source: { zh: '平台后台数据', en: 'Platform Analytics' },
    status: { zh: '已取得（7–8月4场、11月3场）', en: 'Collected (7 empirical streams)' },
  },
  {
    id: 'engagement',
    name: { zh: '互动度', en: 'Engagement' },
    weight: 0.25,
    coreQuestion: { zh: '接触者是否深度参与？', en: 'Do viewers actively participate?' },
    indicators: { zh: '点赞率、评论率、分享率、人均停留、新增粉丝', en: 'Like/comment/share rates, avg stay, new followers' },
    source: { zh: '平台后台数据', en: 'Platform Analytics' },
    status: { zh: '已取得（7–8月4场、11月3场）', en: 'Collected (7 empirical streams)' },
  },
  {
    id: 'retention',
    name: { zh: '记忆度', en: 'Retention' },
    weight: 0.25,
    coreQuestion: { zh: '看完能否复述关键工艺与产地？', en: 'Can audiences recall craft steps & origin?' },
    indicators: { zh: '工艺步骤、产地、传承人记忆点与购后具体表述', en: 'Recall of craft steps, origin, master & post-purchase notes' },
    source: { zh: '购后评价、评阅、访谈（后续配问卷）', en: 'Buyer review, peer review & interviews' },
    status: { zh: '已有质性个案（B07/B08），问卷待深化', en: 'Qualitative cases ready; survey planned' },
  },
  {
    id: 'identity',
    name: { zh: '认同度', en: 'Cultural Identity' },
    weight: 0.25,
    coreQuestion: { zh: '是否形成手工价值与文化认同？', en: 'Does it foster respect & cultural resonance?' },
    indicators: { zh: '对手工劳动尊重、继续了解意愿、外方模式认可度', en: 'Respect for craft labor, learning intent, overseas endorsement' },
    source: { zh: '购后评价、外方评阅、访谈（后续配问卷）', en: 'Buyer review, overseas review & interviews' },
    status: { zh: '已有质性个案（B07/B08），问卷待深化', en: 'Qualitative cases ready; survey planned' },
  },
];

export const REFERENCES: ReferenceItem[] = [
  { index: 1, citation: 'UNESCO. Convention for the safeguarding of the intangible cultural heritage[Z]. Paris: UNESCO, 2003.' },
  { index: 2, citation: '全国人民代表大会常务委员会. 中华人民共和国非物质文化遗产法[Z]. 2011-02-25.' },
  { index: 3, citation: '中共中央办公厅, 国务院办公厅. 关于进一步加强非物质文化遗产保护工作的意见[Z]. 2021-08-12.' },
  { index: 4, citation: '文化和旅游部. “十四五”非物质文化遗产保护规划[Z]. 2021-06-09.' },
  { index: 5, citation: '文化部. 关于加强非物质文化遗产生产性保护的指导意见[Z]. 2012-02-02.' },
  { index: 6, citation: '中共中央办公厅, 国务院办公厅. 关于推进实施国家文化数字化战略的意见[Z]. 2022-05-22.' },
  { index: 7, citation: '梅罗维茨. 消失的地域：电子媒介对社会行为的影响[M]. 肖志军, 译. 北京: 清华大学出版社, 2002.' },
  { index: 8, citation: '詹金斯. 融合文化：新媒体和旧媒体的冲突地带[M]. 杜永明, 译. 北京: 商务印书馆, 2012.' },
  { index: 9, citation: 'BOURDIEU P. The forms of capital[M]//RICHARDSON J G. Handbook of theory and research for the sociology of education. New York: Greenwood, 1986: 241-258.' },
  { index: 10, citation: '费孝通. 乡土中国[M]. 北京: 北京大学出版社, 2012.' },
  { index: 11, citation: '中共淄博市委党史研究院, 淄博市地方史志研究院. 淄博年鉴[M]. 淄博, 2009—2024.' },
  { index: 12, citation: '农业农村部信息中心. 2025全国智慧农业典型案例汇编[R]. 北京, 2025.' },
  { index: 13, citation: '中共中央, 国务院. 关于锚定农业农村现代化 扎实推进乡村全面振兴的意见[Z]. 2026-01-03.' },
  { index: 14, citation: '中共中央, 国务院. 关于学习运用“千村示范、万村整治”工程经验有力有效推进乡村全面振兴的意见[Z]. 2024-02-03.' },
  { index: 15, citation: '文化和旅游部, 教育部, 自然资源部, 农业农村部, 国家乡村振兴局, 国家开发银行. 关于推动文化产业赋能乡村振兴的意见[Z]. 2022-03-21.' },
  { index: 16, citation: '全国人民代表大会常务委员会. 中华人民共和国乡村振兴促进法[Z]. 2021-04-29.' },
  { index: 17, citation: '文化和旅游部. “十四五”文化产业发展规划[Z]. 2021-06-02.' },
  { index: 18, citation: '扬·阿斯曼. 文化记忆：早期高级文化中的文字、回忆和政治身份[M]. 金寿福, 黄晓晨, 译. 北京: 北京大学出版社, 2015.' },
  { index: 19, citation: '詹姆斯·凯瑞. 作为文化的传播[M]. 丁未, 译. 北京: 华夏出版社, 2005.' },
];
