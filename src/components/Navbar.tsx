import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Eye,
  EyeOff,
  Globe,
  Menu,
  Search,
  Sparkles,
  X,
  ArrowRight,
} from 'lucide-react';
import { useExhibition } from '../context/ExhibitionContext';
import { SITE_META } from '../data/exhibitionData';
import {
  GLOSSARY_TERMS,
  getCategoryMeta,
  searchGlossaryTerms,
} from '../data/glossaryTerms';

interface NavItem {
  id: string;
  zh: string;
  en: string;
  num: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'history', zh: '历史文化', en: 'History', num: '壹' },
  { id: 'craft', zh: '手工工艺', en: 'Craft', num: '贰' },
  { id: 'agriculture', zh: '合作社与农产', en: 'Agriculture', num: '叁' },
  { id: 'glossary', zh: '双语术语库', en: 'Glossary', num: '肆' },
  { id: 'quiz', zh: '文化问答', en: 'Quiz', num: '伍' },
];

const QUICK_SUGGESTIONS = [
  { zh: '退火', en: 'Annealing', query: '退火' },
  { zh: '火候', en: 'huohou', query: 'huohou' },
  { zh: '渔洋紫葡萄', en: 'grape', query: 'grape' },
];

export const Navbar: React.FC = () => {
  const {
    lang,
    toggleLang,
    anonymousMode,
    toggleAnonymousMode,
    openTerm,
    savedTermIds,
    globalSearchQuery,
    setGlobalSearchQuery,
    scrollToSection,
  } = useExhibition();

  const [activeSection, setActiveSection] = useState<string>('hero');
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState<boolean>(false);

  // 顶栏搜索框本地输入与下拉状态
  const [searchInput, setSearchInput] = useState<string>(globalSearchQuery);
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const mobileSearchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);

  // 当外部清空或更新 globalSearchQuery 时保持同步
  useEffect(() => {
    setSearchInput(globalSearchQuery);
  }, [globalSearchQuery]);

  // 滚动高亮当前展厅 & 玻璃质感加深
  useEffect(() => {
    const sectionIds = ['hero', ...NAV_ITEMS.map((item) => item.id), 'fieldwork'];

    const handleScroll = () => {
      setScrolled(window.scrollY > 18);

      const scrollMarker = window.scrollY + 140;
      let current = 'hero';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        if (scrollMarker >= top) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 点击搜索框外部关闭下拉
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const inDesktop = searchContainerRef.current?.contains(target) ?? false;
      const inMobile = mobileSearchContainerRef.current?.contains(target) ?? false;
      if (!inDesktop && !inMobile) {
        setDropdownOpen(false);
        setHighlightedIndex(-1);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 实时匹配全部结果与前 6 条下拉候选
  const matchedTerms = useMemo(() => {
    const trimmed = searchInput.trim();
    if (!trimmed) return [];
    return searchGlossaryTerms(trimmed);
  }, [searchInput]);

  const topMatches = useMemo(() => matchedTerms.slice(0, 6), [matchedTerms]);

  const handleSelectTerm = (termId: string) => {
    openTerm(termId);
    setDropdownOpen(false);
    setHighlightedIndex(-1);
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
  };

  const handleViewAllInGlossary = () => {
    setGlobalSearchQuery(searchInput.trim());
    setDropdownOpen(false);
    setHighlightedIndex(-1);
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
    scrollToSection('glossary');
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setDropdownOpen(false);
      setHighlightedIndex(-1);
      searchInputRef.current?.blur();
      mobileSearchInputRef.current?.blur();
      return;
    }

    if (!searchInput.trim()) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setDropdownOpen(true);
      setHighlightedIndex((prev) =>
        topMatches.length === 0 ? -1 : (prev + 1) % topMatches.length,
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setDropdownOpen(true);
      setHighlightedIndex((prev) =>
        topMatches.length === 0
          ? -1
          : prev <= 0
            ? topMatches.length - 1
            : prev - 1,
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (highlightedIndex >= 0 && topMatches[highlightedIndex]) {
        handleSelectTerm(topMatches[highlightedIndex].id);
      } else {
        handleViewAllInGlossary();
      }
    }
  };

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
    scrollToSection(id);
  };

  const handleBookmarkClick = () => {
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
    scrollToSection('glossary');
  };

  const toggleMobileSearch = () => {
    setMobileMenuOpen(false);
    setMobileSearchOpen((prev) => {
      const next = !prev;
      if (next) {
        setTimeout(() => mobileSearchInputRef.current?.focus(), 20);
      } else {
        setDropdownOpen(false);
      }
      return next;
    });
  };

  const renderSearchDropdown = (isMobile: boolean) => {
    if (!dropdownOpen || searchInput.trim().length === 0) return null;
    return (
      <div
        role="listbox"
        aria-label={lang === 'zh' ? '匹配术语建议' : 'Matching glossary terms'}
        className={
          isMobile
            ? 'mt-2 w-full rounded-xl bg-[#FFFDF9] text-[#1D2428] border border-[#E3DCCF] shadow-[0_18px_42px_rgba(12,24,30,0.34)] overflow-hidden z-50'
            : 'absolute right-0 mt-2 w-[340px] max-w-[calc(100vw-2rem)] rounded-xl bg-[#FFFDF9] text-[#1D2428] border border-[#E3DCCF] shadow-[0_18px_42px_rgba(12,24,30,0.34)] overflow-hidden z-50'
        }
      >
        <div className="px-3.5 py-2 bg-[#F7F4EE] border-b border-[#E3DCCF] flex items-center justify-between text-[11px] text-[#4A555C]">
          <span className="font-medium flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#B84A39]" />
            {lang === 'zh'
              ? `瞬时匹配 ${matchedTerms.length} 条术语`
              : `${matchedTerms.length} instant matches`}
          </span>
          <span className="text-[#6E7880]">
            {lang === 'zh' ? '点击展开双语卡' : 'Click to inspect'}
          </span>
        </div>

        {topMatches.length > 0 ? (
          <ul className="divide-y divide-[#EFE9DC] max-h-[320px] overflow-y-auto">
            {topMatches.map((term, idx) => {
              const cat = getCategoryMeta(term.category);
              const isHighlighted = idx === highlightedIndex;
              return (
                <li key={term.id} role="option" aria-selected={isHighlighted}>
                  <button
                    type="button"
                    onClick={() => handleSelectTerm(term.id)}
                    onMouseEnter={() => setHighlightedIndex(idx)}
                    className={`w-full text-left px-3.5 py-2.5 transition-colors cursor-pointer flex flex-col gap-0.5 ${
                      isHighlighted ? 'bg-[#F3EDE1]' : 'hover:bg-[#F7F4EE]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-1.5 min-w-0">
                        <span className="font-serif-editorial font-bold text-sm text-[#122027] truncate">
                          {term.zh}
                        </span>
                        <span className="text-[11px] text-[#6E7880] truncate">
                          {term.pinyin}
                        </span>
                      </div>
                      <span
                        className="shrink-0 text-[10px] font-medium px-1.5 py-0.5 rounded text-[#FFFDF9]"
                        style={{ backgroundColor: cat.badgeColor }}
                      >
                        {lang === 'zh' ? cat.shortLabelZh : cat.shortLabelEn}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-[#1E4D5C] truncate">
                      {term.en}
                    </span>
                    <span className="text-[11px] text-[#4A555C] line-clamp-1">
                      {lang === 'zh' ? term.shortDefZh : term.shortDefEn}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="p-4 text-center">
            <p className="text-xs text-[#4A555C]">
              {lang === 'zh'
                ? `未找到与“${searchInput.trim()}”直接匹配的词条`
                : `No direct match for "${searchInput.trim()}"`}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5">
              {QUICK_SUGGESTIONS.map((item) => (
                <button
                  key={item.query}
                  type="button"
                  onClick={() => setSearchInput(item.query)}
                  className="text-[11px] px-2 py-1 rounded-full bg-[#F7F4EE] border border-[#E3DCCF] text-[#1E4D5C] hover:border-[#1E4D5C] cursor-pointer"
                >
                  {lang === 'zh' ? item.zh : item.en}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleViewAllInGlossary}
          className="w-full px-3.5 py-2.5 bg-[#122027] hover:bg-[#1E4D5C] text-[#F3EFE7] text-xs font-medium flex items-center justify-between transition-colors cursor-pointer"
        >
          <span>
            {lang === 'zh'
              ? `在双语术语库查看全部结果（${matchedTerms.length}）`
              : `View all ${matchedTerms.length} results in Glossary`}
          </span>
          <ArrowRight className="w-3.5 h-3.5 text-[#E8C589]" />
        </button>
      </div>
    );
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#122027]/95 backdrop-blur-md shadow-[0_6px_28px_rgba(10,18,22,0.32)] border-b border-[#C58E43]/25'
          : 'bg-[#122027]/88 backdrop-blur-md border-b border-[#C58E43]/15'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="h-[64px] sm:h-[68px] flex items-center justify-between gap-2 sm:gap-3 min-w-0">
          {/* 左侧：传统朱印感品牌标识 */}
          <button
            type="button"
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-2 sm:gap-2.5 min-w-0 shrink group cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58E43] rounded-md py-1"
            aria-label={
              lang === 'zh'
                ? '返回云端展厅序厅'
                : 'Back to digital exhibition hero'
            }
          >
            <span
              className="seal-stamp w-8 h-8 sm:w-9 sm:h-9 text-sm sm:text-base shrink-0 transition-transform duration-300 group-hover:scale-105"
              aria-hidden="true"
            >
              琉
            </span>
            <span className="flex flex-col leading-tight min-w-0">
              <span className="font-serif-editorial text-sm sm:text-base font-bold tracking-wider text-[#F3EFE7] group-hover:text-[#E8C589] transition-colors truncate">
                {SITE_META.brand[lang]}
              </span>
              <span className="text-[10px] tracking-[0.14em] uppercase text-[#B6C2C7]/85 hidden sm:block truncate">
                {lang === 'zh' ? 'Glaze & Qi Digital Hall' : '博山琉璃云端展厅'}
              </span>
            </span>
          </button>

          {/* 中部偏左：五大展厅导航锚点（桌面端） */}
          <nav
            aria-label={lang === 'zh' ? '展厅主导航' : 'Exhibition halls navigation'}
            className="hidden xl:flex items-center gap-0.5 shrink-0"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-2.5 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-[#F6DCAA] bg-[#1E4D5C]/45'
                      : 'text-[#D6DFE3] hover:text-[#FFFDF9] hover:bg-white/5'
                  }`}
                >
                  <span className="text-[11px] font-serif-editorial text-[#C58E43] mr-1 opacity-85">
                    {item.num}
                  </span>
                  <span>{lang === 'zh' ? item.zh : item.en}</span>
                  {isActive && (
                    <span
                      className="absolute bottom-0.5 left-2.5 right-2.5 h-[2px] rounded-full bg-gradient-to-r from-[#C58E43] via-[#E8C589] to-[#B84A39]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* 中右：全局术语瞬时搜索框（平板与桌面端内联展示，移动端点击图标展开独立宽屏搜索行） */}
          <div
            ref={searchContainerRef}
            className="hidden sm:block relative flex-1 min-w-0 max-w-[260px] xl:max-w-[248px]"
          >
            <div className="relative flex items-center">
              <Search
                className="w-4 h-4 text-[#C58E43]/90 absolute left-3 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={searchInput}
                onFocus={() => setDropdownOpen(true)}
                onChange={(e) => {
                  const next = e.target.value;
                  setSearchInput(next);
                  setDropdownOpen(true);
                  setHighlightedIndex(-1);
                }}
                onKeyDown={handleSearchKeyDown}
                placeholder={
                  lang === 'zh'
                    ? `搜${GLOSSARY_TERMS.length}术语：中/拼音/EN`
                    : `Search ${GLOSSARY_TERMS.length} terms (ZH/EN)`
                }
                aria-label={
                  lang === 'zh'
                    ? '全局双语术语瞬时搜索框'
                    : 'Global bilingual glossary instant search'
                }
                aria-expanded={dropdownOpen && searchInput.trim().length > 0}
                aria-autocomplete="list"
                className="w-full h-9 pl-9 pr-8 rounded-full bg-[#1A2D36]/95 border border-[#C58E43]/30 text-xs sm:text-[13px] text-[#F3EFE7] placeholder:text-[#9AAEB6] focus:border-[#C58E43] focus:bg-[#1E343F] transition-colors"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput('');
                    setGlobalSearchQuery('');
                    setHighlightedIndex(-1);
                    searchInputRef.current?.focus();
                  }}
                  aria-label={lang === 'zh' ? '清空搜索' : 'Clear search'}
                  className="absolute right-2.5 p-0.5 rounded-full text-[#9AAEB6] hover:text-[#FFFDF9] hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {renderSearchDropdown(false)}
          </div>

          {/* 右侧控制组 */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* 移动端搜索触发按钮（< sm 显示，避免 390px 顶栏拥挤溢出） */}
            <button
              type="button"
              onClick={toggleMobileSearch}
              aria-expanded={mobileSearchOpen}
              aria-label={
                lang === 'zh'
                  ? mobileSearchOpen
                    ? '收起术语搜索栏'
                    : '展开术语搜索栏'
                  : mobileSearchOpen
                    ? 'Close glossary search'
                    : 'Open glossary search'
              }
              className={`sm:hidden h-9 w-9 rounded-lg border inline-flex items-center justify-center transition-colors cursor-pointer ${
                mobileSearchOpen
                  ? 'bg-[#1E4D5C] border-[#C58E43] text-[#F6DCAA]'
                  : 'bg-[#1A2D36] hover:bg-[#243E4A] border-[#C58E43]/30 text-[#E5BE7C]'
              }`}
            >
              <Search className="w-4 h-4" />
            </button>

            {/* ZH / EN 语言切换 */}
            <button
              type="button"
              onClick={toggleLang}
              className="h-9 px-2 sm:px-2.5 rounded-lg bg-[#1A2D36] hover:bg-[#243E4A] border border-[#C58E43]/30 text-xs font-semibold text-[#F3EFE7] inline-flex items-center gap-1 sm:gap-1.5 transition-colors cursor-pointer"
              aria-label={
                lang === 'zh' ? '切换为英文界面' : 'Switch interface to Chinese'
              }
              title={lang === 'zh' ? '切换中英文 / Toggle Language' : 'Switch to Chinese'}
            >
              <Globe className="w-3.5 h-3.5 text-[#C58E43] hidden sm:inline-block" aria-hidden="true" />
              <span className={lang === 'zh' ? 'text-[#F6DCAA]' : 'text-[#9AAEB6]'}>
                ZH
              </span>
              <span className="text-[#5C727C]">/</span>
              <span className={lang === 'en' ? 'text-[#F6DCAA]' : 'text-[#9AAEB6]'}>
                EN
              </span>
            </button>

            {/* 评审匿名模式开关（桌面和平板直接露出） */}
            <button
              type="button"
              onClick={toggleAnonymousMode}
              aria-pressed={anonymousMode}
              className={`hidden md:inline-flex h-9 px-2.5 rounded-lg border text-xs font-medium items-center gap-1.5 transition-all cursor-pointer ${
                anonymousMode
                  ? 'bg-[#B84A39]/20 border-[#B84A39] text-[#FFD8D0]'
                  : 'bg-[#1A2D36] hover:bg-[#243E4A] border-white/12 text-[#D6DFE3]'
              }`}
              title={
                lang === 'zh'
                  ? '开启后自动隐去学校名、师生名单及含校旗照片'
                  : 'Hide university, member names & photos with flags for blind review'
              }
            >
              {anonymousMode ? (
                <EyeOff className="w-3.5 h-3.5 text-[#FF9B8C]" aria-hidden="true" />
              ) : (
                <Eye className="w-3.5 h-3.5 text-[#9AAEB6]" aria-hidden="true" />
              )}
              <span>{lang === 'zh' ? '评审匿名' : 'Anon'}</span>
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  anonymousMode ? 'bg-[#FF8A7A]' : 'bg-[#5E7680]'
                }`}
                aria-hidden="true"
              />
            </button>

            {/* 术语收藏夹徽标 */}
            <button
              type="button"
              onClick={handleBookmarkClick}
              className="relative h-9 px-2 sm:px-2.5 rounded-lg bg-[#1A2D36] hover:bg-[#243E4A] border border-white/12 text-[#F3EFE7] inline-flex items-center gap-1 sm:gap-1.5 transition-colors cursor-pointer"
              aria-label={
                lang === 'zh'
                  ? `已收藏 ${savedTermIds.length} 条术语，点击前往术语库`
                  : `${savedTermIds.length} saved terms, jump to glossary`
              }
              title={
                lang === 'zh'
                  ? '查看已收藏双语术语'
                  : 'View saved bilingual terms'
              }
            >
              <Bookmark
                className={`w-4 h-4 ${
                  savedTermIds.length > 0
                    ? 'text-[#C58E43] fill-[#C58E43]/30'
                    : 'text-[#B6C2C7]'
                }`}
                aria-hidden="true"
              />
              <span className="tabular-nums text-xs font-semibold text-[#F6DCAA]">
                {savedTermIds.length}
              </span>
            </button>

            {/* 移动端抽屉触发按钮 */}
            <button
              type="button"
              onClick={() => {
                setMobileSearchOpen(false);
                setMobileMenuOpen((prev) => !prev);
              }}
              aria-expanded={mobileMenuOpen}
              aria-label={
                lang === 'zh'
                  ? mobileMenuOpen
                    ? '关闭导航菜单'
                    : '打开导航菜单'
                  : mobileMenuOpen
                    ? 'Close navigation menu'
                    : 'Open navigation menu'
              }
              className="xl:hidden h-9 w-9 rounded-lg bg-[#1A2D36] hover:bg-[#243E4A] border border-white/12 text-[#F3EFE7] inline-flex items-center justify-center cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 移动端独立展开的全局双语术语搜索栏（< sm） */}
      {mobileSearchOpen && (
        <div
          ref={mobileSearchContainerRef}
          className="sm:hidden bg-[#122027] border-t border-[#C58E43]/20 px-3 py-3 shadow-xl"
        >
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-[#C58E43]/90 absolute left-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={mobileSearchInputRef}
              type="search"
              value={searchInput}
              onFocus={() => setDropdownOpen(true)}
              onChange={(e) => {
                const next = e.target.value;
                setSearchInput(next);
                setDropdownOpen(true);
                setHighlightedIndex(-1);
              }}
              onKeyDown={handleSearchKeyDown}
              placeholder={
                lang === 'zh'
                  ? `搜 ${GLOSSARY_TERMS.length} 条术语：中文/拼音/EN`
                  : `Search ${GLOSSARY_TERMS.length} terms (ZH/Pinyin/EN)`
              }
              aria-label={
                lang === 'zh'
                  ? '移动端全局双语术语搜索框'
                  : 'Mobile global bilingual glossary search'
              }
              className="w-full h-10 pl-9 pr-9 rounded-full bg-[#1A2D36] border border-[#C58E43]/40 text-sm text-[#F3EFE7] placeholder:text-[#9AAEB6] focus:border-[#C58E43]"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput('');
                  setGlobalSearchQuery('');
                  setHighlightedIndex(-1);
                  mobileSearchInputRef.current?.focus();
                }}
                aria-label={lang === 'zh' ? '清空搜索' : 'Clear search'}
                className="absolute right-2.5 p-1 rounded-full text-[#9AAEB6] hover:text-[#FFFDF9] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          {renderSearchDropdown(true)}
        </div>
      )}

      {/* 评审匿名状态轻量提示条 */}
      {anonymousMode && (
        <div className="bg-[#B84A39]/92 text-[#FFFDF9] text-[11px] sm:text-xs py-1.5 px-4 text-center border-t border-white/15">
          <span className="inline-flex items-center gap-1.5">
            <EyeOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{SITE_META.attributionAnonymous.notice[lang]}</span>
          </span>
        </div>
      )}

      {/* 移动端与中等宽度展厅抽屉菜单 */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#122027] border-t border-[#C58E43]/20 px-4 pt-3 pb-5 shadow-2xl">
          <nav
            aria-label={lang === 'zh' ? '移动端展厅导航' : 'Mobile exhibition navigation'}
            className="grid grid-cols-1 sm:grid-cols-2 gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1E4D5C]/60 text-[#F6DCAA] border border-[#C58E43]/35'
                      : 'bg-[#1A2D36]/80 text-[#D6DFE3] hover:bg-[#1E343F]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="font-serif-editorial text-xs text-[#C58E43]">
                      {item.num}
                    </span>
                    <span>{lang === 'zh' ? item.zh : item.en}</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-65" />
                </button>
              );
            })}
          </nav>

          {/* 移动端评审匿名切换 */}
          <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
            <div className="text-xs text-[#B6C2C7]">
              {lang === 'zh'
                ? '评审匿名模式（隐藏校名、成员与校旗实拍）'
                : 'Anonymous Review Mode (masks school & flags)'}
            </div>
            <button
              type="button"
              onClick={toggleAnonymousMode}
              aria-pressed={anonymousMode}
              className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                anonymousMode
                  ? 'bg-[#B84A39] border-[#FF9B8C]/40 text-[#FFFDF9]'
                  : 'bg-[#1A2D36] border-white/15 text-[#D6DFE3]'
              }`}
            >
              {anonymousMode
                ? lang === 'zh'
                  ? '已开启'
                  : 'ON'
                : lang === 'zh'
                  ? '已关闭'
                  : 'OFF'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
