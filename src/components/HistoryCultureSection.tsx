import React, { useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
  Compass,
  Landmark,
  MapPin,
  Quote,
  Scale,
  Sparkles,
  Factory,
  Hand,
} from 'lucide-react';
import { useExhibition } from '../context/ExhibitionContext';
import {
  HANDMADE_VS_MACHINE,
  QI_CULTURE_SITES,
  SONGMIAO_INTERVIEW,
} from '../data/exhibitionData';
import { TermInline } from './TermInline';

export const HistoryCultureSection: React.FC = () => {
  const { lang } = useExhibition();
  const [selectedCompareId, setSelectedCompareId] = useState<string>(
    HANDMADE_VS_MACHINE[0].id,
  );

  const activeCompare =
    HANDMADE_VS_MACHINE.find((item) => item.id === selectedCompareId) ??
    HANDMADE_VS_MACHINE[0];

  return (
    <section
      id="history"
      aria-labelledby="history-heading"
      className="paper-grain-bg text-[#1D2428] py-16 sm:py-22 border-b border-[#E3DCCF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 展厅章回头部 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E3DCCF]">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="chapter-seal" aria-hidden="true">
                壹
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B84A39]">
                {lang === 'zh'
                  ? '第一展厅 · HALL 01 · HISTORY & HERITAGE'
                  : 'HALL 01 · HISTORY & CULTURAL HERITAGE'}
              </span>
            </div>
            <h2
              id="history-heading"
              className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[#122027] leading-tight"
            >
              {lang === 'zh'
                ? '博山琉璃的历史与文化'
                : 'History & Cultural Lineage of Boshan Colored Glaze'}
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-[#4A555C] leading-relaxed">
              {lang === 'zh' ? (
                <>
                  淄博为齐国故都、聊斋故里、陶琉之乡，
                  <TermInline termId="qi-culture">齐文化</TermInline>
                  在此绵延两千余年，孕育了开放包容、务实尚功的地域精神，也滋养出炉火不熄的
                  <TermInline termId="boshan-liuli">博山琉璃</TermInline>
                  技艺。从《淄博年鉴》典籍考据、博物馆志愿守护到颜神古镇深度访谈，本展厅梳理博山陶琉如何从千年遗产走向当代
                  <TermInline termId="huotai-chuancheng">活态传承</TermInline>
                  与
                  <TermInline termId="shengchanxing-baohu">生产性保护</TermInline>
                  。
                </>
              ) : (
                <>
                  As the ancient capital of Qi and a historic center of ceramics and glass, Zibo has nurtured over two millennia of{' '}
                  <TermInline termId="qi-culture">Qi Culture</TermInline> alongside the living artistry of{' '}
                  <TermInline termId="boshan-liuli">Boshan Colored Glaze</TermInline>. Tracing local yearbooks, museum stewardship, and kiln-town interviews, this hall examines how craft evolves toward{' '}
                  <TermInline termId="huotai-chuancheng">Living Inheritance</TermInline> and{' '}
                  <TermInline termId="shengchanxing-baohu">Productive Safeguarding</TermInline>.
                </>
              )}
            </p>
          </div>

          <div className="shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FFFDF9] border border-[#E3DCCF] text-xs text-[#4A555C] self-start md:self-end">
            <BookMarked className="w-4 h-4 text-[#1E4D5C]" aria-hidden="true" />
            <span>
              {lang === 'zh'
                ? '提示：文中虚线下划线词条均可点击展开双语详卡'
                : 'Tip: Click any dotted term to open its bilingual card'}
            </span>
          </div>
        </div>

        {/* 板块一：齐国故都与博山千年陶琉文化长卷 */}
        <div className="mt-10 sm:mt-12">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2.5">
              <Landmark className="w-5 h-5 text-[#1E4D5C]" aria-hidden="true" />
              <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#122027]">
                {lang === 'zh'
                  ? '齐风文脉与博山陶琉田野长卷'
                  : 'Qi Cultural Sites & Boshan Glaze Scroll'}
              </h3>
            </div>
            <span className="hidden sm:inline-block text-xs text-[#6E7880] tabular-nums">
              {lang === 'zh' ? '2026年8月8日 — 8月10日 实地考据' : 'Fieldwork Aug 8–10, 2026'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {QI_CULTURE_SITES.map((site, index) => (
              <article
                key={site.id}
                className="relative rounded-2xl bg-[#FFFDF9] border border-[#E3DCCF] hover:border-[#1E4D5C]/45 p-5 sm:p-6 shadow-[0_4px_20px_rgba(18,32,39,0.04)] hover:shadow-[0_10px_28px_rgba(18,32,39,0.08)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="tabular-nums font-serif-editorial text-xs font-bold px-2 py-0.5 rounded bg-[#122027] text-[#E5BE7C]">
                        0{index + 1}
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#1E4D5C]/10 text-[#1E4D5C]">
                        {site.tag[lang]}
                      </span>
                    </div>
                    <span className="tabular-nums text-xs text-[#6E7880]">
                      {site.date}
                    </span>
                  </div>

                  <h4 className="font-serif-editorial text-lg font-bold text-[#122027] leading-snug">
                    {site.name[lang]}
                  </h4>

                  <p className="mt-2.5 text-sm text-[#4A555C] leading-relaxed">
                    {site.summary[lang]}
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-[#EFE9DC] space-y-2.5">
                  <div className="flex items-start gap-2 text-xs text-[#1E4D5C] font-medium">
                    <Compass className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#B84A39]" aria-hidden="true" />
                    <span>{site.highlight[lang]}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                    <span className="text-[#6E7880]">
                      {lang === 'zh' ? '关联词条：' : 'Related Terms:'}
                    </span>
                    {site.relatedTermIds.map((termId) => (
                      <TermInline key={termId} termId={termId} />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="curatorial-rule my-12 sm:my-14" aria-hidden="true" />

        {/* 板块二：“石榴王”第二代非遗传承人宋苗深度访谈专题 */}
        <div className="rounded-2xl bg-[#FFFDF9] border border-[#E3DCCF] shadow-[0_12px_36px_rgba(18,32,39,0.06)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* 左侧真实访谈现场照片 */}
            <div className="lg:col-span-5 relative bg-[#122027] min-h-[280px] sm:min-h-[340px] flex flex-col">
              <div className="relative flex-1 overflow-hidden">
                <img
                  src={SONGMIAO_INTERVIEW.image}
                  alt={
                    lang === 'zh'
                      ? '实践团在颜神古镇深度访谈博山琉璃“石榴王”第二代非遗传承人宋苗'
                      : 'Fieldwork interview with Song Miao, second-generation inheritor of Pomegranate King Boshan Colored Glaze at Yanshen Ancient Town'
                  }
                  className="w-full h-full object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#122027]/85 via-transparent to-[#122027]/20"
                  aria-hidden="true"
                />
                <span className="absolute top-3.5 left-3.5 seal-stamp px-2.5 py-1 text-[11px]">
                  {lang === 'zh' ? '田野实拍 · 深度访谈' : 'FIELD PHOTO · INTERVIEW'}
                </span>
                <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded bg-[#122027]/75 backdrop-blur-sm border border-[#C58E43]/35 text-[11px] font-mono text-[#E5BE7C]">
                  {SONGMIAO_INTERVIEW.evidenceCode}
                </span>
              </div>
              <div className="px-5 py-3.5 bg-[#122027] text-[#D6DFE3] flex flex-wrap items-center justify-between gap-2 text-xs border-t border-[#C58E43]/20">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C58E43]" aria-hidden="true" />
                  <span>{SONGMIAO_INTERVIEW.location[lang]}</span>
                </span>
                <span className="tabular-nums text-[#A9BCC4]">
                  {SONGMIAO_INTERVIEW.date}
                </span>
              </div>
            </div>

            {/* 右侧深度访谈正文与金句 */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  <span className="seal-stamp-outline px-2 py-0.5 text-[11px]">
                    {lang === 'zh' ? '非遗传承人专访' : 'INHERITOR DIALOGUE'}
                  </span>
                  <span className="text-xs text-[#6E7880]">
                    <TermInline termId="yanshen-guzhen" /> ·{' '}
                    <TermInline termId="shiliuwang" />
                  </span>
                </div>

                <h3 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#122027]">
                  {SONGMIAO_INTERVIEW.name[lang]}
                  <span className="block sm:inline sm:ml-3 text-sm sm:text-base font-normal text-[#B84A39] mt-1 sm:mt-0">
                    {SONGMIAO_INTERVIEW.title[lang]}
                  </span>
                </h3>

                {/* 核心金句引文块 */}
                <blockquote className="mt-5 relative rounded-xl bg-[#F7F4EE] border-l-4 border-[#B84A39] p-4 sm:p-5">
                  <Quote
                    className="w-6 h-6 text-[#B84A39]/25 absolute top-3 right-3"
                    aria-hidden="true"
                  />
                  <p className="font-serif-editorial text-base sm:text-lg text-[#122027] leading-relaxed font-medium pr-6">
                    {SONGMIAO_INTERVIEW.coreQuote[lang]}
                  </p>
                  <footer className="mt-2 text-xs text-[#6E7880]">
                    — {SONGMIAO_INTERVIEW.name[lang]} · {SONGMIAO_INTERVIEW.date}
                  </footer>
                </blockquote>

                {/* 青年学艺流失与守窑坚守 */}
                <div className="mt-5 space-y-3 text-sm text-[#4A555C] leading-relaxed">
                  <p>{SONGMIAO_INTERVIEW.youthChallengeNote[lang]}</p>
                  <p>{SONGMIAO_INTERVIEW.innovationInsight[lang]}</p>
                </div>
              </div>

              {/* 传承人对“琉璃+农业”跨界构想的直接肯定 */}
              <div className="mt-6 rounded-xl bg-[#1E4D5C]/6 border border-[#1E4D5C]/20 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1E4D5C] mb-1.5">
                  <Sparkles className="w-4 h-4 text-[#C58E43]" aria-hidden="true" />
                  <span>
                    {lang === 'zh'
                      ? '传承人对“琉璃 + 农业”跨界融合的原话回应'
                      : 'Master Song Miao on the "Glaze + Agriculture" Concept'}
                  </span>
                </div>
                <p className="text-sm text-[#1D2428] italic leading-relaxed">
                  {SONGMIAO_INTERVIEW.agriEndorsementQuote[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="curatorial-rule my-12 sm:my-14" aria-hidden="true" />

        {/* 板块三：互动对照台 —— 如何辨别手工琉璃与机制玻璃 */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1E4D5C] mb-2">
                <Scale className="w-4 h-4 text-[#B84A39]" aria-hidden="true" />
                <span>
                  {lang === 'zh'
                    ? '互动辨识展台 · INTERACTIVE COMPARISON'
                    : 'INTERACTIVE COMPARISON DESK'}
                </span>
              </div>
              <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#122027]">
                {lang === 'zh'
                  ? '如何辨别手工琉璃与机制玻璃？'
                  : 'How to Distinguish Handmade Glaze from Machine-Molded Glass'}
              </h3>
              <p className="mt-2 text-sm text-[#4A555C] max-w-2xl">
                {lang === 'zh' ? (
                  <>
                    破解非遗传播“看不懂”的第一道门槛，在于用
                    <TermInline termId="duibi-xushi">对比叙事</TermInline>
                    呈现
                    <TermInline termId="shougong-dujian">手工独件</TermInline>
                    与流水线复制品的本质差异。点击切换下列四个维度对照观察：
                  </>
                ) : (
                  <>
                    Overcoming the &ldquo;cannot see the value&rdquo; barrier starts with{' '}
                    <TermInline termId="duibi-xushi">Contrastive Narrative</TermInline>{' '}
                    that highlights the difference between{' '}
                    <TermInline termId="shougong-dujian">One-of-a-Kind Handcraft</TermInline>{' '}
                    and factory-molded glass. Switch dimensions below to compare:
                  </>
                )}
              </p>
            </div>
          </div>

          {/* 维度切换选项卡 */}
          <div
            role="tablist"
            aria-label={
              lang === 'zh'
                ? '手工琉璃与机制玻璃辨别维度'
                : 'Comparison dimensions for handmade vs machine glass'
            }
            className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-6"
          >
            {HANDMADE_VS_MACHINE.map((item, idx) => {
              const isSelected = item.id === activeCompare.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCompareId(item.id)}
                  className={`text-left px-4 py-3 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#122027] text-[#FFFDF9] border-[#C58E43] shadow-[0_8px_20px_rgba(18,32,39,0.18)]'
                      : 'bg-[#FFFDF9] text-[#1D2428] border-[#E3DCCF] hover:border-[#1E4D5C]/50 hover:bg-[#F3EFE6]'
                  }`}
                >
                  <span
                    className={`block tabular-nums text-[11px] font-semibold mb-1 ${
                      isSelected ? 'text-[#E5BE7C]' : 'text-[#B84A39]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="font-serif-editorial text-sm font-bold leading-snug block">
                    {item.dimension[lang]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 双栏对照卡片 */}
          <div
            role="tabpanel"
            className="rounded-2xl bg-[#FFFDF9] border border-[#E3DCCF] overflow-hidden shadow-[0_8px_28px_rgba(18,32,39,0.05)]"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E3DCCF]">
              {/* 手工琉璃栏 */}
              <div className="p-6 sm:p-7 bg-gradient-to-br from-[#FFFDF9] to-[#F7F1E4]/65">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-2 font-serif-editorial text-base sm:text-lg font-bold text-[#1E4D5C]">
                    <span className="w-8 h-8 rounded-lg bg-[#1E4D5C] text-[#FFFDF9] inline-flex items-center justify-center">
                      <Hand className="w-4 h-4" aria-hidden="true" />
                    </span>
                    {lang === 'zh'
                      ? '博山手工琉璃 · 匠心独件'
                      : 'Handmade Boshan Glaze'}
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#B84A39]/12 text-[#B84A39]">
                    {lang === 'zh' ? '形态各异' : 'Unique'}
                  </span>
                </div>
                <p className="text-sm sm:text-[15px] text-[#1D2428] leading-relaxed">
                  {activeCompare.handmade[lang]}
                </p>
              </div>

              {/* 机制玻璃栏 */}
              <div className="p-6 sm:p-7 bg-[#F7F4EE]/50">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-2 font-serif-editorial text-base sm:text-lg font-bold text-[#4A555C]">
                    <span className="w-8 h-8 rounded-lg bg-[#5A676E] text-[#FFFDF9] inline-flex items-center justify-center">
                      <Factory className="w-4 h-4" aria-hidden="true" />
                    </span>
                    {lang === 'zh'
                      ? '工业机制玻璃 · 标准复制'
                      : 'Machine-Molded Glass'}
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#5A676E]/15 text-[#4A555C]">
                    {lang === 'zh' ? '形态一致' : 'Uniform'}
                  </span>
                </div>
                <p className="text-sm sm:text-[15px] text-[#4A555C] leading-relaxed">
                  {activeCompare.machine[lang]}
                </p>
              </div>
            </div>

            {/* 策展解说提示条 */}
            <div className="px-6 py-4 bg-[#122027] text-[#F3EFE7] flex items-start gap-3">
              <CheckCircle2
                className="w-4 h-4 text-[#E5BE7C] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-xs sm:text-sm text-[#DCE5E9] leading-relaxed">
                <span className="font-semibold text-[#E5BE7C] mr-1.5">
                  {lang === 'zh' ? '策展与直播转译提示：' : 'Curatorial & Livestream Tip:'}
                </span>
                {activeCompare.curatorTip[lang]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HistoryCultureSection;
