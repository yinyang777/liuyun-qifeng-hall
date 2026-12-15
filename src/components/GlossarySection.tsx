import React, { useMemo, useState } from 'react';
import {
  Search,
  X,
  Bookmark,
  BookmarkCheck,
  Copy,
  Check,
  Download,
  BookOpen,
  Sparkles,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  ArrowUpRight,
} from 'lucide-react';
import { useExhibition } from '../context/ExhibitionContext';
import {
  GLOSSARY_CATEGORIES,
  GLOSSARY_TERMS,
  GlossaryTerm,
  TermCategory,
  formatTermToolkitText,
  getCategoryMeta,
  searchGlossaryTerms,
} from '../data/glossaryTerms';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const HOT_KEYWORDS: Array<{ zh: string; en: string; queryZh: string; queryEn: string }> = [
  { zh: '退火', en: 'Annealing', queryZh: '退火', queryEn: 'Annealing' },
  { zh: '火候', en: 'Huohou', queryZh: '火候', queryEn: 'Huohou' },
  { zh: '鸡油黄', en: 'Chicken-Fat Yellow', queryZh: '鸡油黄', queryEn: 'Chicken-Fat' },
  { zh: '灯工', en: 'Lampworking', queryZh: '灯工', queryEn: 'Lampworking' },
  { zh: '石榴王', en: 'Pomegranate King', queryZh: '石榴王', queryEn: 'Pomegranate' },
  { zh: '渔洋紫葡萄', en: 'Yuyang Grape', queryZh: '渔洋紫葡萄', queryEn: 'Yuyang' },
  { zh: '测土配方', en: 'Soil-Testing', queryZh: '测土配方', queryEn: 'Soil-Testing' },
  { zh: '跨文化转译', en: 'Intercultural', queryZh: '跨文化转译', queryEn: 'Intercultural' },
];

const FALLBACK_RECOMMEND_IDS = [
  'boshan-liuli',
  'tuihuo',
  'jiyouhuang',
  'shiliuwang',
  'yuyang-ziputao',
  'kuawenhua-zhuanyi',
];

function getTermIndexLetter(term: GlossaryTerm, lang: 'zh' | 'en'): string {
  if (lang === 'zh') {
    const ch = term.pinyinPlain.trim().charAt(0).toUpperCase();
    return /[A-Z]/.test(ch) ? ch : '#';
  }
  const cleanedEn = term.en.replace(/^[^A-Za-z]+/, '');
  const ch = cleanedEn.charAt(0).toUpperCase();
  return /[A-Z]/.test(ch) ? ch : '#';
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function renderHighlighted(text: string, query: string): React.ReactNode {
  const trimmed = query.trim();
  if (!trimmed) return text;
  try {
    const regex = new RegExp(`(${escapeRegExp(trimmed)})`, 'gi');
    const parts = text.split(regex);
    if (parts.length <= 1) return text;
    return parts.map((part, idx) =>
      part.toLowerCase() === trimmed.toLowerCase() ? (
        <mark
          key={idx}
          className="bg-[#C58E43]/28 text-[#122027] rounded px-0.5 font-medium"
        >
          {part}
        </mark>
      ) : (
        <React.Fragment key={idx}>{part}</React.Fragment>
      )
    );
  } catch {
    return text;
  }
}

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // 回退方案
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

export const GlossarySection: React.FC = () => {
  const {
    lang,
    openTerm,
    savedTermIds,
    toggleSaveTerm,
    isTermSaved,
    globalSearchQuery,
    setGlobalSearchQuery,
  } = useExhibition();

  const [selectedCategory, setSelectedCategory] = useState<TermCategory | 'all'>('all');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [savedOnly, setSavedOnly] = useState(false);
  const [expandedAll, setExpandedAll] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [exportStatus, setExportStatus] = useState<string | null>(null);

  // 基础搜索 + 收藏过滤（用于计算各分类数量和可用首字母）
  const baseSearchedTerms = useMemo(() => {
    const list = searchGlossaryTerms(globalSearchQuery, 'all');
    if (!savedOnly) return list;
    const savedSet = new Set(savedTermIds);
    return list.filter((t) => savedSet.has(t.id));
  }, [globalSearchQuery, savedOnly, savedTermIds]);

  // 分类计数
  const categoryCounts = useMemo(() => {
    const counts: Record<TermCategory, number> = {
      craft: 0,
      history: 0,
      vessel: 0,
      material: 0,
      agri: 0,
      comm: 0,
    };
    for (const term of baseSearchedTerms) {
      counts[term.category] += 1;
    }
    return counts;
  }, [baseSearchedTerms]);

  // 应用分类后的列表（用于计算可用 A-Z 字母）
  const categoryFilteredTerms = useMemo(() => {
    if (selectedCategory === 'all') return baseSearchedTerms;
    return baseSearchedTerms.filter((t) => t.category === selectedCategory);
  }, [baseSearchedTerms, selectedCategory]);

  // 当前条件下可用的首字母集合
  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    for (const term of categoryFilteredTerms) {
      set.add(getTermIndexLetter(term, lang));
    }
    return set;
  }, [categoryFilteredTerms, lang]);

  // 最终展示列表（叠加首字母筛选）
  const finalTerms = useMemo(() => {
    if (!selectedLetter) return categoryFilteredTerms;
    return categoryFilteredTerms.filter(
      (term) => getTermIndexLetter(term, lang) === selectedLetter
    );
  }, [categoryFilteredTerms, selectedLetter, lang]);

  // 若存在任何筛选条件或用户已展开，显示全部；否则默认首屏展示 18 条，支持一键展开全部 78 条
  const hasActiveFilter =
    globalSearchQuery.trim().length > 0 ||
    selectedCategory !== 'all' ||
    selectedLetter !== null ||
    savedOnly;

  const INITIAL_VISIBLE_COUNT = 18;
  const visibleTerms =
    hasActiveFilter || expandedAll
      ? finalTerms
      : finalTerms.slice(0, INITIAL_VISIBLE_COUNT);

  const hasMoreToExpand =
    !hasActiveFilter && !expandedAll && finalTerms.length > INITIAL_VISIBLE_COUNT;

  const handleResetAll = () => {
    setGlobalSearchQuery('');
    setSelectedCategory('all');
    setSelectedLetter(null);
    setSavedOnly(false);
  };

  const handleCardCopy = async (e: React.MouseEvent, term: GlossaryTerm) => {
    e.stopPropagation();
    const ok = await copyTextSafe(formatTermToolkitText(term));
    if (ok) {
      setCopiedId(term.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === term.id ? null : prev));
      }, 1800);
    }
  };

  const handleCardSave = (e: React.MouseEvent, termId: string) => {
    e.stopPropagation();
    toggleSaveTerm(termId);
  };

  const handleExportTxt = () => {
    if (finalTerms.length === 0) return;

    const now = new Date();
    const dateStamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
      2,
      '0'
    )}-${String(now.getDate()).padStart(2, '0')}`;

    const headerLines = [
      '========================================================================',
      '琉韵齐风 · 博山琉璃与“非遗+农业”中英双语文化术语表',
      'Liuyun Qifeng · Boshan Liuli & "ICH + Agriculture" Bilingual Glossary',
      `导出日期 / Exported: ${dateStamp} | 词条数 / Entries: ${finalTerms.length}`,
      selectedCategory !== 'all'
        ? `当前分类 / Category: ${getCategoryMeta(selectedCategory).labelZh} (${
            getCategoryMeta(selectedCategory).labelEn
          })`
        : '当前分类 / Category: 全部分类 (All Categories)',
      savedOnly ? '筛选条件 / Filter: 仅已收藏词条 (Saved Terms Only)' : '',
      globalSearchQuery.trim()
        ? `检索关键词 / Query: ${globalSearchQuery.trim()}`
        : '',
      '========================================================================',
      '',
    ].filter(Boolean);

    const bodyBlocks = finalTerms.map((term, idx) => {
      return `${String(idx + 1).padStart(2, '0')}. ${formatTermToolkitText(term)}`;
    });

    const content = '\uFEFF' + [...headerLines, bodyBlocks.join('\n\n------------------------------------------------------------------------\n\n')].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `liuyun-qifeng-glossary-${dateStamp}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportStatus(
      lang === 'zh'
        ? `已导出 ${finalTerms.length} 条双语术语 (.txt)`
        : `Exported ${finalTerms.length} bilingual terms (.txt)`
    );
    window.setTimeout(() => setExportStatus(null), 2600);
  };

  const fallbackTerms = useMemo(
    () =>
      FALLBACK_RECOMMEND_IDS.map((id) =>
        GLOSSARY_TERMS.find((t) => t.id === id)
      ).filter((t): t is GlossaryTerm => Boolean(t)),
    []
  );

  return (
    <section
      id="glossary"
      className="relative py-20 sm:py-24 bg-[#F7F4EE] text-[#1C2A30] border-t border-[#E3DACB]"
      aria-labelledby="glossary-heading"
    >
      {/* 顶部细宣纸装饰边线 */}
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C58E43]/40 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 展厅章回题头 */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFD6C7]">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-3">
              {/* 朱红章回方印 */}
              <span
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border-2 border-[#B84A39] text-[#B84A39] font-serif-editorial text-lg font-bold bg-[#B84A39]/5 select-none shrink-0"
                aria-hidden="true"
              >
                肆
              </span>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#1E4D5C]">
                {lang === 'zh'
                  ? '第四展厅 · 跨文化转译底座'
                  : 'Hall IV · Intercultural Translation Lexicon'}
              </span>
            </div>

            <h2
              id="glossary-heading"
              className="font-serif-editorial text-3xl sm:text-4xl font-bold tracking-tight text-[#122027]"
            >
              {lang === 'zh'
                ? '博山琉璃与“非遗+农业”中英双语文化术语库'
                : 'Boshan Liuli & “ICH + Agriculture” Bilingual Cultural Glossary'}
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#4A5A61] leading-relaxed">
              {lang === 'zh'
                ? '直面非遗传播“看不懂、听不懂”的前哨困境，系统收录 78 条专业中英文化词汇。每条词条均按“地道英文译名 + 一句话核心定义 + 工艺/直播/外贸双语例句”三件套编撰，支持全站正文随点随查与一键导出。'
                : 'Built to solve the “incomprehensible craft & opaque jargon” bottlenecks, this curated lexicon compiles 78 bilingual terms—each equipped with a three-part toolkit: authentic English equivalent, concise definition, and craft/livestream/export usage.'}
            </p>
          </div>

          {/* 馆藏统计卡片 */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="px-4 py-2.5 rounded-xl bg-[#FFFDF9] border border-[#E3DACB] shadow-xs">
              <div className="text-[11px] uppercase tracking-wider text-[#6E7C82]">
                {lang === 'zh' ? '收录专业术语' : 'Curated Terms'}
              </div>
              <div className="font-serif-editorial text-2xl font-bold text-[#1E4D5C] tabular-nums">
                {GLOSSARY_TERMS.length}
                <span className="text-xs font-sans font-normal text-[#6E7C82] ml-1">
                  {lang === 'zh' ? '条 · 6大类' : 'terms · 6 domains'}
                </span>
              </div>
            </div>

            <div className="px-4 py-2.5 rounded-xl bg-[#FFFDF9] border border-[#E3DACB] shadow-xs">
              <div className="text-[11px] uppercase tracking-wider text-[#6E7C82]">
                {lang === 'zh' ? '我的收藏词条' : 'Saved Lexicon'}
              </div>
              <div className="font-serif-editorial text-2xl font-bold text-[#B84A39] tabular-nums">
                {savedTermIds.length}
                <span className="text-xs font-sans font-normal text-[#6E7C82] ml-1">
                  {lang === 'zh' ? '条已存' : 'saved'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 强力双向检索与操作面板 */}
        <div className="mt-8 rounded-2xl bg-[#FFFDF9] border border-[#E3DACB] shadow-sm p-4 sm:p-6 space-y-5">
          {/* 第一行：实时检索框 + 收藏切换 + 导出 .txt */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#1E4D5C]/70"
                aria-hidden="true"
              />
              <input
                type="search"
                value={globalSearchQuery}
                onChange={(e) => {
                  setGlobalSearchQuery(e.target.value);
                  setSelectedLetter(null);
                }}
                placeholder={
                  lang === 'zh'
                    ? '实时搜索中文、拼音（如 huohou / th）、英文（如 grape / annealing）或释义...'
                    : 'Search in Chinese, Pinyin (e.g. huohou), English (e.g. grape, annealing), or definitions...'
                }
                className="w-full pl-11 pr-10 py-3 rounded-xl bg-[#F7F4EE]/80 border border-[#D8CFC0] text-sm text-[#122027] placeholder:text-[#7B878C] focus:bg-white focus:border-[#1E4D5C] focus:ring-2 focus:ring-[#1E4D5C]/20 focus:outline-none transition-all"
                aria-label={
                  lang === 'zh'
                    ? '检索双语文化术语库'
                    : 'Search bilingual cultural glossary'
                }
              />
              {globalSearchQuery && (
                <button
                  type="button"
                  onClick={() => setGlobalSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#6B777D] hover:text-[#122027] hover:bg-[#E8E1D5] transition-colors cursor-pointer"
                  aria-label={lang === 'zh' ? '清除搜索词' : 'Clear search query'}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSavedOnly((prev) => !prev)}
                className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                  savedOnly
                    ? 'bg-[#B84A39] text-white border-[#B84A39] shadow-xs'
                    : 'bg-[#F7F4EE] text-[#2A3A40] border-[#D8CFC0] hover:border-[#B84A39]/50 hover:text-[#B84A39]'
                }`}
                aria-pressed={savedOnly}
              >
                {savedOnly ? (
                  <BookmarkCheck className="w-4 h-4" />
                ) : (
                  <Bookmark className="w-4 h-4" />
                )}
                <span>
                  {lang === 'zh' ? '仅看已收藏' : 'Saved Only'}
                  <span className="ml-1 tabular-nums opacity-85">
                    ({savedTermIds.length})
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={handleExportTxt}
                disabled={finalTerms.length === 0}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-[#1E4D5C] text-[#FFFDF9] hover:bg-[#153945] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer shadow-xs"
              >
                <Download className="w-4 h-4" />
                <span>
                  {lang === 'zh' ? '导出词汇表 (.txt)' : 'Export Lexicon (.txt)'}
                </span>
              </button>
            </div>
          </div>

          {/* 导出成功提示条 */}
          {exportStatus && (
            <div
              role="status"
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#3F6A4E]/10 border border-[#3F6A4E]/30 text-xs font-medium text-[#2C4F38]"
            >
              <Check className="w-4 h-4 shrink-0" />
              <span>{exportStatus}</span>
            </div>
          )}

          {/* 第二行：热词快捷入口 + 命中统计 */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[#738086] font-medium mr-1">
                <Sparkles className="w-3.5 h-3.5 text-[#C58E43]" />
                {lang === 'zh' ? '热词快查：' : 'Quick tags:'}
              </span>
              {HOT_KEYWORDS.map((item) => {
                const qVal = lang === 'zh' ? item.queryZh : item.queryEn;
                const isCurrent =
                  globalSearchQuery.trim().toLowerCase() === qVal.toLowerCase();
                return (
                  <button
                    key={item.zh}
                    type="button"
                    onClick={() => {
                      setGlobalSearchQuery(isCurrent ? '' : qVal);
                      setSelectedLetter(null);
                    }}
                    className={`px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[#1E4D5C] text-white border-[#1E4D5C]'
                        : 'bg-[#F7F4EE] text-[#3B4C54] border-[#E2D9C9] hover:border-[#1E4D5C]/50 hover:text-[#1E4D5C]'
                    }`}
                  >
                    {lang === 'zh' ? item.zh : item.en}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 text-[#54646B] tabular-nums">
              <span>
                {lang === 'zh' ? (
                  <>
                    共命中{' '}
                    <strong className="text-[#122027] font-semibold">
                      {finalTerms.length}
                    </strong>{' '}
                    / {GLOSSARY_TERMS.length} 条术语
                  </>
                ) : (
                  <>
                    Showing{' '}
                    <strong className="text-[#122027] font-semibold">
                      {finalTerms.length}
                    </strong>{' '}
                    of {GLOSSARY_TERMS.length} terms
                  </>
                )}
              </span>

              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="inline-flex items-center gap-1 text-[#B84A39] hover:underline font-medium cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{lang === 'zh' ? '重置筛选' : 'Reset'}</span>
                </button>
              )}
            </div>
          </div>

          {/* 第三行：6 大分类胶囊筛选 */}
          <div className="pt-3 border-t border-[#ECE4D7] flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedLetter(null);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium border transition-all cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#122027] text-[#FFFDF9] border-[#122027] shadow-xs'
                  : 'bg-[#FFFDF9] text-[#3B4B52] border-[#D8CFC0] hover:border-[#122027]/40'
              }`}
            >
              <span>{lang === 'zh' ? '全部分类' : 'All Domains'}</span>
              <span className="tabular-nums opacity-75">
                {baseSearchedTerms.length}
              </span>
            </button>

            {GLOSSARY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              const count = categoryCounts[cat.id];
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(active ? 'all' : cat.id);
                    setSelectedLetter(null);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium border transition-all cursor-pointer ${
                    active
                      ? 'text-[#FFFDF9] shadow-xs'
                      : 'bg-[#FFFDF9] text-[#3B4B52] border-[#D8CFC0] hover:border-[#1E4D5C]/50'
                  }`}
                  style={
                    active
                      ? {
                          backgroundColor: cat.badgeColor,
                          borderColor: cat.badgeColor,
                        }
                      : undefined
                  }
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{
                      backgroundColor: active ? '#FFFDF9' : cat.badgeColor,
                    }}
                    aria-hidden="true"
                  />
                  <span>{lang === 'zh' ? cat.labelZh : cat.shortLabelEn}</span>
                  <span className="tabular-nums opacity-75">{count}</span>
                </button>
              );
            })}
          </div>

          {/* 第四行：A–Z 首字母快速定位条 */}
          <div className="pt-3 border-t border-[#ECE4D7]">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6D7B82]">
                {lang === 'zh'
                  ? 'A–Z 拼音首字母快速索引'
                  : 'A–Z Alphabetical Quick Index'}
              </span>
              {selectedLetter && (
                <button
                  type="button"
                  onClick={() => setSelectedLetter(null)}
                  className="text-[11px] font-medium text-[#1E4D5C] hover:text-[#B84A39] cursor-pointer"
                >
                  {lang === 'zh'
                    ? `取消字母「${selectedLetter}」筛选`
                    : `Clear letter "${selectedLetter}"`}
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1">
              <button
                type="button"
                onClick={() => setSelectedLetter(null)}
                className={`px-2.5 h-7 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                  selectedLetter === null
                    ? 'bg-[#1E4D5C] text-white border-[#1E4D5C]'
                    : 'bg-[#F7F4EE] text-[#4A5A61] border-[#E2D9C9] hover:border-[#1E4D5C]/50'
                }`}
              >
                {lang === 'zh' ? '全部' : 'ALL'}
              </button>

              {ALPHABET.map((letter) => {
                const available = availableLetters.has(letter);
                const active = selectedLetter === letter;
                return (
                  <button
                    key={letter}
                    type="button"
                    disabled={!available}
                    onClick={() =>
                      setSelectedLetter(active ? null : letter)
                    }
                    className={`w-7 h-7 rounded-md text-xs font-mono font-semibold border transition-colors ${
                      active
                        ? 'bg-[#B84A39] text-white border-[#B84A39] cursor-pointer'
                        : available
                        ? 'bg-[#FFFDF9] text-[#22323A] border-[#DFD6C7] hover:border-[#1E4D5C] hover:text-[#1E4D5C] cursor-pointer'
                        : 'bg-[#F7F4EE]/50 text-[#B7B0A4] border-[#ECE6DB] cursor-not-allowed'
                    }`}
                    aria-label={
                      lang === 'zh'
                        ? `筛选拼音首字母 ${letter}`
                        : `Filter by letter ${letter}`
                    }
                  >
                    {letter}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 双语词条卡片网格 / 零结果引导 */}
        {visibleTerms.length === 0 ? (
          <div className="mt-8 rounded-2xl bg-[#FFFDF9] border border-[#E3DACB] p-8 sm:p-12 text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#1E4D5C]/10 text-[#1E4D5C] flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="font-serif-editorial text-xl font-semibold text-[#122027]">
              {savedOnly && savedTermIds.length === 0
                ? lang === 'zh'
                  ? '您还没有收藏任何术语'
                  : 'Your saved lexicon is empty'
                : lang === 'zh'
                ? '未找到完全匹配的文化术语'
                : 'No matching cultural terms found'}
            </h3>
            <p className="mt-2 text-sm text-[#5A6A71] max-w-md mx-auto">
              {savedOnly && savedTermIds.length === 0
                ? lang === 'zh'
                  ? '浏览词条卡片或点击展厅正文中的行内术语时，可随时点击书签图标收藏，方便日后学习与一键导出。'
                  : 'Click the bookmark icon on any glossary card or inside the term drawer to build your personal bilingual reference list.'
                : lang === 'zh'
                ? '可尝试输入更简短的中文词根、拼音首字母（如 th、hh、bsll）或英文关键词，或直接浏览以下精选词条：'
                : 'Try a shorter keyword, Pinyin initials (e.g. th, hh, bsll), or reset filters—or jump directly into these curated terms:'}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium bg-[#1E4D5C] text-white hover:bg-[#153945] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{lang === 'zh' ? '重置全部筛选' : 'Reset All Filters'}</span>
              </button>
            </div>

            <div className="mt-6 pt-6 border-t border-[#ECE4D7] flex flex-wrap justify-center gap-2">
              {fallbackTerms.map((term) => (
                <button
                  key={term.id}
                  type="button"
                  onClick={() => openTerm(term.id)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#F7F4EE] border border-[#DFD6C7] text-[#1E4D5C] hover:border-[#1E4D5C] hover:bg-white transition-colors cursor-pointer"
                >
                  {term.zh} · {term.en.split('(')[0].trim()}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {visibleTerms.map((term) => {
                const cat = getCategoryMeta(term.category);
                const saved = isTermSaved(term.id);
                const isCopied = copiedId === term.id;

                return (
                  <article
                    key={term.id}
                    onClick={() => openTerm(term.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openTerm(term.id);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`${term.zh} ${term.en} — ${
                      lang === 'zh' ? '点击查看完整双语详卡' : 'Open full bilingual card'
                    }`}
                    className="group relative flex flex-col justify-between rounded-2xl bg-[#FFFDF9] border border-[#E3DACB] hover:border-[#1E4D5C]/55 hover:shadow-md transition-all duration-200 p-5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D5C]"
                  >
                    {/* 顶部色标与快捷图标 */}
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#F7F4EE] text-[#3B4B52] border border-[#E6DDD0]">
                          <span
                            className="w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: cat.badgeColor }}
                            aria-hidden="true"
                          />
                          {lang === 'zh' ? cat.shortLabelZh : cat.shortLabelEn}
                        </span>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={(e) => handleCardCopy(e, term)}
                            className="p-1.5 rounded-lg text-[#6B787F] hover:text-[#1E4D5C] hover:bg-[#1E4D5C]/8 transition-colors cursor-pointer"
                            title={
                              lang === 'zh'
                                ? '复制双语三件套'
                                : 'Copy 3-part bilingual card'
                            }
                            aria-label={
                              lang === 'zh'
                                ? `复制 ${term.zh} 双语三件套`
                                : `Copy ${term.en} bilingual card`
                            }
                          >
                            {isCopied ? (
                              <Check className="w-3.5 h-3.5 text-[#3F6A4E]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={(e) => handleCardSave(e, term.id)}
                            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                              saved
                                ? 'text-[#B84A39] bg-[#B84A39]/10'
                                : 'text-[#6B787F] hover:text-[#B84A39] hover:bg-[#B84A39]/8'
                            }`}
                            title={
                              saved
                                ? lang === 'zh'
                                  ? '取消收藏'
                                  : 'Remove from saved'
                                : lang === 'zh'
                                ? '收藏此术语'
                                : 'Save this term'
                            }
                            aria-label={
                              saved
                                ? lang === 'zh'
                                  ? `取消收藏 ${term.zh}`
                                  : `Unsave ${term.en}`
                                : lang === 'zh'
                                ? `收藏 ${term.zh}`
                                : `Save ${term.en}`
                            }
                          >
                            {saved ? (
                              <BookmarkCheck className="w-3.5 h-3.5" />
                            ) : (
                              <Bookmark className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* 词条双语主标题 */}
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <h3 className="font-serif-editorial text-xl font-bold text-[#122027] group-hover:text-[#1E4D5C] transition-colors">
                          {renderHighlighted(term.zh, globalSearchQuery)}
                        </h3>
                        <span className="text-xs text-[#8A7A62] font-medium">
                          {renderHighlighted(term.pinyin, globalSearchQuery)}
                        </span>
                      </div>

                      <p className="mt-1 text-sm font-medium text-[#1E4D5C] leading-snug">
                        {renderHighlighted(term.en, globalSearchQuery)}
                      </p>

                      {/* 一句话核心定义 */}
                      <p className="mt-3 text-[13px] leading-relaxed text-[#4C5C63] line-clamp-3">
                        {renderHighlighted(
                          lang === 'zh' ? term.shortDefZh : term.shortDefEn,
                          globalSearchQuery
                        )}
                      </p>
                    </div>

                    {/* 卡片底部详卡指引 */}
                    <div className="mt-4 pt-3 border-t border-[#EFE9DD] flex items-center justify-between text-xs">
                      <span className="text-[#7E8A8F] truncate pr-2">
                        {isCopied
                          ? lang === 'zh'
                            ? '✓ 已复制三件套文本'
                            : '✓ 3-part card copied'
                          : lang === 'zh'
                          ? '含场景双语例句'
                          : 'Includes contextual example'}
                      </span>
                      <span className="inline-flex items-center gap-0.5 font-medium text-[#1E4D5C] group-hover:text-[#B84A39] transition-colors shrink-0">
                        <span>{lang === 'zh' ? '详卡' : 'Details'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* 展开全部 / 收起控制按钮（仅在无筛选状态展示） */}
            {!hasActiveFilter && finalTerms.length > INITIAL_VISIBLE_COUNT && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setExpandedAll((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium bg-[#FFFDF9] text-[#122027] border border-[#D4CBB9] hover:border-[#1E4D5C] hover:text-[#1E4D5C] shadow-xs transition-all cursor-pointer"
                >
                  {hasMoreToExpand ? (
                    <>
                      <span>
                        {lang === 'zh'
                          ? `展开查看全部 ${finalTerms.length} 条双语文化术语`
                          : `Show all ${finalTerms.length} bilingual cultural terms`}
                      </span>
                      <ChevronDown className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      <span>
                        {lang === 'zh'
                          ? '收起至精选前 18 条视图'
                          : 'Collapse to top 18 preview'}
                      </span>
                      <ChevronUp className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default GlossarySection;
