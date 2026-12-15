import React from 'react';
import {
  ArrowDownRight,
  BookOpen,
  Compass,
  HelpCircle,
  Sparkles,
  Calendar,
} from 'lucide-react';
import { useExhibition } from '../context/ExhibitionContext';
import { HERO_METRICS, SITE_META } from '../data/exhibitionData';
import { TermInline } from './TermInline';

export const HeroSection: React.FC = () => {
  const { lang, anonymousMode, scrollToSection } = useExhibition();

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative bg-[#122027] glaze-refraction-bg text-[#F3EFE7] overflow-hidden border-b border-[#C58E43]/25"
    >
      {/* 背景窑火与琉璃光学微饰层（纯 CSS 渐变，零外链） */}
      <div
        className="pointer-events-none absolute -top-28 -right-24 w-[420px] h-[420px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(197,142,67,0.65) 0%, rgba(184,74,57,0.28) 48%, transparent 72%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 w-[460px] h-[460px] rounded-full opacity-30 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(30,77,92,0.85) 0%, rgba(63,106,78,0.25) 55%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-12 sm:pb-16">
        {/* 不对称策展式两栏主体 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* 左栏：策展导言、双语标题与行动入口 */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* 朱印副签 + 调研身份标识（响应匿名模式） */}
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <span className="seal-stamp px-2.5 py-1 text-xs">
                {lang === 'zh' ? '序厅 · 云端展馆' : 'PROLOGUE · DIGITAL HALL'}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#D3DCE0] bg-[#1A2D36]/80 border border-[#C58E43]/25 rounded-full px-3 py-1">
                <Sparkles className="w-3.5 h-3.5 text-[#C58E43] shrink-0" aria-hidden="true" />
                <span>
                  {anonymousMode
                    ? SITE_META.attributionAnonymous.teamLabel[lang]
                    : SITE_META.attributionFull.school[lang]}
                </span>
              </span>
            </div>

            {/* 双语主副标题 */}
            <h1
              id="hero-heading"
              className="font-serif-editorial text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-wide text-[#FFFDF9] leading-[1.18]"
            >
              {lang === 'zh' ? (
                <>
                  <span>琉韵齐风</span>
                  <span className="block text-xl sm:text-2xl lg:text-[26px] font-normal text-[#E5BE7C] mt-2.5 leading-snug">
                    博山琉璃与齐地农业双语云端展厅
                  </span>
                </>
              ) : (
                <>
                  <span>Glaze &amp; Qi Heritage</span>
                  <span className="block text-xl sm:text-2xl lg:text-[24px] font-normal text-[#E5BE7C] mt-2.5 leading-snug">
                    Bilingual Digital Exhibition of Boshan Colored Glaze &amp; Smart Agriculture
                  </span>
                </>
              )}
            </h1>

            {/* 策展主旨与内联术语 */}
            <p className="mt-5 text-sm sm:text-base text-[#CBD6DA] leading-relaxed max-w-2xl">
              {lang === 'zh' ? (
                <>
                  本云端展厅基于 2026 年淄博五日田野调研与 7 场助农直播实证，围绕
                  <TermInline variant="dark" termId="boshan-liuli">
                    博山琉璃
                  </TermInline>
                  千年窑火技艺与桓台智慧农业合作社的
                  <TermInline variant="dark" termId="zaidi-chuanbo">
                    在地传播
                  </TermInline>
                  合作模式，以中英双语呈现非遗工艺、乡土物产、78 条专业术语库与互动文化问答，探索“非遗文化 + 在地企业 + 云端直播 + 跨文化转译”的活态传承路径。
                </>
              ) : (
                <>
                  Grounded in our August 2026 Zibo fieldwork and 7 empirical cloud livestreams, this exhibition traces the collaboration between{' '}
                  <TermInline variant="dark" termId="boshan-liuli">
                    Boshan Colored Glaze
                  </TermInline>{' '}
                  and a smart agricultural cooperative through{' '}
                  <TermInline variant="dark" termId="zaidi-chuanbo">
                    Localized Communication
                  </TermInline>
                  —uniting craft history, studio workflows, smart-farm produce, a 78-term bilingual glossary, and an interactive cultural quiz.
                </>
              )}
            </p>

            {/* 调研周期元信息 */}
            <div className="mt-4 flex items-center gap-2 text-xs text-[#9BB0B8]">
              <Calendar className="w-3.5 h-3.5 text-[#C58E43] shrink-0" aria-hidden="true" />
              <span>{SITE_META.fieldworkDates[lang]}</span>
            </div>

            {/* 三大行动入口 */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('history')}
                className="glaze-shimmer inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#B84A39] hover:bg-[#A13E2F] text-[#FFFDF9] text-sm font-semibold shadow-[0_8px_24px_rgba(184,74,57,0.35)] transition-all cursor-pointer"
              >
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>
                  {lang === 'zh' ? '步入云端展厅' : 'Enter Digital Halls'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('glossary')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1E4D5C] hover:bg-[#255E70] border border-[#C58E43]/40 text-[#FFFDF9] text-sm font-semibold transition-all cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#E5BE7C]" aria-hidden="true" />
                <span>
                  {lang === 'zh'
                    ? '检索 78 条专业术语'
                    : 'Explore 78-Term Glossary'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('quiz')}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#1A2D36]/80 hover:bg-[#233B46] border border-white/15 text-[#E8ECEE] text-sm font-medium transition-all cursor-pointer"
              >
                <HelpCircle className="w-4 h-4 text-[#C58E43]" aria-hidden="true" />
                <span>
                  {lang === 'zh' ? '挑战文化问答' : 'Take Cultural Quiz'}
                </span>
              </button>
            </div>
          </div>

          {/* 右栏：策展视觉主图（优雅渐变遮罩 + 概念示意标注） */}
          <div className="lg:col-span-5">
            <figure className="relative rounded-2xl overflow-hidden border border-[#C58E43]/35 bg-[#1A2D36] shadow-[0_24px_60px_rgba(6,14,18,0.55)] group">
              <div className="aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/4] w-full overflow-hidden relative">
                <img
                  src="./images/concept-kiln-glaze.png"
                  alt={
                    lang === 'zh'
                      ? '博山窑火与手工琉璃折射光韵概念主视觉'
                      : 'Visual concept of Boshan kiln fire and translucent handcrafted colored glaze'
                  }
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
                {/* 优雅深窑暗角与底部渐变遮罩 */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#122027] via-[#122027]/25 to-transparent"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 ring-1 ring-inset ring-[#E5BE7C]/20 rounded-2xl pointer-events-none"
                  aria-hidden="true"
                />

                {/* 角落低调注明“概念视觉示意 / Visual Concept” */}
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#122027]/78 backdrop-blur-sm border border-white/15 text-[10px] tracking-wider text-[#D6DFE3]/90">
                  {lang === 'zh'
                    ? '概念视觉示意 / Visual Concept'
                    : 'Visual Concept / 概念视觉示意'}
                </span>

                {/* 底部展签 */}
                <figcaption className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#E5BE7C]">
                        {lang === 'zh'
                          ? '齐风窑韵 · 当代博物策展'
                          : 'KILN RADIANCE · CURATORIAL VIEW'}
                      </p>
                      <p className="font-serif-editorial text-sm sm:text-base text-[#FFFDF9] mt-1">
                        {lang === 'zh'
                          ? '千度窑火淬炼流光，双语转译连结齐地乡土'
                          : 'Tempered in thousand-degree fire, translated across cultures'}
                      </p>
                    </div>
                  </div>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>

        {/* 底部四组报告真实实证指标卡 */}
        <div className="mt-10 sm:mt-12 pt-8 border-t border-[#C58E43]/20">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs uppercase tracking-[0.16em] text-[#C58E43] font-medium">
              {lang === 'zh'
                ? '田野与云端实证核心数据 · EMPIRICAL HIGHLIGHTS'
                : 'EMPIRICAL FIELDWORK & LIVESTREAM HIGHLIGHTS'}
            </p>
            <span className="text-[11px] text-[#9BB0B8] hidden sm:inline">
              {lang === 'zh'
                ? '点击任一指标卡片可直达对应展区'
                : 'Select any metric card to jump to its hall'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {HERO_METRICS.map((metric) => (
              <button
                key={metric.id}
                type="button"
                onClick={() => scrollToSection(metric.targetSection)}
                className="glaze-shimmer group text-left rounded-xl bg-[#1A2D36]/90 hover:bg-[#1F3641] border border-[#C58E43]/22 hover:border-[#C58E43]/55 p-4 sm:p-5 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="tabular-nums font-serif-editorial text-2xl sm:text-[26px] font-bold text-[#F6DCAA] tracking-tight">
                        {metric.value}
                      </span>
                      {metric.unit && (
                        <span className="text-xs font-medium text-[#C58E43]">
                          {metric.unit[lang]}
                        </span>
                      )}
                    </div>
                    <ArrowDownRight
                      className="w-4 h-4 text-[#8CA6B0] group-hover:text-[#E5BE7C] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="mt-2 text-sm font-semibold text-[#FFFDF9]">
                    {metric.label[lang]}
                  </h2>
                </div>
                <p className="mt-1.5 text-xs text-[#A9BCC4] leading-relaxed">
                  {metric.sublabel[lang]}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
