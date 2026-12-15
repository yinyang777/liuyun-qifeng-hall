import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Droplets,
  Globe2,
  Leaf,
  MessageSquareQuote,
  Radio,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sun,
  Wind,
} from 'lucide-react';
import { useExhibition } from '../context/ExhibitionContext';
import {
  CROSS_CULTURAL_FEEDBACK,
  EVIDENCE_BOUNDARIES,
  HONGJI_COOP_PROFILE,
  LIVESTREAM_SESSIONS,
  LIVESTREAM_SUMMARY,
  LOCAL_PRODUCE_ITEMS,
  type LocalProduceItem,
} from '../data/exhibitionData';
import { getTermById } from '../data/glossaryTerms';
import { TermInline } from './TermInline';

type ProduceFilter = 'all' | LocalProduceItem['category'];
type PromoChartMetric = 'exposure' | 'likes' | 'stay';

const SENSOR_ICONS = [Droplets, Sun, Sprout, Wind];

export const AgricultureSection: React.FC = () => {
  const { lang, anonymousMode, openTerm } = useExhibition();
  const isZh = lang === 'zh';

  const [produceFilter, setProduceFilter] = useState<ProduceFilter>('all');
  const [chartMetric, setChartMetric] = useState<PromoChartMetric>('exposure');

  const filteredProduce = useMemo(() => {
    if (produceFilter === 'all') return LOCAL_PRODUCE_ITEMS;
    return LOCAL_PRODUCE_ITEMS.filter((item) => item.category === produceFilter);
  }, [produceFilter]);

  const promoSessions = useMemo(
    () => LIVESTREAM_SESSIONS.filter((s) => s.phase !== 'sales-bundle'),
    [],
  );

  const novSalesSession = useMemo(
    () => LIVESTREAM_SESSIONS.find((s) => s.phase === 'sales-bundle'),
    [],
  );

  const produceCounts = useMemo(
    () => ({
      all: LOCAL_PRODUCE_ITEMS.length,
      fruit: LOCAL_PRODUCE_ITEMS.filter((i) => i.category === 'fruit').length,
      vegetable: LOCAL_PRODUCE_ITEMS.filter((i) => i.category === 'vegetable').length,
      planned: LOCAL_PRODUCE_ITEMS.filter((i) => i.category === 'planned').length,
    }),
    [],
  );

  const chartConfig = useMemo(() => {
    if (chartMetric === 'exposure') {
      return {
        labelZh: '曝光量对比（7–8 月 4 场宣传直播）',
        labelEn: 'Exposure Comparison (4 Jul–Aug Promo Streams)',
        max: 45000,
        getValue: (s: (typeof promoSessions)[number]) => s.exposureNum,
        getDisplay: (s: (typeof promoSessions)[number]) => (isZh ? s.exposureText.zh : s.exposureText.en),
      };
    }
    if (chartMetric === 'likes') {
      return {
        labelZh: '点赞数跃升（加入琉璃+双语后由 208 升至 8,549）',
        labelEn: 'Likes Surge (From 208 to 8,549 After Adding Glaze)',
        max: 9000,
        getValue: (s: (typeof promoSessions)[number]) => s.likesNum ?? 0,
        getDisplay: (s: (typeof promoSessions)[number]) => s.likesText,
      };
    }
    return {
      labelZh: '人均停留时长（由 0.8–1.0 分钟升至 1.7–2.4 分钟）',
      labelEn: 'Avg Stay Duration (Rising from 0.8–1.0 min to 1.7–2.4 min)',
      max: 155,
      getValue: (s: (typeof promoSessions)[number]) => s.avgStaySeconds,
      getDisplay: (s: (typeof promoSessions)[number]) => (isZh ? s.avgStayText.zh : s.avgStayText.en),
    };
  }, [chartMetric, isZh]);

  return (
    <section
      id="agriculture"
      aria-labelledby="agriculture-heading"
      className="relative py-20 sm:py-24 paper-grain-bg text-[var(--ink-primary)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* ==================== 展厅抬头 ==================== */}
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-3">
            <span className="chapter-seal" aria-hidden="true">
              叁
            </span>
            <span className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[var(--accent-vine)] font-semibold">
              {isZh ? '第三展厅 · 农业合作社与当地特色农产品' : 'HALL III · SMART CO-OP & LOCAL PRODUCE'}
            </span>
          </div>
          <h2
            id="agriculture-heading"
            className="font-serif-editorial text-3xl sm:text-4xl lg:text-[2.5rem] font-bold text-[var(--ink-primary)] leading-tight"
          >
            {isZh
              ? '桓台智慧田园 · “非遗+农业”在地融合实证'
              : 'Huantai Smart Cooperative & "ICH + Agriculture" Fusion'}
          </h2>
          <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
            {isZh ? (
              <>
                在乡村地区，可与非遗对接的企业型主体往往以{' '}
                <TermInline termId="hezuoshe">农业合作社</TermInline>{' '}
                为核心枢纽。本展厅走进入选国家级典型案例的桓台泓基合作社，全景呈现{' '}
                <TermInline termId="zhihui-nongye">智慧农业</TermInline>{' '}
                设施、当地特色果蔬档案、三大现实痛点，以及 7 场{' '}
                <TermInline termId="yunduan-zhibo">云端直播</TermInline>{' '}
                的真实转化实证。
              </>
            ) : (
              <>
                In rural counties, an{' '}
                <TermInline termId="hezuoshe">Agricultural Cooperative</TermInline>{' '}
                often serves as the primary organizational partner for intangible heritage. Explore
                Huantai Hongji Co-op’s{' '}
                <TermInline termId="zhihui-nongye">Smart Agriculture</TermInline>{' '}
                infrastructure, local specialty produce, three real bottlenecks, and empirical data
                from 7 <TermInline termId="yunduan-zhibo">Cloud Livestreams</TermInline>.
              </>
            )}
          </p>
        </div>

        {/* ==================== 板块 1：桓台泓基农业专业合作社全景 ==================== */}
        <div className="space-y-8">
          <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-warm)] shadow-sm overflow-hidden">
            {/* 顶部荣誉与身份横幅 */}
            <div className="bg-gradient-to-r from-[#18382A] via-[#1E4D5C] to-[#122027] text-[#F7F4EE] p-6 sm:p-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/12 border border-white/20 text-xs font-medium text-[#F3D79B]">
                    <Award className="w-3.5 h-3.5 shrink-0" />
                    <span>{isZh ? HONGJI_COOP_PROFILE.honor.zh : HONGJI_COOP_PROFILE.honor.en}</span>
                  </div>
                  <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold">
                    {isZh ? HONGJI_COOP_PROFILE.name.zh : HONGJI_COOP_PROFILE.name.en}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-xs text-[#C7D4D9]">
                      {isZh ? '自主商标：' : 'Proprietary Brands:'}
                    </span>
                    {HONGJI_COOP_PROFILE.brands.map((brand, idx) => (
                      <span
                        key={brand}
                        className="px-2.5 py-0.5 rounded-md bg-[var(--accent-amber)]/20 border border-[var(--accent-amber)]/45 text-xs font-semibold text-[#F7E2B5]"
                      >
                        {isZh ? `「${brand}」` : `"${HONGJI_COOP_PROFILE.brandsEn[idx]}"`}
                      </span>
                    ))}
                    <span className="text-xs text-[#C7D4D9] ml-1 tabular-nums">
                      {isZh ? `调研日期：${HONGJI_COOP_PROFILE.visitDate}` : `Field Visit: ${HONGJI_COOP_PROFILE.visitDate}`}
                    </span>
                  </div>
                </div>

                {/* 理事长原话卡片 */}
                <blockquote className="lg:max-w-md rounded-xl bg-white/8 border border-white/15 p-4 sm:p-5 backdrop-blur-xs">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#E8C17A] mb-2">
                    <MessageSquareQuote className="w-4 h-4 shrink-0" />
                    <span>{isZh ? '合作社理事长原话摘录' : 'Cooperative Director Quote'}</span>
                  </div>
                  <p className="font-serif-editorial text-sm sm:text-[15px] leading-relaxed text-[#F7F4EE]">
                    {isZh ? HONGJI_COOP_PROFILE.directorQuote.zh : HONGJI_COOP_PROFILE.directorQuote.en}
                  </p>
                </blockquote>
              </div>
            </div>

            {/* 物联网智慧大棚仪表盘 4 格卡片 */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="font-serif-editorial text-xl font-bold text-[var(--ink-primary)] flex items-center gap-2">
                    <Activity className="w-5 h-5 text-[var(--accent-vine)]" />
                    {isZh ? '物联网智慧大棚数字监控体系' : 'IoT Smart Greenhouse Control Matrix'}
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-1">
                    {isZh ? (
                      <>
                        依托云端平台实现手机、电脑远程管控，覆盖{' '}
                        <TermInline termId="turang-shangqing">土壤墒情</TermInline>、温湿度、光照与{' '}
                        <TermInline termId="shuifei-yitihua">水肥一体化</TermInline> 精准栽培。
                      </>
                    ) : (
                      <>
                        Managed remotely via mobile and desktop cloud dashboards across{' '}
                        <TermInline termId="turang-shangqing">Soil Moisture</TermInline>, microclimate,
                        and <TermInline termId="shuifei-yitihua">Fertigation</TermInline>.
                      </>
                    )}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-vine)] bg-[var(--accent-vine)]/10 px-3 py-1 rounded-full self-start">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-vine)] animate-kiln-pulse" />
                  {isZh ? '实地调研确认配置' : 'Field-Verified Hardware'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {HONGJI_COOP_PROFILE.smartSystems.map((sys, idx) => {
                  const Icon = SENSOR_ICONS[idx % SENSOR_ICONS.length];
                  return (
                    <div
                      key={sys.id}
                      className="rounded-xl border border-[var(--border-warm)] bg-[var(--bg-paper)]/65 p-4 flex flex-col justify-between gap-3 hover:border-[var(--accent-vine)]/50 transition-colors"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between">
                          <div className="w-9 h-9 rounded-lg bg-[var(--accent-vine)]/12 text-[var(--accent-vine)] flex items-center justify-center">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-white border border-[var(--border-warm)] text-[var(--ink-secondary)]">
                            {isZh ? sys.category.zh : sys.category.en}
                          </span>
                        </div>
                        <h5 className="font-serif-editorial font-bold text-base text-[var(--ink-primary)]">
                          {isZh ? sys.name.zh : sys.name.en}
                        </h5>
                        <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                          {isZh ? sys.role.zh : sys.role.en}
                        </p>
                      </div>
                      {sys.relatedTermId && (
                        <div className="pt-2 border-t border-[var(--border-warm)]/80">
                          <button
                            type="button"
                            onClick={() => openTerm(sys.relatedTermId!)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-glaze)] hover:text-[var(--accent-pomegranate)] transition-colors cursor-pointer"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>{isZh ? '查看术语详卡' : 'Inspect Term'}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* 联农带农与葡萄节实干 + 大成生化联动 */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
                <div className="lg:col-span-8 rounded-xl bg-[#EEF4F0] border border-[var(--accent-vine)]/25 p-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[var(--accent-vine)] mb-2">
                    <Leaf className="w-4 h-4 shrink-0" />
                    <span>
                      {isZh ? '渔洋紫葡萄节与联农带农实干' : 'Yuyang Purple Grape Festival & Community Benefits'}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--ink-primary)] leading-relaxed">
                    {isZh ? (
                      <>
                        {HONGJI_COOP_PROFILE.communityImpact.zh} 真正落地{' '}
                        <TermInline termId="liannong-dainong">联农带农</TermInline>{' '}
                        机制，让产业成果惠及村落日常。
                      </>
                    ) : (
                      <>
                        {HONGJI_COOP_PROFILE.communityImpact.en} A living practice of{' '}
                        <TermInline termId="liannong-dainong">Farmer-Linking Co-Development</TermInline>.
                      </>
                    )}
                  </p>
                </div>
                <div className="lg:col-span-4 rounded-xl bg-[var(--bg-paper)] border border-[var(--border-warm)] p-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--accent-glaze)] mb-2">
                    {isZh ? '延伸调研 · 现代农企协同' : 'Extended Visit · Agribusiness'}
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {isZh ? HONGJI_COOP_PROFILE.dachengVisitNote.zh : HONGJI_COOP_PROFILE.dachengVisitNote.en}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 合作社三大现实痛点与农科/双语赋能方案 */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h3 className="font-serif-editorial text-2xl font-bold text-[var(--ink-primary)]">
                  {isZh ? '直面真实瓶颈：合作社三大痛点与青年赋能方案' : 'Three Field Bottlenecks & Academic Solutions'}
                </h3>
                <p className="text-sm text-[var(--ink-secondary)] mt-1">
                  {isZh ? (
                    <>
                      调研不止于赞美样板，更针对深加工、农废成本与{' '}
                      <TermInline termId="shumei-waimao">树莓外贸</TermInline>{' '}
                      语言壁垒提出{' '}
                      <TermInline termId="cetu-peifang">测土配方施肥</TermInline>{' '}
                      与跨文化转译对策。
                    </>
                  ) : (
                    <>
                      Addressing deep processing, agricultural waste costs, and{' '}
                      <TermInline termId="shumei-waimao">Raspberry Export Barriers</TermInline>{' '}
                      with{' '}
                      <TermInline termId="cetu-peifang">Soil-Tested Fertilization</TermInline>{' '}
                      and bilingual trade translation.
                    </>
                  )}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {HONGJI_COOP_PROFILE.painPoints.map((pt, index) => (
                <article
                  key={pt.id}
                  className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-warm)] p-6 flex flex-col justify-between gap-4 shadow-xs"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[var(--accent-pomegranate)]/12 text-[var(--accent-pomegranate)] font-serif-editorial font-bold text-sm tabular-nums">
                        0{index + 1}
                      </span>
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[var(--accent-glaze)]/10 text-[var(--accent-glaze)]">
                        {isZh ? pt.discipline.zh : pt.discipline.en}
                      </span>
                    </div>

                    <h4 className="font-serif-editorial text-lg font-bold text-[var(--ink-primary)] leading-snug">
                      {isZh ? pt.title.zh : pt.title.en}
                    </h4>

                    <div className="rounded-xl bg-[#FDF6F3] border border-[var(--accent-pomegranate)]/20 p-3.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-pomegranate)] mb-1">
                        {isZh ? '调研发现的痛点' : 'Observed Challenge'}
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                        {isZh ? pt.challenge.zh : pt.challenge.en}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#F2F7F4] border border-[var(--accent-vine)]/25 p-3.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-vine)] mb-1">
                        {isZh ? '农科 / 双语赋能方案' : 'University / Bilingual Solution'}
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--ink-primary)] leading-relaxed">
                        {isZh ? pt.solution.zh : pt.solution.en}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--border-warm)]">
                    {pt.relatedTermIds.map((tid) => {
                      const term = getTermById(tid);
                      return (
                        <button
                          key={tid}
                          type="button"
                          onClick={() => openTerm(tid)}
                          className="px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--bg-paper)] border border-[var(--border-warm)] text-[var(--accent-glaze)] hover:bg-[var(--accent-glaze)] hover:text-white transition-colors cursor-pointer"
                        >
                          {term ? (isZh ? term.zh : term.en) : tid}
                        </button>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="curatorial-rule" aria-hidden="true" />

        {/* ==================== 板块 2：当地特色农产品交互式档案墙 ==================== */}
        <div className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-vine)]">
                {isZh ? '桓台风物志 · 特色农产与非遗配对' : 'LOCAL PRODUCE ARCHIVE & GLAZE PAIRING'}
              </span>
              <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
                {isZh ? '当地特色农产品交互式档案墙' : 'Interactive Local Specialty Produce Wall'}
              </h3>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                {isZh ? (
                  <>
                    涵盖 <TermInline termId="yuyang-ziputao">渔洋紫葡萄</TermInline>、
                    <TermInline termId="hongxi-shengnvguo">红西圣女果</TermInline>{' '}
                    等 7 款在产果蔬（多款获 <TermInline termId="lvse-shipin">绿色食品</TermInline>{' '}
                    认证）及 1 项规划中的树莓深加工方向，每款均匹配农业主题琉璃文创方案。
                  </>
                ) : (
                  <>
                    Featuring 7 active crops—including{' '}
                    <TermInline termId="yuyang-ziputao">Yuyang Purple Grape</TermInline> and{' '}
                    <TermInline termId="hongxi-shengnvguo">Hongxi Cherry Tomato</TermInline> with{' '}
                    <TermInline termId="lvse-shipin">Green Food</TermInline> standards—plus 1 planned
                    raspberry deep-processing track paired with handmade glaze charms.
                  </>
                )}
              </p>
            </div>

            {/* 分类筛选胶囊 */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label={isZh ? '按类别筛选农产品' : 'Filter produce by category'}
            >
              {(
                [
                  { id: 'all', zh: `全部风物 (${produceCounts.all})`, en: `All (${produceCounts.all})` },
                  { id: 'fruit', zh: `特色鲜果 (${produceCounts.fruit})`, en: `Fruits (${produceCounts.fruit})` },
                  { id: 'vegetable', zh: `精品果蔬 (${produceCounts.vegetable})`, en: `Produce (${produceCounts.vegetable})` },
                  { id: 'planned', zh: `规划深加工 (${produceCounts.planned})`, en: `Planned (${produceCounts.planned})` },
                ] as const
              ).map((tab) => {
                const active = produceFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setProduceFilter(tab.id)}
                    className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                      active
                        ? 'bg-[var(--accent-vine)] text-white border-[var(--accent-vine)] shadow-sm'
                        : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-warm)] hover:border-[var(--accent-vine)]/60'
                    }`}
                  >
                    {isZh ? tab.zh : tab.en}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 农产品卡片网格 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProduce.map((item) => {
              const isPlanned = item.category === 'planned';
              return (
                <article
                  key={item.id}
                  className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all hover:shadow-md ${
                    isPlanned
                      ? 'bg-[#FBF8F1] border-dashed border-[var(--accent-amber)]/70'
                      : 'bg-[var(--bg-surface)] border-[var(--border-warm)]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full mb-1.5 ${
                            isPlanned
                              ? 'bg-[var(--accent-amber)]/20 text-[#8B5E1A]'
                              : item.category === 'fruit'
                                ? 'bg-[var(--accent-vine)]/12 text-[var(--accent-vine)]'
                                : 'bg-[var(--accent-pomegranate)]/12 text-[var(--accent-pomegranate)]'
                          }`}
                        >
                          {isZh ? item.categoryLabel.zh : item.categoryLabel.en}
                        </span>
                        <h4 className="font-serif-editorial text-lg font-bold text-[var(--ink-primary)]">
                          {isZh ? item.name.zh : item.name.en}
                        </h4>
                        <div className="text-xs text-[var(--ink-muted)]">
                          {isZh ? item.name.en : item.name.zh}
                        </div>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-vine)] bg-[var(--accent-vine)]/8 px-2.5 py-1 rounded-md">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{isZh ? item.certification.zh : item.certification.en}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                      {isZh ? item.features.zh : item.features.en}
                    </p>

                    <div className="rounded-xl bg-[var(--bg-paper)] border border-[var(--border-warm)] p-3 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-[var(--accent-glaze)]">
                        <Sparkles className="w-3.5 h-3.5 text-[var(--accent-amber)] shrink-0" />
                        <span>{isZh ? '琉璃文创建议搭配' : 'Glaze Craft Pairing'}</span>
                      </div>
                      <p className="text-xs font-medium text-[var(--ink-primary)] leading-snug">
                        {isZh ? item.glazePairing.zh : item.glazePairing.en}
                      </p>
                      <p className="text-[11px] text-[var(--ink-muted)] leading-snug">
                        {isZh ? item.storyNote.zh : item.storyNote.en}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--border-warm)]/80">
                    {item.relatedTermIds.map((tid) => {
                      const term = getTermById(tid);
                      return (
                        <button
                          key={tid}
                          type="button"
                          onClick={() => openTerm(tid)}
                          className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[var(--accent-glaze)]/10 text-[var(--accent-glaze)] hover:bg-[var(--accent-glaze)] hover:text-white transition-colors cursor-pointer"
                        >
                          {term ? (isZh ? term.zh : term.en) : tid}
                        </button>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="curatorial-rule" aria-hidden="true" />

        {/* ==================== 板块 3：“琉璃+农产品”跨界组合与 7 场直播真实转化看板 ==================== */}
        <div className="space-y-8">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-pomegranate)]">
              {isZh ? '实证数据看板 · 证据编号 B05 / B07 / B08 / B09' : 'EMPIRICAL LIVESTREAM DASHBOARD · B05–B09'}
            </span>
            <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
              {isZh ? '“琉璃 + 农产品”跨界组合与 7 场直播真实转化' : '"Glaze + Produce" Crossover & 7-Stream Empirical Data'}
            </h3>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              {isZh ? (
                <>
                  以一句可复述的 <TermInline termId="guanxi-xushi">关系叙事</TermInline>{' '}
                  ——“一颗葡萄带一件博山手工琉璃”连接田间风物与非遗匠艺。以下完整呈现 7–8 月 4 场宣传直播对照观察与
                  11 月 3 场售卖直播的平台后台实测记录，并严格保留学术证据边界。
                </>
              ) : (
                <>
                  Using a repeatable <TermInline termId="guanxi-xushi">Relational Narrative</TermInline>{' '}
                  to unite local fruit with handmade Boshan glaze, below are verified platform metrics from
                  4 Jul–Aug promo broadcasts and 3 November sales streams, alongside strict evidence boundaries.
                </>
              )}
            </p>
          </div>

          {/* 视觉双图：概念示意 + 实拍（匿名模式自动脱敏） */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 左图：概念视觉示意 */}
            <figure className="rounded-2xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-warm)] shadow-xs flex flex-col">
              <div className="relative aspect-[16/10] bg-[var(--bg-kiln)] overflow-hidden">
                <img
                  src="./images/concept-glaze-produce.png"
                  alt={
                    isZh
                      ? '博山手工琉璃与桓台特色农产品礼盒跨界组合概念视觉示意'
                      : 'Visual concept of handmade Boshan colored glaze paired with Huantai local produce'
                  }
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[var(--bg-kiln)]/85 text-[#F3D79B] text-[11px] font-semibold backdrop-blur-xs border border-white/15">
                  {isZh ? '概念视觉示意 · 非实拍' : 'Visual Concept · Illustrative'}
                </span>
              </div>
              <figcaption className="p-4 sm:p-5 text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                {isZh
                  ? '“琉璃 + 农产品”礼盒场景概念示意：让博山手工琉璃走出静态展柜进入日常果蔬消费场景，同时赋予桓台特色农产品可辨识的齐风文化附加值。'
                  : 'Illustrative gift-box pairing: bringing handmade Boshan glaze into everyday produce gifting while elevating Huantai specialty fruits with distinctive Qi cultural value.'}
              </figcaption>
            </figure>

            {/* 右图：8月11日合作社助农直播实拍（匿名模式自动脱敏） */}
            <figure className="rounded-2xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-warm)] shadow-xs flex flex-col">
              <div className="relative aspect-[16/10] bg-[#162830] overflow-hidden">
                {anonymousMode ? (
                  <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 sm:p-8 bg-gradient-to-br from-[#162830] to-[#1E3B46] text-[#F7F4EE] space-y-3">
                    <div className="w-12 h-12 rounded-full bg-white/10 border border-[#C58E43]/50 flex items-center justify-center text-[#F3D79B]">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div className="font-serif-editorial text-lg font-bold">
                      {isZh ? '评审匿名模式：已自动脱敏含校旗实拍' : 'Anonymous Review Mode: Institutional Flag Masked'}
                    </div>
                    <p className="text-xs sm:text-sm text-[#C7D4D9] max-w-md leading-relaxed">
                      {isZh
                        ? '原实拍照片（field-livestream.jpg）含实践团旗帜与高校标识，已按评审匿名要求隐藏图像。实证记录：2026 年 8 月 11 日在桓台泓基合作社现场展示琉璃小件与农产品组合并尝试英语推介，单场曝光 3.1 万、点赞 8,549、人均停留 1.7 分钟（证据 B05/B09）。'
                        : 'Original field photo contains team banner identifiers and is masked for blind review. Verified log: Aug 11, 2026 on-site livestream at Hongji Co-op pairing glaze charms with local produce and English pitch—31K exposure, 8,549 likes, 1.7 min avg stay (B05/B09).'}
                    </p>
                  </div>
                ) : (
                  <>
                    <img
                      src="./images/field-livestream.jpg"
                      alt={
                        isZh
                          ? '实践团在桓台泓基农业专业合作社开展琉璃与农产品助农直播实拍'
                          : 'Field photo of the student team conducting the glaze-and-produce livestream at Hongji Cooperative'
                      }
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--accent-pomegranate)]/90 text-white text-[11px] font-semibold">
                      <Radio className="w-3 h-3" />
                      {isZh ? '2026.08.11 合作社直播实拍 · B05' : 'Aug 11, 2026 On-Site Photo · B05'}
                    </span>
                  </>
                )}
              </div>
              <figcaption className="p-4 sm:p-5 text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                {anonymousMode
                  ? isZh
                    ? '【评审脱敏图注】调研团队在合作社田间开展助农直播，结合农业主题琉璃摆件推介本地特色果蔬并开展双语尝试。'
                    : '[Anonymized Caption] Fieldwork team conducting an on-site co-op livestream introducing local produce paired with glaze ornaments in Chinese and English.'
                  : isZh
                    ? '2026 年 8 月 11 日，团队在桓台泓基农业专业合作社开展助农直播，现场展示琉璃农产品摆件与特色果蔬并尝试英语推介。'
                    : 'On August 11, 2026, the team conducted an on-site livestream at Huantai Hongji Co-op showcasing glaze produce ornaments alongside local fruit with English commentary.'}
              </figcaption>
            </figure>
          </div>

          {/* 7 场直播数据对比图 + 11 月转化高亮卡 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* 左侧 7 列：7–8 月 4 场宣传直播交互对比条形图 */}
            <div className="lg:col-span-7 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-warm)] p-6 space-y-5 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="font-serif-editorial text-lg font-bold text-[var(--ink-primary)] flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-[var(--accent-glaze)]" />
                    {isZh ? '7–8 月 4 场宣传直播对照观察' : '4 Jul–Aug Promo Streams Comparison'}
                  </h4>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                    {isZh ? chartConfig.labelZh : chartConfig.labelEn}
                  </p>
                </div>

                {/* 指标切换按钮 */}
                <div className="inline-flex rounded-lg bg-[var(--bg-paper)] p-1 border border-[var(--border-warm)] self-start">
                  {(
                    [
                      { id: 'exposure', zh: '曝光量', en: 'Exposure' },
                      { id: 'likes', zh: '点赞数', en: 'Likes' },
                      { id: 'stay', zh: '停留时长', en: 'Stay' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setChartMetric(m.id)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                        chartMetric === m.id
                          ? 'bg-[var(--accent-glaze)] text-white'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {isZh ? m.zh : m.en}
                    </button>
                  ))}
                </div>
              </div>

              {/* 纯 CSS/SVG 条形对比 */}
              <div className="space-y-4 pt-1">
                {promoSessions.map((session) => {
                  const val = chartConfig.getValue(session);
                  const pct = Math.max(4, Math.min(100, Math.round((val / chartConfig.max) * 100)));
                  const isGlazePhase = session.phase === 'promo-glaze';
                  return (
                    <div key={session.id} className="space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-[var(--ink-primary)] tabular-nums">
                            {isZh ? session.dateLabel.zh : session.dateLabel.en}
                          </span>
                          <span
                            className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
                              isGlazePhase
                                ? 'bg-[var(--accent-pomegranate)]/12 text-[var(--accent-pomegranate)]'
                                : 'bg-black/6 text-[var(--ink-muted)]'
                            }`}
                          >
                            {isZh ? session.phaseLabel.zh : session.phaseLabel.en}
                          </span>
                        </div>
                        <span className="font-bold tabular-nums text-[var(--ink-primary)]">
                          {chartConfig.getDisplay(session)}
                        </span>
                      </div>

                      <div className="h-3.5 w-full rounded-full bg-[var(--bg-paper)] border border-[var(--border-warm)]/70 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${pct}%`,
                            background: isGlazePhase
                              ? 'linear-gradient(90deg, #1E4D5C 0%, #B84A39 100%)'
                              : '#9AA8AE',
                          }}
                        />
                      </div>

                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[var(--ink-muted)] tabular-nums">
                        <span>{isZh ? `进房 ${session.viewsText.zh}` : session.viewsText.en}</span>
                        <span>
                          {isZh
                            ? `评论 ${session.commentsText} / 点赞 ${session.likesText} / 分享 ${session.sharesText}`
                            : `Comments ${session.commentsText} / Likes ${session.likesText} / Shares ${session.sharesText}`}
                        </span>
                        <span>
                          {isZh ? `新增粉丝 +${session.newFollowers}` : `+${session.newFollowers} followers`}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 图例说明 */}
              <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[var(--border-warm)] text-xs text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-2.5 rounded-xs bg-[#9AA8AE]" />
                  {isZh ? '7.28 / 8.2 纯农产基线（未加琉璃）' : 'Jul 28 & Aug 2 Produce-Only Baseline'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="w-3 h-2.5 rounded-xs"
                    style={{ background: 'linear-gradient(90deg, #1E4D5C, #B84A39)' }}
                  />
                  {isZh ? '8.11 / 8.21 加入琉璃与农产品组合' : 'Aug 11 & Aug 21 Glaze + Produce Showcase'}
                </span>
              </div>
            </div>

            {/* 右侧 5 列：11 月 3 场售卖直播破零转化看板 */}
            <div className="lg:col-span-5 rounded-2xl bg-[var(--bg-kiln)] text-[var(--ink-light)] border border-[var(--border-kiln)] p-6 flex flex-col justify-between gap-5 shadow-lg glaze-refraction-bg">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--accent-pomegranate)] text-white">
                    {isZh ? '11 月 3 场售卖直播合计' : 'Nov 2026 · 3 Sales Streams'}
                  </span>
                  <span className="text-xs text-[var(--accent-amber)] tabular-nums font-medium">
                    {isZh ? '证据 B09' : 'Evidence B09'}
                  </span>
                </div>

                <div>
                  <div className="text-xs text-[var(--ink-light-muted)]">
                    {isZh ? '首次挂品组合推介 · 累计成交' : 'First Bundled Cart Conversion · Orders'}
                  </div>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-serif-editorial text-5xl font-bold tabular-nums text-[#F3D79B]">
                      {LIVESTREAM_SUMMARY.novOrders}
                    </span>
                    <span className="text-lg font-medium text-white">
                      {isZh ? '单（首次破零转化）' : 'Orders (First Conversion)'}
                    </span>
                  </div>
                </div>

                {/* 核心指标 2x2 格 */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white/8 border border-white/10 p-3.5">
                    <div className="text-[11px] text-[var(--ink-light-muted)]">
                      {isZh ? '合计曝光' : 'Total Exposure'}
                    </div>
                    <div className="font-serif-editorial text-xl font-bold tabular-nums text-white mt-0.5">
                      {isZh ? LIVESTREAM_SUMMARY.novExposure.zh : LIVESTREAM_SUMMARY.novExposure.en}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white/8 border border-white/10 p-3.5">
                    <div className="text-[11px] text-[var(--ink-light-muted)]">
                      {isZh ? '观看人次 / 人数' : 'Views / Viewers'}
                    </div>
                    <div className="font-serif-editorial text-lg font-bold tabular-nums text-white mt-0.5">
                      {isZh ? '1.07万 / 9,240' : '10.7K / 9,240'}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white/8 border border-white/10 p-3.5">
                    <div className="text-[11px] text-[var(--ink-light-muted)]">
                      {isZh ? '人均停留 / 最高在线' : 'Avg Stay / Peak'}
                    </div>
                    <div className="font-serif-editorial text-lg font-bold tabular-nums text-white mt-0.5">
                      {isZh
                        ? `${LIVESTREAM_SUMMARY.novAvgStay.zh} / ${LIVESTREAM_SUMMARY.novPeakOnline}人`
                        : `${LIVESTREAM_SUMMARY.novAvgStay.en} / ${LIVESTREAM_SUMMARY.novPeakOnline}`}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white/8 border border-white/10 p-3.5">
                    <div className="text-[11px] text-[var(--ink-light-muted)]">
                      {isZh ? '新增粉丝' : 'New Followers'}
                    </div>
                    <div className="font-serif-editorial text-xl font-bold tabular-nums text-[#8FD4A9] mt-0.5">
                      +{LIVESTREAM_SUMMARY.novNewFollowers}
                    </div>
                  </div>
                </div>

                {/* 互动率明细 */}
                <div className="rounded-xl bg-white/6 border border-white/10 p-3.5 flex flex-wrap justify-between gap-2 text-xs tabular-nums">
                  <span>
                    {isZh ? '评论率 ' : 'Comments '}
                    <strong className="text-[#F3D79B]">{LIVESTREAM_SUMMARY.novRates.commentRate}</strong>
                  </span>
                  <span>
                    {isZh ? '点赞率 ' : 'Likes '}
                    <strong className="text-[#F3D79B]">{LIVESTREAM_SUMMARY.novRates.likeRate}</strong>
                  </span>
                  <span>
                    {isZh ? '分享率 ' : 'Shares '}
                    <strong className="text-[#F3D79B]">{LIVESTREAM_SUMMARY.novRates.shareRate}</strong>
                  </span>
                </div>
              </div>

              {novSalesSession && (
                <p className="text-xs text-[var(--ink-light-muted)] leading-relaxed border-t border-white/12 pt-3">
                  {isZh ? novSalesSession.note.zh : novSalesSession.note.en}
                </p>
              )}
            </div>
          </div>

          {/* 跨文化真实反馈双卡（美国学生购买“小西红柿+琉璃”惊喜评价 + 外方模式评阅） */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-warm)] p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-pomegranate)]">
                  <MessageSquareQuote className="w-4 h-4" />
                  {isZh ? '跨文化购后真实评价' : 'Cross-Cultural Buyer Feedback'}
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[var(--bg-paper)] border border-[var(--border-warm)] text-[var(--ink-muted)] tabular-nums">
                  {CROSS_CULTURAL_FEEDBACK.buyerFeedback.evidenceCode}
                </span>
              </div>
              <div className="font-serif-editorial text-lg font-bold text-[var(--ink-primary)]">
                {isZh
                  ? CROSS_CULTURAL_FEEDBACK.buyerFeedback.product.zh
                  : CROSS_CULTURAL_FEEDBACK.buyerFeedback.product.en}
              </div>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                {isZh
                  ? CROSS_CULTURAL_FEEDBACK.buyerFeedback.summary.zh
                  : CROSS_CULTURAL_FEEDBACK.buyerFeedback.summary.en}
              </p>
              <div className="text-xs text-[var(--ink-muted)] pt-1">
                — {isZh
                  ? CROSS_CULTURAL_FEEDBACK.buyerFeedback.respondent.zh
                  : CROSS_CULTURAL_FEEDBACK.buyerFeedback.respondent.en}
              </div>
            </div>

            <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-warm)] p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-glaze)]">
                  <Globe2 className="w-4 h-4" />
                  {isZh ? '海外读者模式评阅反馈' : 'Overseas Model Review Feedback'}
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[var(--bg-paper)] border border-[var(--border-warm)] text-[var(--ink-muted)] tabular-nums">
                  {CROSS_CULTURAL_FEEDBACK.overseasReview.evidenceCode}
                </span>
              </div>
              <div className="font-serif-editorial text-lg font-bold text-[var(--ink-primary)]">
                {isZh
                  ? CROSS_CULTURAL_FEEDBACK.overseasReview.authorRole.zh
                  : CROSS_CULTURAL_FEEDBACK.overseasReview.authorRole.en}
              </div>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                {isZh
                  ? CROSS_CULTURAL_FEEDBACK.overseasReview.summary.zh
                  : CROSS_CULTURAL_FEEDBACK.overseasReview.summary.en}
              </p>
              <div className="text-xs text-[var(--ink-muted)] pt-1">
                — {isZh
                  ? CROSS_CULTURAL_FEEDBACK.overseasReview.reviewers.zh
                  : CROSS_CULTURAL_FEEDBACK.overseasReview.reviewers.en}
              </div>
            </div>
          </div>

          {/* 醒目学术证据边界声明 */}
          <div
            role="note"
            aria-label={isZh ? '学术证据边界声明' : 'Academic Evidence Boundaries'}
            className="rounded-2xl bg-[#FDF9F1] border-2 border-[var(--accent-amber)]/55 p-6 space-y-3"
          >
            <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-[#8A5A14]">
              <AlertTriangle className="w-5 h-5 text-[var(--accent-amber)] shrink-0" />
              <span>
                {isZh
                  ? '严谨学术证据边界声明（拒绝夸大因果与样本外推）'
                  : 'Academic Evidence Boundaries (Strict Non-Exaggeration Statement)'}
              </span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
              {EVIDENCE_BOUNDARIES.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent-amber)] shrink-0" />
                  <span>{isZh ? item.zh : item.en}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgricultureSection;
