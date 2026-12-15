import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUp,
  BookMarked,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  Eye,
  Layers,
  MapPin,
  Scale,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useExhibition } from '../context/ExhibitionContext';
import {
  FIELDWORK_GALLERY,
  FOUR_DILEMMAS,
  FOUR_DIM_EVALUATION,
  REFERENCES,
  SITE_META,
  THREE_LAYER_MODEL,
} from '../data/exhibitionData';
import { getTermById } from '../data/glossaryTerms';

export const FieldworkAndFooter: React.FC = () => {
  const { lang, anonymousMode, toggleAnonymousMode, openTerm, scrollToSection } = useExhibition();
  const isZh = lang === 'zh';

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [refsExpanded, setRefsExpanded] = useState<boolean>(false);

  const activePhoto = useMemo(
    () => (lightboxIndex !== null ? FIELDWORK_GALLERY[lightboxIndex] ?? null : null),
    [lightboxIndex],
  );

  // 灯箱键盘快捷键支持（Esc 关闭，左右切换）
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + FIELDWORK_GALLERY.length) % FIELDWORK_GALLERY.length,
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % FIELDWORK_GALLERY.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  return (
    <>
      <section
        id="fieldwork"
        aria-labelledby="fieldwork-heading"
        className="relative py-20 sm:py-24 paper-grain-bg text-[var(--ink-primary)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* ==================== 尾厅抬头 ==================== */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="chapter-seal" aria-hidden="true">
                  陆
                </span>
                <span className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[var(--accent-glaze)] font-semibold">
                  {isZh ? '尾厅 · 田野纪实与研究精华' : 'EPILOGUE · FIELDWORK ARCHIVE & RESEARCH MODEL'}
                </span>
              </div>
              <h2
                id="fieldwork-heading"
                className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[var(--ink-primary)] leading-tight"
              >
                {isZh ? '五日淄博田野纪实与三层传播模式' : 'Five-Day Zibo Fieldwork & 3-Layer Model'}
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                {isZh
                  ? '从淄博市图书馆典籍考据、中陶馆 8 小时志愿守护、颜神古镇访谈宋苗到桓台智慧合作社直播实干，每一份结论均扎根真实田野材料（证据清单 B01–B12）。'
                  : 'From Zibo Library archives and 8 hours of museum volunteering to Yanshen kiln interviews and Huantai co-op livestreams, every conclusion is grounded in verifiable field evidence (B01–B12).'}
              </p>
            </div>

            {anonymousMode && (
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent-glaze)]/10 border border-[var(--accent-glaze)]/30 text-xs sm:text-sm text-[var(--accent-glaze)] font-medium self-start">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>
                  {isZh
                    ? '匿名模式生效中：含校旗的 4 张合影已自动切换为脱敏文字卡'
                    : 'Anonymous Mode: 4 photos with banners masked into text cards'}
                </span>
              </div>
            )}
          </div>

          {/* ==================== 板块 1：五日淄博田野调研实拍画廊 ==================== */}
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[var(--ink-primary)]">
                {isZh ? '五日淄博调研实拍画廊（点击查看大图与图注）' : 'Zibo Fieldwork Gallery (Click to Enlarge)'}
              </h3>
              <span className="text-xs text-[var(--ink-muted)] tabular-nums">
                {isZh ? '2026.08.07 — 08.11 · 6 组实证影像' : 'Aug 7–11, 2026 · 6 Field Records'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {FIELDWORK_GALLERY.map((photo, index) => {
                const isMasked = anonymousMode && photo.hasSchoolFlag;
                const displayTitle = isMasked
                  ? isZh
                    ? photo.anonymousTitle.zh
                    : photo.anonymousTitle.en
                  : isZh
                    ? photo.title.zh
                    : photo.title.en;
                const displayCaption = isMasked
                  ? isZh
                    ? photo.anonymousCaption.zh
                    : photo.anonymousCaption.en
                  : isZh
                    ? photo.caption.zh
                    : photo.caption.en;

                return (
                  <article
                    key={photo.id}
                    className="group rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-warm)] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(index)}
                      className="relative aspect-[16/10] w-full overflow-hidden text-left bg-[var(--bg-kiln)] cursor-pointer focus:outline-none"
                      aria-label={isZh ? `查看 ${displayTitle} 大图` : `Inspect ${displayTitle}`}
                    >
                      {isMasked ? (
                        <div className="w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br from-[#F3EFE6] to-[#E9E2D4] text-[var(--ink-primary)]">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[var(--accent-glaze)]/12 text-[var(--accent-glaze)]">
                              <ShieldCheck className="w-3.5 h-3.5" />
                              {isZh ? '评审匿名脱敏卡' : 'Anonymized Card'}
                            </span>
                            <span className="text-[11px] font-semibold tabular-nums text-[var(--ink-muted)]">
                              {photo.evidenceCode}
                            </span>
                          </div>
                          <div className="space-y-1.5">
                            <div className="font-serif-editorial font-bold text-base text-[var(--ink-primary)]">
                              {displayTitle}
                            </div>
                            <p className="text-xs text-[var(--ink-secondary)] line-clamp-3 leading-relaxed">
                              {displayCaption}
                            </p>
                          </div>
                          <div className="text-[11px] text-[var(--accent-glaze)] font-medium flex items-center gap-1">
                            <Eye className="w-3.5 h-3.5" />
                            <span>{isZh ? '点击查看完整脱敏记录' : 'View full anonymized record'}</span>
                          </div>
                        </div>
                      ) : (
                        <>
                          <img
                            src={photo.image}
                            alt={displayTitle}
                            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />
                          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                            <span className="px-2.5 py-0.5 rounded-md bg-[var(--bg-kiln)]/80 text-[#F3D79B] text-[11px] font-medium backdrop-blur-xs">
                              {isZh ? photo.dayLabel.zh : photo.dayLabel.en}
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-black/55 text-white text-[11px] tabular-nums backdrop-blur-xs">
                              {photo.evidenceCode}
                            </span>
                          </div>
                          <div className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 text-[var(--ink-primary)] text-[11px] font-semibold opacity-95 group-hover:bg-[var(--accent-amber)] group-hover:text-white transition-colors">
                            <Eye className="w-3.5 h-3.5" />
                            <span>{isZh ? '灯箱大图' : 'Inspect'}</span>
                          </div>
                        </>
                      )}
                    </button>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[var(--ink-muted)]">
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Calendar className="w-3 h-3" />
                            {photo.date}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {isZh ? photo.location.zh : photo.location.en}
                          </span>
                        </div>
                        <h4 className="font-serif-editorial text-base font-bold text-[var(--ink-primary)] leading-snug">
                          {displayTitle}
                        </h4>
                        <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                          {displayCaption}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="curatorial-rule" aria-hidden="true" />

          {/* ==================== 板块 2：研究精华速览（四重困境 + 三层传播模式 + 四维等权评价） ==================== */}
          <div className="space-y-10">
            {/* 四重困境精炼总览 */}
            <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-warm)] p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="font-serif-editorial text-xl font-bold text-[var(--ink-primary)] flex items-center gap-2">
                  <Compass className="w-5 h-5 text-[var(--accent-pomegranate)]" />
                  {isZh ? '问题诊断：非遗在地传播的四重递进困境' : 'Diagnosis: Four Progressive Dilemmas of Local ICH'}
                </h3>
                <span className="text-xs text-[var(--ink-muted)]">
                  {isZh ? '层层递进 · 文化理解 → 转译 → 记忆 → 渠道' : 'Sequential: Semantics → Language → Memory → Continuity'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {FOUR_DILEMMAS.map((d, idx) => (
                  <div
                    key={d.id}
                    className="rounded-xl bg-[var(--bg-paper)] border border-[var(--border-warm)] p-4 space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold tabular-nums px-2 py-0.5 rounded bg-[var(--accent-pomegranate)] text-white">
                        0{idx + 1}
                      </span>
                      <span className="font-serif-editorial font-bold text-base text-[var(--ink-primary)]">
                        {isZh ? d.title.zh : d.title.en}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                      {isZh ? d.symptom.zh : d.symptom.en}
                    </p>
                    <div className="text-[11px] font-medium text-[var(--accent-glaze)] pt-1 border-t border-[var(--border-warm)]/80">
                      {isZh ? `破题：${d.fix.zh}` : `Fix: ${d.fix.en}`}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* “内容—渠道—关系”三层传播模式 */}
            <div className="space-y-4">
              <h3 className="font-serif-editorial text-2xl font-bold text-[var(--ink-primary)] flex items-center gap-2">
                <Layers className="w-5 h-5 text-[var(--accent-glaze)]" />
                {isZh ? '“内容—渠道—关系”三层在地传播模式' : '"Content — Channel — Relation" Three-Layer Model'}
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {THREE_LAYER_MODEL.map((layer, idx) => {
                  const accentColors = ['#1E4D5C', '#3F6A4E', '#B84A39'];
                  const accent = accentColors[idx % accentColors.length];
                  return (
                    <article
                      key={layer.id}
                      className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-warm)] p-6 flex flex-col justify-between gap-4 shadow-xs"
                      style={{ borderTopWidth: '4px', borderTopColor: accent }}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-serif-editorial text-lg font-bold text-[var(--ink-primary)]">
                            {isZh ? layer.layerName.zh : layer.layerName.en}
                          </h4>
                          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[var(--bg-paper)] text-[var(--ink-muted)] tabular-nums">
                            L{idx + 1}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-[var(--ink-primary)] leading-relaxed">
                          {isZh ? layer.coreTask.zh : layer.coreTask.en}
                        </p>
                        <dl className="space-y-2 text-xs text-[var(--ink-secondary)] pt-1">
                          <div>
                            <dt className="font-bold text-[var(--ink-muted)] inline">
                              {isZh ? '参与主体：' : 'Actors: '}
                            </dt>
                            <dd className="inline">{isZh ? layer.actors.zh : layer.actors.en}</dd>
                          </div>
                          <div>
                            <dt className="font-bold text-[var(--ink-muted)] inline">
                              {isZh ? '关键动作：' : 'Key Actions: '}
                            </dt>
                            <dd className="inline">{isZh ? layer.keyActions.zh : layer.keyActions.en}</dd>
                          </div>
                          <div>
                            <dt className="font-bold text-[var(--ink-muted)] inline">
                              {isZh ? '对应维度：' : 'Metrics: '}
                            </dt>
                            <dd className="inline font-semibold text-[var(--accent-glaze)]">
                              {isZh ? layer.metrics.zh : layer.metrics.en}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-warm)]">
                        {layer.relatedTermIds.map((tid) => {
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
                  );
                })}
              </div>
            </div>

            {/* 四维等权（0.25×4）传播评价体系 */}
            <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-warm)] p-6 sm:p-7 space-y-5 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[var(--ink-primary)] flex items-center gap-2">
                    <Scale className="w-5 h-5 text-[var(--accent-amber)]" />
                    {isZh
                      ? '四维等权（0.25 × 4）传播效果评价体系'
                      : 'Equal-Weight (0.25 × 4) Communication Evaluation Framework'}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-1">
                    {isZh
                      ? '综合指数 = 0.25×触达度 + 0.25×互动度 + 0.25×记忆度 + 0.25×认同度（保留分维得分，避免平台流量冒充文化认同）'
                      : 'Composite Index = 0.25×Reach + 0.25×Engagement + 0.25×Retention + 0.25×Identity (preserving sub-scores so traffic never masks cultural depth)'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openTerm('siwei-pingjia')}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[var(--accent-glaze)]/10 text-[var(--accent-glaze)] hover:bg-[var(--accent-glaze)] hover:text-white transition-colors self-start cursor-pointer"
                >
                  {isZh ? '查看四维评价术语卡' : 'View Framework Term'}
                </button>
              </div>

              {/* 等权视觉条 */}
              <div className="grid grid-cols-4 gap-1.5 h-2.5 rounded-full overflow-hidden">
                <div className="bg-[#1E4D5C]" title="0.25" />
                <div className="bg-[#3F6A4E]" title="0.25" />
                <div className="bg-[#C58E43]" title="0.25" />
                <div className="bg-[#B84A39]" title="0.25" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {FOUR_DIM_EVALUATION.map((dim, idx) => {
                  const colors = ['#1E4D5C', '#3F6A4E', '#C58E43', '#B84A39'];
                  const color = colors[idx % colors.length];
                  return (
                    <div
                      key={dim.id}
                      className="rounded-xl border border-[var(--border-warm)] bg-[var(--bg-paper)]/65 p-4 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-serif-editorial font-bold text-base text-[var(--ink-primary)]">
                          {isZh ? dim.name.zh : dim.name.en}
                        </span>
                        <span
                          className="text-xs font-bold tabular-nums px-2 py-0.5 rounded-md text-white"
                          style={{ backgroundColor: color }}
                        >
                          {dim.weight.toFixed(2)}
                        </span>
                      </div>
                      <div className="text-xs font-medium text-[var(--ink-primary)]">
                        {isZh ? dim.coreQuestion.zh : dim.coreQuestion.en}
                      </div>
                      <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                        {isZh ? dim.indicators.zh : dim.indicators.en}
                      </p>
                      <div className="pt-2 border-t border-[var(--border-warm)]/80 space-y-1 text-[11px]">
                        <div className="text-[var(--ink-muted)]">
                          {isZh ? `来源：${dim.source.zh}` : `Source: ${dim.source.en}`}
                        </div>
                        <div className="font-semibold text-[var(--accent-glaze)]">
                          {isZh ? dim.status.zh : dim.status.en}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 可折叠学术参考文献（19 篇） */}
            <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-warm)] overflow-hidden">
              <button
                type="button"
                onClick={() => setRefsExpanded((prev) => !prev)}
                aria-expanded={refsExpanded}
                className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[var(--bg-paper)]/60 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <BookMarked className="w-5 h-5 text-[var(--accent-glaze)] shrink-0" />
                  <div>
                    <div className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--ink-primary)]">
                      {isZh
                        ? `学术参考文献与政策依据（共 ${REFERENCES.length} 篇）`
                        : `Academic References & Policy Sources (${REFERENCES.length} Entries)`}
                    </div>
                    <div className="text-xs text-[var(--ink-muted)]">
                      {isZh
                        ? '涵盖 UNESCO 非遗公约、国家非遗与乡村振兴政策、媒介情境论、文化记忆理论及《2025全国智慧农业典型案例汇编》'
                        : 'Spanning UNESCO ICH Convention, national heritage & rural policies, communication theories & 2025 Smart Agriculture Case Compilation'}
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-glaze)] shrink-0">
                  {refsExpanded ? (
                    <>
                      {isZh ? '收起' : 'Collapse'}
                      <ChevronUp className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      {isZh ? '展开全部' : 'Expand All'}
                      <ChevronDown className="w-4 h-4" />
                    </>
                  )}
                </span>
              </button>

              {refsExpanded && (
                <div className="px-6 pb-6 pt-2 border-t border-[var(--border-warm)] bg-[var(--bg-paper)]/45">
                  <ol className="space-y-2 text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {REFERENCES.map((ref) => (
                      <li key={ref.index} className="flex items-start gap-2.5">
                        <span className="tabular-nums font-semibold text-[var(--accent-glaze)] shrink-0">
                          [{ref.index}]
                        </span>
                        <span>{ref.citation}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 双语页脚（支持匿名模式自动切换） ==================== */}
      <footer className="bg-[var(--bg-kiln)] text-[var(--ink-light)] border-t border-[var(--border-kiln)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* 左侧品牌与展厅定位 */}
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center gap-3">
                <span className="seal-stamp px-2.5 py-1.5 text-sm">琉韵</span>
                <div>
                  <div className="font-serif-editorial text-xl font-bold text-white">
                    {isZh ? SITE_META.brand.zh : SITE_META.brand.en}
                  </div>
                  <div className="text-xs text-[var(--accent-amber)]">
                    {isZh ? '博山琉璃与齐地农业双语云端展厅' : 'Boshan Glaze & Smart Agri Bilingual Exhibition'}
                  </div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[var(--ink-light-muted)] leading-relaxed">
                {isZh ? SITE_META.subtitle.zh : SITE_META.subtitle.en}
              </p>
              <p className="text-xs text-[var(--ink-light-muted)]/85 tabular-nums">
                {isZh ? SITE_META.fieldworkDates.zh : SITE_META.fieldworkDates.en}
              </p>
            </div>

            {/* 中间团队归属 / 匿名评审版本说明 */}
            <div className="lg:col-span-5 rounded-xl bg-[var(--bg-kiln-card)] border border-white/10 p-5 space-y-3">
              {anonymousMode ? (
                <>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F3D79B]">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>{isZh ? '评审匿名版说明' : 'Anonymous Review Edition'}</span>
                  </div>
                  <div className="font-serif-editorial text-base font-bold text-white">
                    {isZh
                      ? SITE_META.attributionAnonymous.teamLabel.zh
                      : SITE_META.attributionAnonymous.teamLabel.en}
                  </div>
                  <p className="text-xs text-[var(--ink-light-muted)] leading-relaxed">
                    {isZh
                      ? SITE_META.attributionAnonymous.notice.zh
                      : SITE_META.attributionAnonymous.notice.en}
                  </p>
                </>
              ) : (
                <>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#F3D79B]">
                    {isZh ? '调研团队与归属信息' : 'Research Team & Institutional Attribution'}
                  </div>
                  <div className="font-serif-editorial text-base font-bold text-white">
                    {isZh
                      ? SITE_META.attributionFull.school.zh
                      : SITE_META.attributionFull.school.en}
                  </div>
                  <div className="text-xs text-[#E8D5B0]">
                    {isZh ? SITE_META.attributionFull.team.zh : SITE_META.attributionFull.team.en}
                  </div>
                  <div className="text-xs text-[var(--ink-light-muted)] space-y-1 pt-1">
                    <div>
                      <strong className="text-white/90">{isZh ? '实践团成员：' : 'Team Members: '}</strong>
                      {SITE_META.attributionFull.members.join('、')}
                    </div>
                    <div>
                      <strong className="text-white/90">{isZh ? '指导教师：' : 'Advisors: '}</strong>
                      {SITE_META.attributionFull.advisors.join('、')}
                    </div>
                    <div className="pt-1 text-[11px] text-[var(--ink-light-muted)]/90">
                      {isZh
                        ? SITE_META.attributionFull.program.zh
                        : SITE_META.attributionFull.program.en}
                    </div>
                    <div className="text-[11px] text-[var(--ink-light-muted)]/85">
                      {isZh
                        ? SITE_META.attributionFull.mediaReach.zh
                        : SITE_META.attributionFull.mediaReach.en}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* 右侧快捷操作 */}
            <div className="lg:col-span-2 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={toggleAnonymousMode}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg text-xs font-semibold border border-white/20 text-white hover:border-[var(--accent-amber)] hover:text-[#F3D79B] transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>
                  {anonymousMode
                    ? isZh
                      ? '退出评审匿名'
                      : 'Exit Anonymous'
                    : isZh
                      ? '切换评审匿名'
                      : 'Anonymous Mode'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('hero')}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg text-xs font-semibold bg-white/10 text-white hover:bg-white/18 transition-colors cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
                <span>{isZh ? '返回展厅序幕' : 'Back to Top'}</span>
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--ink-light-muted)]">
            <span>
              {isZh
                ? '© 2026 琉韵齐风 · 所有展示数据均源自实地调研报告与后台实测记录，不虚构数据、不夸大结论。'
                : '© 2026 Glaze & Qi Heritage · Grounded strictly in verified field reports and empirical records.'}
            </span>
            <span>
              {isZh ? '纯本地离线友好构建 · 无境外资源依赖' : 'Offline-Friendly Build · Zero External CDN Dependencies'}
            </span>
          </div>
        </div>
      </footer>

      {/* ==================== 调研实拍大图灯箱 ==================== */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isZh ? '田野调研影像灯箱' : 'Fieldwork Photo Lightbox'}
          className="fixed inset-0 z-50 bg-black/82 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-[var(--bg-surface)] text-[var(--ink-primary)] overflow-hidden shadow-2xl border border-[var(--border-warm)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 顶栏 */}
            <div className="px-5 py-3.5 bg-[var(--bg-kiln)] text-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <span className="px-2 py-0.5 rounded bg-[var(--accent-amber)]/25 text-[#F3D79B] tabular-nums font-semibold">
                  {lightboxIndex + 1} / {FIELDWORK_GALLERY.length}
                </span>
                <span className="tabular-nums text-[var(--ink-light-muted)]">{activePhoto.date}</span>
                <span>·</span>
                <span>{isZh ? activePhoto.location.zh : activePhoto.location.en}</span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label={isZh ? '关闭灯箱' : 'Close lightbox'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 图像或匿名脱敏内容 */}
            <div className="relative bg-[#101B21] flex items-center justify-center min-h-[260px] max-h-[62vh] overflow-hidden">
              {anonymousMode && activePhoto.hasSchoolFlag ? (
                <div className="p-8 sm:p-12 text-center text-[#F7F4EE] max-w-xl space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-white/10 border border-[#C58E43]/60 flex items-center justify-center text-[#F3D79B]">
                    <ShieldCheck className="w-7 h-7" />
                  </div>
                  <h4 className="font-serif-editorial text-xl font-bold">
                    {isZh ? activePhoto.anonymousTitle.zh : activePhoto.anonymousTitle.en}
                  </h4>
                  <p className="text-sm text-[#C7D4D9] leading-relaxed">
                    {isZh ? activePhoto.anonymousCaption.zh : activePhoto.anonymousCaption.en}
                  </p>
                </div>
              ) : (
                <img
                  src={activePhoto.image}
                  alt={isZh ? activePhoto.title.zh : activePhoto.title.en}
                  className="max-h-[62vh] w-auto object-contain"
                />
              )}

              {/* 左右翻页按钮 */}
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + FIELDWORK_GALLERY.length) % FIELDWORK_GALLERY.length,
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/55 text-white hover:bg-black/80 transition-colors cursor-pointer"
                aria-label={isZh ? '上一张' : 'Previous photo'}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % FIELDWORK_GALLERY.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/55 text-white hover:bg-black/80 transition-colors cursor-pointer"
                aria-label={isZh ? '下一张' : 'Next photo'}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* 完整双语图注 */}
            <div className="p-5 sm:p-6 space-y-2 bg-[var(--bg-surface)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-serif-editorial text-lg font-bold text-[var(--ink-primary)]">
                  {anonymousMode && activePhoto.hasSchoolFlag
                    ? isZh
                      ? activePhoto.anonymousTitle.zh
                      : activePhoto.anonymousTitle.en
                    : isZh
                      ? activePhoto.title.zh
                      : activePhoto.title.en}
                </h4>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-[var(--bg-paper)] border border-[var(--border-warm)] text-[var(--accent-glaze)] tabular-nums">
                  {isZh ? `证据编号 ${activePhoto.evidenceCode}` : `Evidence ${activePhoto.evidenceCode}`}
                </span>
              </div>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                {anonymousMode && activePhoto.hasSchoolFlag
                  ? isZh
                    ? activePhoto.anonymousCaption.zh
                    : activePhoto.anonymousCaption.en
                  : isZh
                    ? activePhoto.caption.zh
                    : activePhoto.caption.en}
              </p>
              <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                {anonymousMode && activePhoto.hasSchoolFlag
                  ? isZh
                    ? activePhoto.anonymousCaption.en
                    : activePhoto.anonymousCaption.zh
                  : isZh
                    ? activePhoto.caption.en
                    : activePhoto.caption.zh}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FieldworkAndFooter;
