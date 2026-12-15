import React from 'react';
import { BookOpen } from 'lucide-react';
import { useExhibition } from '../context/ExhibitionContext';
import { getTermById } from '../data/glossaryTerms';

export interface TermInlineProps {
  termId: string;
  children?: React.ReactNode;
  variant?: 'light' | 'dark';
}

export const TermInline: React.FC<TermInlineProps> = ({
  termId,
  children,
  variant = 'light',
}) => {
  const { openTerm, lang } = useExhibition();
  const term = getTermById(termId);

  if (!term) {
    return <span>{children ?? termId}</span>;
  }

  const label = children ?? (lang === 'zh' ? term.zh : term.en);
  const secondaryLabel = lang === 'zh' ? term.en : `${term.zh} · ${term.pinyin}`;
  const hintText =
    lang === 'zh' ? '点击展开双语术语卡' : 'Click for bilingual term card';

  const colorClasses =
    variant === 'dark'
      ? 'text-[#E5BE7C] border-[#C58E43]/70 hover:text-[#F6DCAA] hover:border-[#E5BE7C] hover:bg-[#C58E43]/15 focus-visible:ring-[#C58E43]/70'
      : 'text-[#1E4D5C] border-[#1E4D5C]/60 hover:text-[#143540] hover:border-[#B84A39] hover:bg-[#1E4D5C]/8 focus-visible:ring-[#1E4D5C]/50';

  return (
    <span className="relative inline-block group/term align-baseline">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          openTerm(term.id);
        }}
        className={`inline-flex items-baseline gap-0.5 px-1 -mx-0.5 rounded-sm border-b-[1.5px] border-dotted font-medium transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 ${colorClasses}`}
        aria-label={`${term.zh} (${term.en}) — ${hintText}`}
      >
        <span>{label}</span>
        <BookOpen
          className="inline-block w-3 h-3 opacity-70 shrink-0 translate-y-[1px]"
          aria-hidden="true"
        />
      </button>

      {/* 悬停轻提示浮层（桌面端悬停或键盘聚焦显示） */}
      <span
        role="tooltip"
        className="pointer-events-none invisible opacity-0 group-hover/term:visible group-hover/term:opacity-100 group-focus-within/term:visible group-focus-within/term:opacity-100 transition-all duration-200 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-40 w-max max-w-[260px] rounded-lg px-3 py-2 text-left shadow-xl border bg-[#122027] text-[#F7F4EE] border-[#C58E43]/35"
      >
        <span className="block text-[11px] font-medium text-[#E5BE7C] leading-snug break-words whitespace-normal">
          {secondaryLabel}
        </span>
        <span className="block text-[11px] text-[#F7F4EE]/80 mt-0.5 leading-snug line-clamp-2 whitespace-normal">
          {lang === 'zh' ? term.shortDefZh : term.shortDefEn}
        </span>
        <span className="block text-[10px] text-[#8BB3BF] mt-1 tracking-wide">
          {hintText} →
        </span>
        <span
          className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[#122027]"
          aria-hidden="true"
        />
      </span>
    </span>
  );
};

export default TermInline;
