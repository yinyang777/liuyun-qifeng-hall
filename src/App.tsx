import React from 'react';
import { ExhibitionProvider, useExhibition } from './context/ExhibitionContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HistoryCultureSection } from './components/HistoryCultureSection';
import { CraftProcessSection } from './components/CraftProcessSection';
import { AgricultureSection } from './components/AgricultureSection';
import { GlossarySection } from './components/GlossarySection';
import { QuizSection } from './components/QuizSection';
import { FieldworkAndFooter } from './components/FieldworkAndFooter';
import { TermDrawer } from './components/TermDrawer';

const ExhibitionShell: React.FC = () => {
  const { lang } = useExhibition();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-paper)] text-[var(--ink-primary)] font-sans-body">
      {/* 无障碍跳转主内容链接 */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--bg-kiln)] focus:text-[#F3D79B] focus:border focus:border-[var(--accent-amber)] focus:shadow-lg text-sm font-medium"
      >
        {lang === 'zh' ? '跳至展厅主内容' : 'Skip to main exhibition content'}
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <HistoryCultureSection />
        <CraftProcessSection />
        <AgricultureSection />
        <GlossarySection />
        <QuizSection />
        <FieldworkAndFooter />
      </main>

      <TermDrawer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ExhibitionProvider>
      <ExhibitionShell />
    </ExhibitionProvider>
  );
};

export default App;
