import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  X,
  Copy,
  Check,
  Bookmark,
  BookmarkCheck,
  ArrowUpRight,
  BookOpen,
  Sparkles,
  MessageSquareQuote,
  Compass,
} from 'lucide-react';
import { useExhibition } from '../context/ExhibitionContext';
import {
  GLOSSARY_TERMS,
  getCategoryMeta,
  getTermById,
  formatTermToolkitText,
  RelatedHall,
} from '../data/glossaryTerms';

const HALL_LABELS: Record<RelatedHall, { zh: string; en: string }> = {
  history: { zh: '第一展厅 · 历史与文化', en: 'Hall I · History & Culture' },
  craft: { zh: '第二展厅 · 手工制作工艺', en: 'Hall II · Craftsmanship' },
  agriculture: { zh: '第三展厅 · 合作社与农产', en: 'Hall III · Co-op & Produce' },
  glossary: { zh: '第四展厅 · 双语术语库', en: 'Hall IV · Bilingual Glossary' },
  quiz: { zh: '第五展厅 · 文化知识问答', en: 'Hall V · Cultural Quiz' },
  fieldwork: { zh: '尾厅 · 田野纪实与研究', en: 'Epilogue · Fieldwork & Research' },
};

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // 回退到 textarea 复制方案
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export const TermDrawer: React.FC = () => {
  const {
    activeTermId,
    closeTerm,
    openTerm,
    lang,
    toggleSaveTerm,
    isTermSaved,
    scrollToSection,
  } = useExhibition();

  const [copied, setCopied] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const term = useMemo(
    () => (activeTermId ? getTermById(activeTermId) : undefined),
    [activeTermId]
  );

  const relatedTerms = useMemo(() => {
    if (!term) return [];
    const sameCategory = GLOSSARY_TERMS.filter(
      (t) => t.id !== term.id && t.category === term.category
    );
    const sameHall = GLOSSARY_TERMS.filter(
      (t) =>
        t.id !== term.id &&
        t.category !== term.category &&
        t.relatedHall === term.relatedHall
    );
    return [...sameCategory.slice(0, 3), ...sameHall.slice(0, 2)].slice(0, 4);
  }, [term]);

  // 每次切换词条重置复制状态
  useEffect(() => {
    setCopied(false);
  }, [activeTermId]);

  // 监听 Escape 关闭与锁定页面滚动
  useEffect(() => {
    if (!term) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeTerm();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    // 聚焦关闭按钮提升无障碍体验
    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 60);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(timer);
    };
  }, [term, closeTerm]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!term) {
    return null;
  }

  const categoryMeta = getCategoryMeta(term.category);
  const saved = isTermSaved(term.id);
  const hallInfo = HALL_LABELS[term.relatedHall];

  const handleCopyToolkit = async () => {
    const ok = await copyTextSafe(formatTermToolkitText(term));
    if (ok) {
      setCopied(true);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    }
  };

  const handleJumpToHall = () => {
    const target = term.relatedHall;
    closeTerm();
    window.setTimeout(() => {
      scrollToSection(target);
    }, 80);
  };

  const handleBrowseAll = () => {
    closeTerm();
    window.setTimeout(() => {
      scrollToSection('glossary');
    }, 80);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="term-drawer-title"
    >
      {/* 半透明深窑遮罩 */}
      <div
        className="fixed inset-0 bg-[#0B151A]/60 backdrop-blur-[2px] transition-opacity duration-200"
        onClick={closeTerm}
        aria-hidden="true"
      />

      {/* 右侧滑出式双语详卡面板 */}
      <aside className="relative z-10 w-full max-w-lg h-full bg-[#FFFDF9] text-[#1C2A30] shadow-2xl border-l border-[#D9D1C3] flex flex-col overflow-hidden">
        {/* 顶部深窑青琉璃题头 */}
        <header className="relative bg-[#122027] text-[#F7F4EE] px-6 pt-6 pb-5 border-b border-[#C58E43]/30 shrink-0">
          {/* 微妙琉璃光晕装饰 */}
          <div
            className="pointer-events-none absolute -top-12 -right-12 w-44 h-44 rounded-full opacity-25 blur-2xl"
            style={{
              background: `radial-gradient(circle, ${categoryMeta.badgeColor}, transparent 70%)`,
            }}
            aria-hidden="true"
          />

          <div className="relative flex items-start justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium text-[#FFFDF9] tracking-wide"
                style={{ backgroundColor: categoryMeta.badgeColor }}
              >
                <BookOpen className="w-3 h-3" aria-hidden="true" />
                {lang === 'zh' ? categoryMeta.labelZh : categoryMeta.labelEn}
              </span>
              <span className="text-[11px] uppercase tracking-widest text-[#C58E43]/90 font-mono">
                {lang === 'zh' ? '跨文化转译三件套' : '3-Part Cultural Card'}
              </span>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeTerm}
              className="p-1.5 rounded-lg text-[#F7F4EE]/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58E43]"
              aria-label={lang === 'zh' ? '关闭术语详卡' : 'Close term drawer'}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative mt-4">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2
                id="term-drawer-title"
                className="font-serif-editorial text-2xl sm:text-3xl font-semibold tracking-wide text-[#FFFDF9]"
              >
                {term.zh}
              </h2>
              <span className="text-sm text-[#E5BE7C] font-medium tracking-wide">
                {term.pinyin}
              </span>
            </div>
            <p className="mt-1.5 text-base font-medium text-[#CFE2E8] leading-snug">
              {term.en}
            </p>
          </div>

          {/* 快捷操作按钮行 */}
          <div className="relative mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyToolkit}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#1E4D5C] hover:bg-[#266073] text-[#FFFDF9] border border-[#8BB3BF]/30 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#7EE0A3]" />
                  <span>
                    {lang === 'zh' ? '已复制双语三件套' : '3-Part Card Copied'}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>
                    {lang === 'zh' ? '复制双语三件套' : 'Copy 3-Part Card'}
                  </span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => toggleSaveTerm(term.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                saved
                  ? 'bg-[#B84A39] text-white border-[#B84A39] hover:bg-[#9E3E2F]'
                  : 'bg-white/8 text-[#F7F4EE] border-white/20 hover:bg-white/15'
              }`}
            >
              {saved ? (
                <>
                  <BookmarkCheck className="w-3.5 h-3.5" />
                  <span>{lang === 'zh' ? '已收藏' : 'Saved'}</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>{lang === 'zh' ? '收藏词条' : 'Save Term'}</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* 中部可滚动内容区 */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5 bg-[#F7F4EE]/60">
          {/* 一句话中英对照核心定义 */}
          <section className="rounded-xl bg-[#FFFDF9] border border-[#E6DFD3] p-4 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1E4D5C] mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#C58E43]" />
              <span>
                {lang === 'zh'
                  ? '核心定义 · 中英对照'
                  : 'Core Definition · Bilingual'}
              </span>
            </div>

            {lang === 'zh' ? (
              <div className="space-y-3">
                <p className="text-[15px] leading-relaxed text-[#1C2A30] font-medium">
                  {term.shortDefZh}
                </p>
                <div className="pt-3 border-t border-dashed border-[#E6DFD3]">
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-[#6C7A80] mb-1">
                    English Definition
                  </span>
                  <p className="text-sm leading-relaxed text-[#435259]">
                    {term.shortDefEn}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-[15px] leading-relaxed text-[#1C2A30] font-medium">
                  {term.shortDefEn}
                </p>
                <div className="pt-3 border-t border-dashed border-[#E6DFD3]">
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-[#6C7A80] mb-1">
                    中文释义
                  </span>
                  <p className="text-sm leading-relaxed text-[#435259]">
                    {term.shortDefZh}
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* 工艺 / 直播 / 外贸场景双语例句 */}
          <section className="rounded-xl bg-[#FFFDF9] border border-[#E6DFD3] p-4 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B84A39] mb-3">
              <MessageSquareQuote className="w-3.5 h-3.5" />
              <span>
                {lang === 'zh'
                  ? '工艺 / 直播 / 外贸语境例句'
                  : 'Craft / Livestream / Export Example'}
              </span>
            </div>

            <div className="space-y-3">
              <blockquote className="pl-3.5 border-l-2 border-[#B84A39]/60 text-sm leading-relaxed text-[#25353C]">
                {lang === 'zh' ? term.contextExampleZh : term.contextExampleEn}
              </blockquote>
              <blockquote className="pl-3.5 border-l-2 border-[#C58E43]/50 text-xs sm:text-[13px] leading-relaxed text-[#526269]">
                {lang === 'zh' ? term.contextExampleEn : term.contextExampleZh}
              </blockquote>
            </div>
          </section>

          {/* 关联展厅跳转卡 */}
          <section className="rounded-xl bg-[#1E4D5C]/6 border border-[#1E4D5C]/20 p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#1E4D5C]">
                <Compass className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === 'zh' ? '对应展厅语境' : 'Related Gallery Hall'}</span>
              </div>
              <p className="text-sm font-medium text-[#1C2A30] mt-1 truncate">
                {lang === 'zh' ? hallInfo.zh : hallInfo.en}
              </p>
            </div>
            <button
              type="button"
              onClick={handleJumpToHall}
              className="shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#1E4D5C] text-[#FFFDF9] hover:bg-[#153A46] transition-colors cursor-pointer"
            >
              <span>{lang === 'zh' ? '前往展区' : 'Visit Hall'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </section>

          {/* 相关推荐词条 */}
          {relatedTerms.length > 0 && (
            <section>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5A6970] mb-2.5">
                {lang === 'zh' ? '关联术语延伸阅读' : 'Related Terms'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {relatedTerms.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => openTerm(rel.id)}
                    className="text-left p-3 rounded-xl bg-[#FFFDF9] border border-[#E6DFD3] hover:border-[#1E4D5C]/50 hover:shadow-sm transition-all cursor-pointer group"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-serif-editorial font-semibold text-sm text-[#1C2A30] group-hover:text-[#1E4D5C] transition-colors">
                        {rel.zh}
                      </span>
                      <span className="text-[11px] text-[#8B7E6A] shrink-0">
                        {rel.pinyin}
                      </span>
                    </div>
                    <p className="text-xs text-[#5A6970] mt-1 line-clamp-1">
                      {rel.en}
                    </p>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* 底部导航条 */}
        <footer className="px-6 py-3.5 bg-[#FFFDF9] border-t border-[#E6DFD3] flex items-center justify-between gap-3 shrink-0">
          <span className="text-xs text-[#6B777D]">
            {lang === 'zh'
              ? '按 Esc 键可随时关闭'
              : 'Press Esc anytime to close'}
          </span>
          <button
            type="button"
            onClick={handleBrowseAll}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#1E4D5C] hover:text-[#B84A39] transition-colors cursor-pointer"
          >
            <span>
              {lang === 'zh'
                ? '浏览全部 78 条双语术语库'
                : 'Browse all 78 glossary terms'}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </footer>
      </aside>
    </div>
  );
};

export default TermDrawer;
