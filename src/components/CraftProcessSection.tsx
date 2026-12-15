import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  Hammer,
  Sparkles,
  Thermometer,
} from 'lucide-react';
import { useExhibition } from '../context/ExhibitionContext';
import {
  CHUNYU_WORKSHOP_EXPERIENCE,
  CRAFT_STEPS,
} from '../data/exhibitionData';
import { TermInline } from './TermInline';

// 为 6 步工序配置视觉温度热度占比（仅用于热力曲线条展示）
const STEP_HEAT_LEVELS: Record<string, { percent: number; barColor: string }> = {
  batching: { percent: 18, barColor: '#3F6A4E' },
  melting: { percent: 100, barColor: '#B84A39' },
  shaping: { percent: 84, barColor: '#D46B38' },
  vigil: { percent: 72, barColor: '#C58E43' },
  annealing: { percent: 48, barColor: '#A67C3E' },
  finishing: { percent: 22, barColor: '#1E4D5C' },
};

// 为 5 款春雨琉璃农业主题挂件提供精致的纯 SVG 琉璃轮廓图标（零外链）
const PendantGlyph: React.FC<{ id: string; color: string }> = ({ id, color }) => {
  switch (id) {
    case 'persimmon':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
          <circle cx="24" cy="27" r="13" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="2" />
          <ellipse cx="24" cy="27" rx="7" ry="12" fill="none" stroke={color} strokeWidth="1.4" strokeOpacity="0.6" />
          <path d="M18 15c2-3 10-3 12 0-2 2-10 2-12 0Z" fill="#3F6A4E" />
          <path d="M24 10v5" stroke="#3F6A4E" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'grape':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
          <path d="M24 9c2 0 4 2 4 4" fill="none" stroke="#3F6A4E" strokeWidth="2" strokeLinecap="round" />
          <circle cx="19" cy="19" r="4.2" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="1.8" />
          <circle cx="29" cy="19" r="4.2" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="1.8" />
          <circle cx="24" cy="25" r="4.4" fill={color} fillOpacity="0.38" stroke={color} strokeWidth="1.8" />
          <circle cx="17" cy="27" r="4" fill={color} fillOpacity="0.26" stroke={color} strokeWidth="1.8" />
          <circle cx="31" cy="27" r="4" fill={color} fillOpacity="0.26" stroke={color} strokeWidth="1.8" />
          <circle cx="24" cy="34" r="4.2" fill={color} fillOpacity="0.45" stroke={color} strokeWidth="1.8" />
        </svg>
      );
    case 'gourd':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
          <path d="M24 9c1 2 1 3 0 5" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="19" r="6" fill={color} fillOpacity="0.24" stroke={color} strokeWidth="2" />
          <circle cx="24" cy="31" r="9" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="2" />
          <path d="M21 24h6" stroke="#E5BE7C" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'cucumber':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
          <path
            d="M15 35c5-12 12-19 19-22 3-1 5 1 4 4-3 9-10 17-19 22-3 1-5-1-4-4Z"
            fill={color}
            fillOpacity="0.28"
            stroke={color}
            strokeWidth="2"
          />
          <circle cx="22" cy="26" r="1.2" fill="#E5BE7C" />
          <circle cx="27" cy="21" r="1.2" fill="#E5BE7C" />
          <circle cx="19" cy="31" r="1.2" fill="#E5BE7C" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
          <path d="M26 11c2-2 5-2 6 0" fill="none" stroke="#3F6A4E" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M28 14c4 3 4 11-1 18-4 5-9 7-13 6 4-3 7-7 8-12 1-5 2-9 6-12Z"
            fill={color}
            fillOpacity="0.34"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

export const CraftProcessSection: React.FC = () => {
  const { lang, scrollToSection } = useExhibition();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const activeStep = CRAFT_STEPS[activeIndex] ?? CRAFT_STEPS[0];
  const heatMeta = STEP_HEAT_LEVELS[activeStep.id] ?? {
    percent: 50,
    barColor: '#C58E43',
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? CRAFT_STEPS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= CRAFT_STEPS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="craft"
      aria-labelledby="craft-heading"
      className="relative bg-[#122027] text-[#F3EFE7] py-16 sm:py-22 border-b border-[#C58E43]/25 overflow-hidden"
    >
      {/* 深窑炉火微光背景 */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[340px] opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(197,142,67,0.55) 0%, rgba(184,74,57,0.22) 48%, transparent 74%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 展厅章回头部 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#C58E43]/22">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="chapter-seal" aria-hidden="true">
                贰
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5BE7C]">
                {lang === 'zh'
                  ? '第二展厅 · HALL 02 · HANDCRAFTED PROCESS'
                  : 'HALL 02 · HANDCRAFTED GLASSMAKING PROCESS'}
              </span>
            </div>
            <h2
              id="craft-heading"
              className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[#FFFDF9] leading-tight"
            >
              {lang === 'zh'
                ? '手工琉璃制作过程'
                : 'Inside the Kiln: Six Stages of Handcrafted Colored Glaze'}
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-[#CBD6DA] leading-relaxed">
              {lang === 'zh' ? (
                <>
                  手工琉璃的价值绝不止于成品光彩，更凝结在千度炉火与严苛退火之间的时间与失败率。通过
                  <TermInline variant="dark" termId="guocheng-xushi">
                    过程叙事
                  </TermInline>
                  拆解六大核心工序，直观呈现匠人对
                  <TermInline variant="dark" termId="liaoxing">
                    料性
                  </TermInline>
                  、
                  <TermInline variant="dark" termId="huohou">
                    火候
                  </TermInline>
                  与
                  <TermInline variant="dark" termId="tuihuo">
                    退火
                  </TermInline>
                  的精准拿捏。
                </>
              ) : (
                <>
                  The worth of handcrafted glaze lies not only in its finished brilliance, but in the hours and fracture risks hidden inside the kiln. Through{' '}
                  <TermInline variant="dark" termId="guocheng-xushi">
                    Process Narrative
                  </TermInline>
                  , step through all six stages to see how masters balance{' '}
                  <TermInline variant="dark" termId="liaoxing">
                    Glass Formulation
                  </TermInline>
                  ,{' '}
                  <TermInline variant="dark" termId="huohou">
                    Kiln Fire Control
                  </TermInline>
                  , and{' '}
                  <TermInline variant="dark" termId="tuihuo">
                    Annealing
                  </TermInline>
                  .
                </>
              )}
            </p>
          </div>

          {/* 快捷步进控制器 */}
          <div className="flex items-center gap-2 self-start md:self-end">
            <span className="tabular-nums text-xs text-[#A9BCC4] mr-1">
              {lang === 'zh'
                ? `当前工序 ${activeStep.stepNumber} / ${CRAFT_STEPS.length}`
                : `Stage ${activeStep.stepNumber} / ${CRAFT_STEPS.length}`}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={lang === 'zh' ? '上一道工序' : 'Previous craft step'}
              className="w-9 h-9 rounded-lg bg-[#1A2D36] hover:bg-[#243E4A] border border-[#C58E43]/30 text-[#F3EFE7] inline-flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={lang === 'zh' ? '下一道工序' : 'Next craft step'}
              className="w-9 h-9 rounded-lg bg-[#1A2D36] hover:bg-[#243E4A] border border-[#C58E43]/30 text-[#F3EFE7] inline-flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 板块一：6 步可交互工序沙盘 */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
          {/* 左侧：6 步可点击工序导览与进度连线 */}
          <div
            role="tablist"
            aria-label={
              lang === 'zh'
                ? '手工琉璃六步制作工序导航'
                : 'Six-stage handcrafted glaze process navigation'
            }
            className="lg:col-span-5 relative flex flex-col gap-2.5"
          >
            {/* 垂直连线（桌面端） */}
            <div
              className="hidden sm:block absolute left-[27px] top-7 bottom-7 w-[2px] bg-gradient-to-b from-[#1E4D5C] via-[#C58E43]/55 to-[#1E4D5C]/35 pointer-events-none"
              aria-hidden="true"
            />

            {CRAFT_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative z-10 w-full text-left rounded-xl p-3.5 sm:p-4 border transition-all cursor-pointer flex items-center gap-3.5 ${
                    isActive
                      ? 'bg-[#1A2D36] border-[#C58E43] shadow-[0_10px_28px_rgba(0,0,0,0.32)]'
                      : 'bg-[#15252D]/80 border-white/8 hover:border-[#C58E43]/35 hover:bg-[#1A2D36]/70'
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-full shrink-0 tabular-nums font-serif-editorial text-sm font-bold inline-flex items-center justify-center border transition-colors ${
                      isActive
                        ? 'bg-[#B84A39] text-[#FFFDF9] border-[#E5BE7C]'
                        : isCompleted
                          ? 'bg-[#1E4D5C] text-[#F6DCAA] border-[#C58E43]/50'
                          : 'bg-[#122027] text-[#9BB0B8] border-white/15'
                    }`}
                  >
                    0{step.stepNumber}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-serif-editorial text-sm sm:text-base font-bold truncate ${
                          isActive ? 'text-[#FFFDF9]' : 'text-[#D6DFE3]'
                        }`}
                      >
                        {step.title[lang]}
                      </span>
                      {isActive && (
                        <Flame
                          className="w-4 h-4 text-[#E5BE7C] shrink-0 animate-kiln-pulse"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <span className="block text-xs text-[#9BB0B8] mt-0.5 truncate">
                      {step.temperature[lang]} · {step.durationHint[lang]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 右侧：当前工序沉浸式展台 */}
          <div
            role="tabpanel"
            className="lg:col-span-7 rounded-2xl bg-[#1A2D36] border border-[#C58E43]/30 shadow-[0_20px_50px_rgba(5,12,16,0.45)] overflow-hidden"
          >
            {/* 展台顶栏：温区与节奏 */}
            <div className="px-6 py-5 bg-gradient-to-r from-[#1E343F] via-[#1A2D36] to-[#1A2D36] border-b border-[#C58E43]/20">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="tabular-nums font-serif-editorial text-3xl font-bold text-[#E5BE7C]/90 leading-none">
                    0{activeStep.stepNumber}
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#9BB0B8]">
                      {lang === 'zh'
                        ? `工艺步骤 ${activeStep.stepNumber} / 6`
                        : `STAGE ${activeStep.stepNumber} OF 6`}
                    </p>
                    <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#FFFDF9] mt-0.5">
                      {activeStep.title[lang]}
                    </h3>
                  </div>
                </div>

                {/* 温度区间徽章 */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#122027]/90 border border-[#C58E43]/35 text-xs font-medium text-[#F6DCAA]">
                  <span
                    className="w-2 h-2 rounded-full animate-kiln-pulse"
                    style={{ backgroundColor: heatMeta.barColor }}
                    aria-hidden="true"
                  />
                  <Thermometer className="w-3.5 h-3.5 text-[#E5BE7C]" aria-hidden="true" />
                  <span className="tabular-nums">{activeStep.temperature[lang]}</span>
                </div>
              </div>

              {/* 窑温热力指示条 */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-[11px] text-[#9BB0B8] mb-1.5">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#C58E43]" aria-hidden="true" />
                    <span>{activeStep.durationHint[lang]}</span>
                  </span>
                  <span>
                    {lang === 'zh' ? '窑火热力负荷示意' : 'Thermal Intensity Profile'}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#122027] overflow-hidden border border-white/10">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${heatMeta.percent}%`,
                      background: `linear-gradient(90deg, #1E4D5C 0%, ${heatMeta.barColor} 100%)`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* 展台核心详解 */}
            <div className="p-6 sm:p-7 space-y-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5BE7C] mb-2">
                  {lang === 'zh' ? '工序过程解析' : 'Process Overview'}
                </h4>
                <p className="text-sm sm:text-base text-[#E6ECEE] leading-relaxed">
                  {activeStep.summary[lang]}
                </p>
              </div>

              {/* 工艺难度 & 炸裂失败风险双卡 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#122027]/75 border border-[#C58E43]/25 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#E5BE7C] mb-2">
                    <Hammer className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {lang === 'zh' ? '工艺难点解析' : 'Technical Challenge'}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#CBD6DA] leading-relaxed">
                    {activeStep.difficulty[lang]}
                  </p>
                </div>

                <div className="rounded-xl bg-[#B84A39]/10 border border-[#B84A39]/38 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#FFAEA1] mb-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {lang === 'zh'
                        ? '为何容易炸裂失败？'
                        : 'Why Fracture & Failure Occur'}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#F2D5CF] leading-relaxed">
                    {activeStep.failureRisk[lang]}
                  </p>
                </div>
              </div>

              {/* 本工序双语专业术语互动入口 */}
              <div className="pt-4 border-t border-white/10">
                <div className="flex flex-wrap items-center gap-2.5 text-sm">
                  <span className="text-xs uppercase tracking-wider text-[#9BB0B8] mr-1">
                    {lang === 'zh'
                      ? '本工序双语专业术语（点击查阅）：'
                      : 'Stage Bilingual Terms (Click to inspect):'}
                  </span>
                  {activeStep.relatedTermIds.map((termId) => (
                    <TermInline key={termId} termId={termId} variant="dark" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 板块二：春雨琉璃工作室 · 农业主题体验展板 */}
        <div className="mt-14 pt-12 border-t border-[#C58E43]/22">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                <span className="seal-stamp px-2.5 py-1 text-[11px]">
                  {lang === 'zh' ? '工坊亲历 · 体验展板' : 'STUDIO EXPERIENCE'}
                </span>
                <span className="tabular-nums text-xs text-[#E5BE7C] px-2.5 py-1 rounded-full bg-[#1A2D36] border border-[#C58E43]/30">
                  {CHUNYU_WORKSHOP_EXPERIENCE.workshopName[lang]} ·{' '}
                  {CHUNYU_WORKSHOP_EXPERIENCE.date} ·{' '}
                  {CHUNYU_WORKSHOP_EXPERIENCE.evidenceCode}
                </span>
              </div>
              <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#FFFDF9]">
                {lang === 'zh'
                  ? '春雨琉璃工作室 · 五款农业主题琉璃挂件体验记'
                  : 'Chunyu Studio · Five Agriculture-Themed Glaze Pendants'}
              </h3>
              <p className="mt-2.5 text-sm text-[#CBD6DA] leading-relaxed">
                {CHUNYU_WORKSHOP_EXPERIENCE.summary[lang]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#B6C2C7]">
              <Sparkles className="w-4 h-4 text-[#E5BE7C]" aria-hidden="true" />
              <span>
                {lang === 'zh' ? '核心体验技法：' : 'Core Studio Skills:'}
              </span>
              <TermInline termId="denggong" variant="dark" />
              <TermInline termId="taose" variant="dark" />
              <TermInline termId="lasi" variant="dark" />
            </div>
          </div>

          {/* 5 款农业主题琉璃挂件卡片网格 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CHUNYU_WORKSHOP_EXPERIENCE.pendants.map((pendant) => (
              <article
                key={pendant.id}
                className="glaze-shimmer rounded-2xl bg-[#1A2D36] border border-white/10 hover:border-[#C58E43]/50 p-5 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center border border-white/10"
                      style={{
                        backgroundColor: `${pendant.accentColor}22`,
                      }}
                    >
                      <PendantGlyph id={pendant.id} color={pendant.accentColor} />
                    </div>
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: pendant.accentColor }}
                      aria-hidden="true"
                    />
                  </div>

                  <h4 className="font-serif-editorial text-base font-bold text-[#FFFDF9]">
                    {pendant.name[lang]}
                  </h4>
                  <p className="mt-1 text-xs font-medium text-[#E5BE7C]">
                    {pendant.symbolism[lang]}
                  </p>
                  <p className="mt-2.5 text-xs text-[#B6C2C7] leading-relaxed">
                    {pendant.craftNote[lang]}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* 衔接下一展厅（第三展厅：智慧农业合作社） */}
          <div className="mt-8 rounded-xl bg-[#1A2D36]/80 border border-[#C58E43]/25 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-[#D6DFE3] leading-relaxed">
              {lang === 'zh'
                ? '完成窑火工坊体验并备好农业主题琉璃小件后，实践团次日奔赴桓台泓基农业专业合作社，在云端直播间开启“非遗琉璃 + 当地特色果蔬”跨界推介。'
                : 'After experiencing the studio workflow and preparing agriculture-themed glaze charms, the team traveled the next day to Huantai Hongji Cooperative to launch "Glaze + Produce" cloud livestreams.'}
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('agriculture')}
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#3F6A4E] hover:bg-[#355B42] text-[#FFFDF9] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>
                {lang === 'zh'
                  ? '进入第三展厅：合作社与农产'
                  : 'Next: Hall 03 Smart Agriculture'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CraftProcessSection;
