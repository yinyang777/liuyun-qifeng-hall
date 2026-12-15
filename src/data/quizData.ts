export type QuizTopic = 'craft' | 'history' | 'agriculture';

export type QuizOptionId = 'A' | 'B' | 'C' | 'D';

export interface QuizOption {
  id: QuizOptionId;
  zh: string;
  en: string;
}

export interface QuizQuestion {
  id: string;
  topic: QuizTopic;
  questionZh: string;
  questionEn: string;
  options: QuizOption[];
  correctOptionId: QuizOptionId;
  explanationZh: string;
  explanationEn: string;
  relatedTermIds: string[];
}

export interface QuizTopicMeta {
  id: QuizTopic;
  labelZh: string;
  labelEn: string;
  descZh: string;
  descEn: string;
  accentColor: string;
}

export interface QuizHonorBadge {
  minRatio: number;
  titleZh: string;
  titleEn: string;
  subtitleZh: string;
  subtitleEn: string;
  sealZh: string;
}

export const QUIZ_TOPICS: QuizTopicMeta[] = [
  {
    id: 'craft',
    labelZh: '琉璃工艺',
    labelEn: 'Glaze Craftsmanship',
    descZh: '手工辨别、退火火候、灯工釉色与农业主题体验件',
    descEn: 'Handmade cues, annealing, lampworking, traditional glazes & studio pieces',
    accentColor: '#1E4D5C',
  },
  {
    id: 'history',
    labelZh: '齐风历史与非遗',
    labelEn: 'Qi Heritage & ICH',
    descZh: '齐文化文物、宋苗匠心、生产性保护与四重传播困境',
    descEn: 'Qi-culture relics, inheritor willpower, productive protection & challenges',
    accentColor: '#B84A39',
  },
  {
    id: 'agriculture',
    labelZh: '智慧农业与融合模式',
    labelEn: 'Smart Agri & Fusion Model',
    descZh: '泓基合作社物联网、测土配方、云端直播与四维评价',
    descEn: 'Hongji Co-op IoT, soil-tested fertilization, livestream data & evaluation',
    accentColor: '#3F6A4E',
  },
];

export const QUIZ_HONOR_BADGES: QuizHonorBadge[] = [
  {
    minRatio: 0.85,
    titleZh: '窑火传薪者',
    titleEn: 'Kiln-Fire Torchbearer',
    subtitleZh: '深谙博山琉璃匠艺、齐文化脉络与“非遗+智慧农业”融合之道',
    subtitleEn: 'Master of Boshan glaze craft, Qi heritage, and ICH + smart-agriculture fusion',
    sealZh: '传薪',
  },
  {
    minRatio: 0.6,
    titleZh: '齐风博学者',
    titleEn: 'Qi-Culture Scholar',
    subtitleZh: '对琉璃工艺、非遗保护与在地直播传播具备扎实认知',
    subtitleEn: 'Solid command of glaze craftsmanship, ICH safeguarding, and local livestreaming',
    sealZh: '博学',
  },
  {
    minRatio: 0,
    titleZh: '琉韵新星',
    titleEn: 'Glaze-Craft Rising Star',
    subtitleZh: '已踏入齐风琉韵云端展厅，点击下方关联术语可进一步探索细节',
    subtitleEn: 'A promising start—explore the linked glossary terms below to deepen your insight',
    sealZh: '新星',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ==================== 一、琉璃工艺 (craft: 5 题) ====================
  {
    id: 'craft-1',
    topic: 'craft',
    questionZh: '“石榴王”第二代琉璃非遗传承人宋苗在访谈中提到，普通观众辨别手工琉璃与机制玻璃的重要依据是什么？',
    questionEn: 'In the field interview, what key cue did second-generation "Pomegranate King" inheritor Song Miao cite to distinguish handmade Boshan glaze from machine-made glass?',
    options: [
      { id: 'A', zh: '手工琉璃重量更轻，机制产品一律更重', en: 'Handmade glaze is always lighter, while machine-made pieces are always heavier' },
      { id: 'B', zh: '手工琉璃形态各异，机制加工形态高度一致', en: 'Handmade glaze shows unique variations in form, whereas machine-made pieces are uniform' },
      { id: 'C', zh: '手工琉璃不会透光，机制产品全部完全透明', en: 'Handmade glaze is opaque, whereas machine-made glass is always clear' },
      { id: 'D', zh: '手工琉璃只能烧制单色，机制产品才能实现套色', en: 'Handmade glaze comes only in one color, while only machines can layer colors' },
    ],
    correctOptionId: 'B',
    explanationZh: '宋苗老师在颜神古镇访谈中明确指出：“手工琉璃制品形态各异，机器加工则形态一致，这是辨别二者的重要依据。”报告在内容层亦据此提出“对比叙事”，以实物并置让观众直观感知手工温度。',
    explanationEn: 'During the Yanshen Ancient Town interview, Song Miao emphasized that handmade pieces each vary subtly in contour while machine-pressed ones are identical. The study uses this contrast as the basis of "comparative narrative" in livestreams.',
    relatedTermIds: ['shougong-dujian', 'boshan-liuli', 'duibi-xushi'],
  },
  {
    id: 'craft-2',
    topic: 'craft',
    questionZh: '手工琉璃在高温成型后，必须置入温控窑炉中按梯度缓慢降温以消除内部热应力、避免作品炸裂，这道核心工序称为什么？',
    questionEn: 'After high-temperature shaping, handmade glaze must cool gradually inside a temperature-controlled kiln to relieve internal thermal stress and prevent cracking. What is this critical process called?',
    options: [
      { id: 'A', zh: '退火（Annealing）', en: 'Annealing (Tuihuo)' },
      { id: 'B', zh: '拉丝（Drawing）', en: 'Filament Drawing (Lasi)' },
      { id: 'C', zh: '内画（Inside Painting）', en: 'Inside Painting (Neihua)' },
      { id: 'D', zh: '点翠（Color Dotting）', en: 'Color Dotting (Diancui)' },
    ],
    correctOptionId: 'A',
    explanationZh: '退火是决定琉璃成品率的关键环节。由于琉璃内外温差会积聚热应力，若降温曲线控制不当极易在出炉前后炸裂，这也正是传承人漫长守窑、耗费心力的重要原因。',
    explanationEn: 'Annealing governs yield and structural integrity. Because temperature gradients create internal stress, improper cooling curves readily shatter a piece—explaining the long, demanding hours artisans spend watching the kiln.',
    relatedTermIds: ['tuihuo', 'huohou', 'liaoxing'],
  },
  {
    id: 'craft-3',
    topic: 'craft',
    questionZh: '博山琉璃传统工艺中，匠人借助高温火焰对琉璃料棒进行精细熔融、塑形与装饰，特别适合制作精致挂件与瓜果摆件的技法是？',
    questionEn: 'Which traditional Boshan glaze technique uses a focused high-heat flame to melt, shape, and ornament glass rods—ideal for intricate pendants and agricultural-themed miniatures?',
    options: [
      { id: 'A', zh: '测土配方', en: 'Soil-tested formulation' },
      { id: 'B', zh: '灯工', en: 'Lampworking (Denggong)' },
      { id: 'C', zh: '水肥一体', en: 'Integrated fertigation' },
      { id: 'D', zh: '石膏浇筑', en: 'Plaster casting' },
    ],
    correctOptionId: 'B',
    explanationZh: '灯工（Lampworking）以火焰局部加热琉璃料棒，配合拉丝、点翠、套色等精细动作塑形，在博山琉璃动植物及农业主题小件创作中应用广泛。',
    explanationEn: 'Lampworking softens colored glaze rods over a directed torch flame, combining drawing, dotting, and layering to sculpt expressive flora, fauna, and miniature agricultural motifs.',
    relatedTermIds: ['denggong', 'lasi', 'taose'],
  },
  {
    id: 'craft-4',
    topic: 'craft',
    questionZh: '以下哪一组词汇均属于博山琉璃极具辨识度的经典名贵釉色或传统装饰工艺？',
    questionEn: 'Which set of terms represents iconic traditional glazes and decorative techniques of Boshan colored glaze?',
    options: [
      { id: 'A', zh: '鸡油黄、雨点釉、套色、内画', en: 'Chicken-fat yellow, raindrop glaze, color layering, inside painting' },
      { id: 'B', zh: '土壤墒情、智能通风、远程卷帘', en: 'Soil moisture, smart ventilation, remote roller blinds' },
      { id: 'C', zh: '景泰蓝、湘绣、木版年画', en: 'Cloisonne, Xiang embroidery, woodblock New Year prints' },
      { id: 'D', zh: '触达度、互动度、记忆度、认同度', en: 'Reach, engagement, memory, and cultural identity' },
    ],
    correctOptionId: 'A',
    explanationZh: '鸡油黄温润明艳，雨点釉星斑闪烁，套色与内画则彰显博山工匠对色彩层次与微观造型的极致把控，共同构成了博山琉璃深厚的技艺谱系。',
    explanationEn: 'Chicken-fat yellow (Jiyouhuang), raindrop glaze (Yudianyou), color layering (Taose), and inside painting (Neihua) are hallmark colors and craft specialties within the Boshan glaze repertoire.',
    relatedTermIds: ['jiyouhuang', 'yudianyou', 'neihua', 'taose'],
  },
  {
    id: 'craft-5',
    topic: 'craft',
    questionZh: '调研期间，实践团走进春雨琉璃工作室亲手制作体验的“农业主题琉璃小挂件”，包含以下哪五种农学元素？',
    questionEn: 'During the workshop experience at Chunyu Glaze Studio, which five agricultural motifs did the student team handcraft as glaze pendants?',
    options: [
      { id: 'A', zh: '玉米、小麦、大豆、花生、红薯', en: 'Corn, wheat, soybean, peanut, sweet potato' },
      { id: 'B', zh: '柿子、葡萄、葫芦、黄瓜、辣椒', en: 'Persimmon, grape, gourd, cucumber, chili pepper' },
      { id: 'C', zh: '苹果、香蕉、橘子、柠檬、西瓜', en: 'Apple, banana, orange, lemon, watermelon' },
      { id: 'D', zh: '樱桃、草莓、蓝莓、树莓、芒果', en: 'Cherry, strawberry, blueberry, raspberry, mango' },
    ],
    correctOptionId: 'B',
    explanationZh: '两份调研报告均记录：团队在春雨琉璃工作室亲手制作了柿子、葡萄、葫芦、黄瓜、辣椒五款农业主题琉璃小挂件，并采购琉璃类农产品摆件用于次日助农直播组合展示。',
    explanationEn: 'Both field reports record that the team handcrafted five agricultural glaze pendants—persimmon, grape, gourd, cucumber, and chili pepper—at Chunyu Glaze Studio and sourced additional pieces for the co-op livestream.',
    relatedTermIds: ['boshan-liuli', 'denggong', 'guocheng-xushi'],
  },

  // ==================== 二、齐风历史与非遗 (history: 5 题) ====================
  {
    id: 'history-1',
    topic: 'history',
    questionZh: '面对青年学艺易因反复烧制失败而流失的现状，宋苗老师在访谈中指出“当代琉璃传承最重要的一点”是什么？',
    questionEn: 'Addressing youth attrition caused by repeated kiln failures, what did inheritor Song Miao identify as the single most crucial quality for contemporary glaze transmission?',
    options: [
      { id: 'A', zh: '全自动流水线设备替代手工', en: 'Replacing handcraft with fully automated assembly lines' },
      { id: 'B', zh: '顽强的意志，耐得住漫长守候与反复挫败', en: 'Steadfast willpower to endure long kiln vigils and repeated setbacks' },
      { id: 'C', zh: '仅依靠线上一次性流量爆发', en: 'Relying solely on one-off viral livestream traffic' },
      { id: 'D', zh: '放弃传统器型，全部改做工业容器', en: 'Abandoning traditional forms to make industrial containers' },
    ],
    correctOptionId: 'B',
    explanationZh: '宋苗老师强调：“当代琉璃传承最重要的一点就是意志，没有顽强的意志，什么都无法完成。”无数次烧制破碎与守候窑炉的日夜，正是匠人把遗憾沉淀为技艺的必经之路。',
    explanationEn: 'Song Miao stated: "The most important thing in contemporary glaze heritage is willpower—without steadfast determination, nothing can be accomplished." Enduring breakage and long vigils transforms setbacks into mastery.',
    relatedTermIds: ['shiliuwang', 'huotai-chuancheng', 'yanshen-guzhen'],
  },
  {
    id: 'history-2',
    topic: 'history',
    questionZh: '实践团探访齐文化博物馆时，驻足观赏并重点记录的镇馆之宝青铜礼器是哪一件？',
    questionEn: 'Which signature bronze treasure did the field team highlight during their visit to the Qi Culture Museum in Zibo?',
    options: [
      { id: 'A', zh: '牺尊', en: 'Xizun (ritual ox-shaped bronze vessel)' },
      { id: 'B', zh: '司母戊鼎', en: 'Simuwu Ding' },
      { id: 'C', zh: '四羊方尊', en: 'Four-Goat Square Zun' },
      { id: 'D', zh: '毛公鼎', en: 'Maogong Ding' },
    ],
    correctOptionId: 'A',
    explanationZh: '调研报告二记载：实践团第二队参观齐文化博物馆三个展厅，梳理齐桓公与管仲历史渊源，驻足镇馆之宝“牺尊”等珍贵文物前，感受齐文化开放包容、务实尚功的精神底蕴。',
    explanationEn: 'Field Report 2 records that the second sub-team toured the Qi Culture Museum galleries, tracing Duke Huan of Qi and Guan Zhong, and paused before its centerpiece bronze vessel "Xizun" to experience Qi culture.',
    relatedTermIds: ['qi-culture', 'huotai-chuancheng'],
  },
  {
    id: 'history-3',
    topic: 'history',
    questionZh: '2012年原文化部提出“非物质文化遗产生产性保护”，其核心逻辑应如何准确理解？',
    questionEn: 'How does the 2012 Ministry of Culture guideline define the core logic of "productive protection" for intangible cultural heritage?',
    options: [
      { id: 'A', zh: '把非遗完全封存在展柜中，禁止任何市场流通', en: 'Sealing ICH exclusively inside museum display cases and banning circulation' },
      { id: 'B', zh: '在保持核心技艺与工艺流程前提下，通过生产、流通、销售使非遗融入当代生活', en: 'Preserving core skills and craft processes while integrating ICH into modern life through production, circulation, and sales' },
      { id: 'C', zh: '为降低成本，可以取消核心手工工序改用批量注塑', en: 'Removing core handmade steps for mass injection molding to cut costs' },
      { id: 'D', zh: '只关注短期销量，不考虑传承人收益与技艺延续', en: 'Focusing solely on short-term sales regardless of inheritor livelihood' },
    ],
    correctOptionId: 'B',
    explanationZh: '文化组调研报告指出，生产性保护不是简单将非遗商品化，而是在守住核心技艺与流程底线的前提下，为技艺赢得稳定的当代实践场景与合理回报，实现“有人做、有人学、有人用”。',
    explanationEn: 'The research report clarifies that productive protection is not mere commercialization; rather, it safeguards core craftsmanship while building sustainable modern life scenarios so skills remain practiced, learned, and used.',
    relatedTermIds: ['shengchanxing-baohu', 'huotai-chuancheng', 'zaidi-chuanbo'],
  },
  {
    id: 'history-4',
    topic: 'history',
    questionZh: '报告基于实地观察与直播复盘，将当前非遗在地传播归纳为哪“四重层层递进的困境”？',
    questionEn: 'Based on field observations and livestream reviews, what four progressive dilemmas of local ICH communication did the study identify?',
    options: [
      { id: 'A', zh: '买不起、运不出、存不住、退不了', en: 'Too costly, unshippable, un-storable, non-returnable' },
      { id: 'B', zh: '看不懂、听不懂、记不住、传不出', en: 'Hard to see/grasp, hard to understand, hard to remember, hard to sustain/spread' },
      { id: 'C', zh: '找不到、进不去、拍不清、卖不完', en: 'Hard to find, inaccessible, blurry footage, unsold stock' },
      { id: 'D', zh: '没原料、没窑炉、没场地、没观众', en: 'No raw materials, no kilns, no venues, no audience' },
    ],
    correctOptionId: 'B',
    explanationZh: '“看不懂、听不懂、记不住、传不出”分别对应文化语义门槛、专业与外语转译障碍、直播碎片化缺少记忆点，以及渠道单一缺乏分工机制四个递进环节。',
    explanationEn: 'The four dilemmas map sequentially onto semantic barriers ("hard to grasp"), terminology/language barriers ("hard to understand"), fragmented livestream narratives ("hard to remember"), and single-event channels lacking division of labor ("hard to spread").',
    relatedTermIds: ['zaidi-chuanbo', 'kuawenhua-zhuanyi', 'guocheng-xushi'],
  },
  {
    id: 'history-5',
    topic: 'history',
    questionZh: '面对“火候”“退火”“套色”等博山琉璃专业行话，报告提出跨文化双语转译的有效路径是什么？',
    questionEn: 'When translating specialized Boshan glaze terms like "Huohou" (firing control), "Tuihuo" (annealing), and "Taose" (color layering) across cultures, what effective method does the study propose?',
    options: [
      { id: 'A', zh: '仅用拼音拼写，不附加任何语境解释', en: 'Using bare Pinyin without any contextual explanation' },
      { id: 'B', zh: '删去所有工艺术语，只保留价格与促销词', en: 'Deleting all craft terms and keeping only pricing and discounts' },
      { id: 'C', zh: '采用“术语＋解释＋示例”三件套，重组叙事与证据结构', en: 'Applying the "term + plain explanation + visual/contextual example" triad to reframe meaning' },
      { id: 'D', zh: '直接逐词机翻，不做目标读者语境适配', en: 'Word-for-word literal machine translation with no cultural adaptation' },
    ],
    correctOptionId: 'C',
    explanationZh: '报告明确指出，跨文化转译不是逐词翻译，而是通过“术语＋一句话工序解释＋图片/视频示例”的三件套，让无背景的海外读者真正理解“这道工序为何如此之难”。',
    explanationEn: 'The report emphasizes that cross-cultural translation is not literal word swapping; pairing a clear English term with a one-sentence process explanation and a concrete scene example helps international audiences grasp why the craft is challenging.',
    relatedTermIds: ['kuawenhua-zhuanyi', 'huohou', 'tuihuo'],
  },

  // ==================== 三、智慧农业与融合模式 (agriculture: 5 题) ====================
  {
    id: 'agri-1',
    topic: 'agriculture',
    questionZh: '实践团调研的桓台泓基农业专业合作社凭借数字农业一体化田园综合体建设，成功入选了哪一项国家级典型案例？',
    questionEn: 'For its integrated digital-agriculture pastoral complex, which national compilation selected Huantai Hongji Agricultural Cooperative?',
    options: [
      { id: 'A', zh: '《2025全国智慧农业典型案例汇编》', en: '2025 National Typical Cases of Smart Agriculture Compilation' },
      { id: 'B', zh: '《全球海洋渔业发展白皮书》', en: 'Global Marine Fisheries White Paper' },
      { id: 'C', zh: '《全国非遗传统戏曲名录》', en: 'National Directory of Traditional Operas' },
      { id: 'D', zh: '《2025跨境电商物流标准指南》', en: '2025 Cross-Border E-Commerce Logistics Guide' },
    ],
    correctOptionId: 'A',
    explanationZh: '桓台泓基农业专业合作社入选农业农村部信息中心发布的《2025全国智慧农业典型案例汇编》，拥有“泓基悦色”“渔洋悦色”自主商标，是当地少数具备组织力与数字设施的企业型合作主体。',
    explanationEn: 'Published by the Information Center of the Ministry of Agriculture and Rural Affairs, the 2025 National Typical Cases of Smart Agriculture featured Hongji Co-op, owner of the "Hongji Yuese" and "Yuyang Yuese" brands.',
    relatedTermIds: ['hezuoshe', 'zhihui-nongye', 'liannong-dainong'],
  },
  {
    id: 'agri-2',
    topic: 'agriculture',
    questionZh: '以下哪一组数字化设施准确对应桓台泓基农业专业合作社智慧大棚的实际配置？',
    questionEn: 'Which suite of digital hardware accurately matches the smart-greenhouse infrastructure observed at Hongji Agricultural Cooperative?',
    options: [
      { id: 'A', zh: '高温坩埚窑、拉丝喷枪、冷工抛光轮', en: 'High-heat crucible kiln, drawing torch, cold-polishing wheel' },
      { id: 'B', zh: '土壤墒情/温湿度/光照传感器、水肥一体化、智能通风与远程卷帘', en: 'Soil moisture/temperature-humidity/light sensors, fertigation, smart ventilation & remote roller blinds' },
      { id: 'C', zh: '深海声呐探测器与冷链集装箱吊机', en: 'Deep-sea sonar detectors and container cranes' },
      { id: 'D', zh: '无人机全自动采摘与无人化超市货架', en: 'Fully autonomous drone harvesting and unmanned supermarket shelves' },
    ],
    correctOptionId: 'B',
    explanationZh: '园区搭建物联网智慧农业系统，布设土壤墒情、温湿度、光照传感器，配套水肥一体化、智能通风与远程卷帘设备，依托云端平台实现手机与电脑远程管控。',
    explanationEn: 'The co-op deploys IoT soil moisture, temperature/humidity, and light sensors paired with integrated fertigation, smart ventilation, and remote-controlled roller blinds managed via mobile and desktop cloud dashboards.',
    relatedTermIds: ['zhihui-nongye', 'turang-shangqing', 'shuifei-yitihua'],
  },
  {
    id: 'agri-3',
    topic: 'agriculture',
    questionZh: '针对合作社降本提质与绿色种植需求，调研现场学院院长结合资源与环境专业提出的关键农技赋能方法是什么？',
    questionEn: 'To reduce fertilizer waste, lower costs, and protect soil quality at the co-op, what agronomic method did the college dean propose based on Resources and Environment science?',
    options: [
      { id: 'A', zh: '大幅增加单一化肥用量以催熟果品', en: 'Heavily increasing single chemical fertilizers to force rapid ripening' },
      { id: 'B', zh: '测土配方施肥：定期检测土壤有机质、酸碱度与氮磷钾并定制生育期配方', en: 'Soil-tested formula fertilization: testing organic matter, pH, and N-P-K to tailor crop-stage nutrient plans' },
      { id: 'C', zh: '全部改用无土水培并拆除现有温室大棚', en: 'Switching entirely to hydroponics and demolishing existing greenhouses' },
      { id: 'D', zh: '停止所有果蔬认证，仅做散装批发', en: 'Discontinuing green-food certifications in favor of bulk unbranded wholesale' },
    ],
    correctOptionId: 'B',
    explanationZh: '报告二记载：“资源与环境专业可运用‘测土配方施肥’方法，定期采集不同片区土壤样品，检测有机质、酸碱度、氮磷钾养分含量，结合作物不同生育期的需肥规律定制专属施肥配方”，既降本又防土壤酸化。',
    explanationEn: 'Report 2 details applying soil-tested formula fertilization—sampling plots for organic matter, pH, and N-P-K levels to customize nutrient plans by crop growth stage, cutting blind fertilizer use and preventing soil acidification.',
    relatedTermIds: ['cetu-peifang', 'turang-shangqing', 'lvse-shipin'],
  },
  {
    id: 'agri-4',
    topic: 'agriculture',
    questionZh: '根据文化组报告后台实测数据，2026年11月团队参与的3场“琉璃＋农产品”售卖直播合计取得了怎样的转化表现？',
    questionEn: 'According to backend platform records in the study, what combined performance did the three November 2026 sales livestreams featuring "glaze + produce" bundles achieve?',
    options: [
      { id: 'A', zh: '曝光 6.20 万、观看 1.07 万（9,240 人）、成交 74 单', en: '62,000 impressions, 10,700 views (9,240 unique viewers), and 74 completed orders' },
      { id: 'B', zh: '曝光 620 万、观看 107 万、成交 7,400 单', en: '6.2 million impressions, 1.07 million views, and 7,400 orders' },
      { id: 'C', zh: '未挂商品链接，成交量为 0 单', en: 'No product links attached, resulting in 0 orders' },
      { id: 'D', zh: '仅线下展销，未开展任何线上直播', en: 'Offline exhibition only with no online livestreams conducted' },
    ],
    correctOptionId: 'A',
    explanationZh: '表4后台实测数据显示：11月3场合计曝光 6.20 万、观看 1.07 万／9,240 人、人均停留 55.7 秒、新增粉丝 39、累计成交 74 单，相比8月未挂商品（0单）实现了从内容传播到交易承接的首次破零转化。',
    explanationEn: 'Table 4 backend records show 62,000 impressions, 10,700 views (9,240 unique viewers), 55.7s average stay, 39 new followers, and 74 orders—marking the first conversion bridge from pure storytelling (0 orders in August) to actual bundled sales.',
    relatedTermIds: ['yunduan-zhibo', 'guanxi-xushi', 'xianxia-huiliu'],
  },
  {
    id: 'agri-5',
    topic: 'agriculture',
    questionZh: '文化组调研报告构建了“非遗传播效果四维评价体系”，采用等权法（各占 0.25）进行测算，这四个维度依次是？',
    questionEn: 'The study establishes an equal-weight (0.25 each) four-dimensional evaluation framework for ICH communication effectiveness. What are the four dimensions?',
    options: [
      { id: 'A', zh: '产量、价格、物流、包装', en: 'Yield, price, logistics, packaging' },
      { id: 'B', zh: '触达度、互动度、记忆度、认同度', en: 'Reach, Engagement, Memory, and Cultural Identity' },
      { id: 'C', zh: '窑温、退火时长、透明度、成品率', en: 'Kiln heat, annealing duration, clarity, yield rate' },
      { id: 'D', zh: '曝光量、粉丝数、点赞数、转发数', en: 'Impressions, follower count, likes, shares' },
    ],
    correctOptionId: 'B',
    explanationZh: '报告明确指出“传播指标不冒充文化认同”，因此构建触达度、互动度、记忆度、认同度四维等权体系（各0.25）：前两维由平台后台测度，后两维通过购后评价、外方评阅与访谈综合观测。',
    explanationEn: 'Insisting that platform metrics cannot masquerade as cultural identity, the study weights Reach, Engagement, Memory, and Identity equally at 0.25 each—pairing backend analytics with post-purchase reviews, overseas feedback, and interviews.',
    relatedTermIds: ['siwei-pingjia', 'yunduan-zhibo', 'zaidi-chuanbo'],
  },
];

export function getQuizBadge(score: number, total: number): QuizHonorBadge {
  const ratio = total > 0 ? score / total : 0;
  for (const badge of QUIZ_HONOR_BADGES) {
    if (ratio >= badge.minRatio) {
      return badge;
    }
  }
  return QUIZ_HONOR_BADGES[QUIZ_HONOR_BADGES.length - 1];
}
