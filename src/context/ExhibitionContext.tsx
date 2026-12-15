import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type Lang = 'zh' | 'en';

export interface ExhibitionContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  anonymousMode: boolean;
  setAnonymousMode: (value: boolean) => void;
  toggleAnonymousMode: () => void;
  activeTermId: string | null;
  openTerm: (id: string) => void;
  closeTerm: () => void;
  savedTermIds: string[];
  toggleSaveTerm: (id: string) => void;
  isTermSaved: (id: string) => boolean;
  globalSearchQuery: string;
  setGlobalSearchQuery: (query: string) => void;
  scrollToSection: (sectionId: string) => void;
}

const SAVED_TERMS_STORAGE_KEY = 'liuyun_qifeng_saved_terms_v1';

const ExhibitionContext = createContext<ExhibitionContextValue | null>(null);

function readSavedTermsFromStorage(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SAVED_TERMS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === 'string');
    }
    return [];
  } catch {
    return [];
  }
}

export const ExhibitionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>('zh');
  const [anonymousMode, setAnonymousModeState] = useState<boolean>(false);
  const [activeTermId, setActiveTermId] = useState<string | null>(null);
  const [savedTermIds, setSavedTermIds] = useState<string[]>(() => readSavedTermsFromStorage());
  const [globalSearchQuery, setGlobalSearchQueryState] = useState<string>('');

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    }
  }, [lang]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(SAVED_TERMS_STORAGE_KEY, JSON.stringify(savedTermIds));
    } catch {
      // 忽略无痕模式或配额限制下的写入异常
    }
  }, [savedTermIds]);

  const setLang = useCallback((nextLang: Lang) => {
    setLangState(nextLang);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'zh' ? 'en' : 'zh'));
  }, []);

  const setAnonymousMode = useCallback((value: boolean) => {
    setAnonymousModeState(value);
  }, []);

  const toggleAnonymousMode = useCallback(() => {
    setAnonymousModeState((prev) => !prev);
  }, []);

  const openTerm = useCallback((id: string) => {
    setActiveTermId(id);
  }, []);

  const closeTerm = useCallback(() => {
    setActiveTermId(null);
  }, []);

  const toggleSaveTerm = useCallback((id: string) => {
    setSavedTermIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const isTermSaved = useCallback(
    (id: string) => savedTermIds.includes(id),
    [savedTermIds],
  );

  const setGlobalSearchQuery = useCallback((query: string) => {
    setGlobalSearchQueryState(query);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    if (typeof document === 'undefined') return;
    const cleanId = sectionId.replace(/^#/, '');
    const target = document.getElementById(cleanId);
    if (!target) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const navOffset = 76;
    const top = target.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, []);

  const value = useMemo<ExhibitionContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
      anonymousMode,
      setAnonymousMode,
      toggleAnonymousMode,
      activeTermId,
      openTerm,
      closeTerm,
      savedTermIds,
      toggleSaveTerm,
      isTermSaved,
      globalSearchQuery,
      setGlobalSearchQuery,
      scrollToSection,
    }),
    [
      lang,
      setLang,
      toggleLang,
      anonymousMode,
      setAnonymousMode,
      toggleAnonymousMode,
      activeTermId,
      openTerm,
      closeTerm,
      savedTermIds,
      toggleSaveTerm,
      isTermSaved,
      globalSearchQuery,
      setGlobalSearchQuery,
      scrollToSection,
    ],
  );

  return <ExhibitionContext.Provider value={value}>{children}</ExhibitionContext.Provider>;
};

export function useExhibition(): ExhibitionContextValue {
  const ctx = useContext(ExhibitionContext);
  if (!ctx) {
    throw new Error('useExhibition must be used within an ExhibitionProvider');
  }
  return ctx;
}
