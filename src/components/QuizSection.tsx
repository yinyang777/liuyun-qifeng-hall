import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useExhibition } from '../context/ExhibitionContext';
import { getTermById } from '../data/glossaryTerms';
import {
  QUIZ_QUESTIONS,
  QUIZ_TOPICS,
  getQuizBadge,
  type QuizOptionId,
  type QuizTopic,
} from '../data/quizData';

type QuizMode = 'all' | QuizTopic;

export const QuizSection: React.FC = () => {
  const { lang, openTerm, scrollToSection } = useExhibition();
  const isZh = lang === 'zh';

  const [mode, setMode] = useState<QuizMode>('all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, QuizOptionId>>({});
  const [showSummary, setShowSummary] = useState<boolean>(false);
  const [showWrongOnly, setShowWrongOnly] = useState<boolean>(false);

  const activeQuestions = useMemo(() => {
    if (mode === 'all') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.topic === mode);
  }, [mode]);

  const currentQuestion = activeQuestions[currentIndex] ?? activeQuestions[0];
  const answeredCount = useMemo(
    () => activeQuestions.filter((q) => Boolean(answers[q.id])).length,
    [activeQuestions, answers],
  );
  const allAnswered = answeredCount === activeQuestions.length && activeQuestions.length > 0;

  const score = useMemo(
    () => activeQuestions.filter((q) => answers[q.id] === q.correctOptionId).length,
    [activeQuestions, answers],
  );

  const wrongQuestions = useMemo(
    () =>
      activeQuestions.filter(
        (q) => answers[q.id] && answers[q.id] !== q.correctOptionId,
      ),
    [activeQuestions, answers],
  );

  const topicBreakdown = useMemo(() => {
    return QUIZ_TOPICS.map((topicMeta) => {
      const subset = activeQuestions.filter((q) => q.topic === topicMeta.id);
      const correct = subset.filter((q) => answers[q.id] === q.correctOptionId).length;
      const pct = subset.length > 0 ? Math.round((correct / subset.length) * 100) : 0;
      return {
        ...topicMeta,
        total: subset.length,
        correct,
        pct,
      };
    }).filter((item) => item.total > 0);
  }, [activeQuestions, answers]);

  const badge = useMemo(
    () => getQuizBadge(score, activeQuestions.length),
    [score, activeQuestions.length],
  );

  const handleModeChange = (nextMode: QuizMode) => {
    setMode(nextMode);
    setCurrentIndex(0);
    setAnswers({});
    setShowSummary(false);
    setShowWrongOnly(false);
  };

  const handleSelectOption = (questionId: string, optionId: QuizOptionId) => {
    if (answers[questionId]) return; // 选定后立即锁定
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentIndex(0);
    setShowSummary(false);
    setShowWrongOnly(false);
  };

  const currentSelected = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isCurrentCorrect = currentSelected === currentQuestion?.correctOptionId;
  const progressPct =
    activeQuestions.length > 0
      ? Math.round((answeredCount / activeQuestions.length) * 100)
      : 0;

  const activeTopicMeta = QUIZ_TOPICS.find((t) => t.id === currentQuestion?.topic);

  return (
    <section
      id="quiz"
      aria-labelledby="quiz-heading"
      className="relative py-20 sm:py-24 bg-[var(--bg-kiln)] text-[var(--ink-light)] glaze-refraction-bg overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 展厅抬头 */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="chapter-seal" aria-hidden="true">
                伍
              </span>
              <span className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[var(--accent-amber)] font-medium">
                {isZh ? '第五展厅 · 文化知识互动问答' : 'HALL V · INTERACTIVE CULTURAL QUIZ'}
              </span>
            </div>
            <h2
              id="quiz-heading"
              className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[var(--ink-light)] leading-tight"
            >
              {isZh ? '齐风琉韵 · 15 题双语文化挑战' : 'Qi Heritage & Glaze: 15-Question Bilingual Quiz'}
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-light-muted)] max-w-2xl leading-relaxed">
              {isZh
                ? '涵盖博山琉璃工艺、齐风非遗传承与桓台智慧农业融合三大主题。每题作答后即时锁定解析，并可一键唤起右侧双语术语详卡，边测边学。'
                : 'Spanning Boshan glaze craft, Qi intangible heritage, and Huantai smart-agriculture fusion. Lock in answers for instant bilingual explanations and one-click glossary term cards.'}
            </p>
          </div>

          {/* 答题统计徽章 */}
          <div className="flex items-center gap-3 self-start lg:self-end bg-[var(--bg-kiln-card)]/90 border border-[var(--border-kiln)] rounded-xl px-4 py-3">
            <div className="text-right">
              <div className="text-xs text-[var(--ink-light-muted)]">
                {isZh ? '当前进度 / 得分' : 'Progress / Score'}
              </div>
              <div className="font-serif-editorial text-lg font-bold tabular-nums text-[var(--ink-light)]">
                {answeredCount}/{activeQuestions.length}
                <span className="mx-2 text-[var(--border-kiln)]">|</span>
                <span className="text-[var(--accent-amber)]">{score}</span>
                <span className="text-xs font-normal text-[var(--ink-light-muted)] ml-1">
                  {isZh ? '正确' : 'pts'}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRestart}
              className="p-2 rounded-lg border border-white/15 text-[var(--ink-light-muted)] hover:text-white hover:border-[var(--accent-amber)]/60 transition-colors cursor-pointer"
              title={isZh ? '重置当前挑战' : 'Restart quiz'}
              aria-label={isZh ? '重置当前挑战' : 'Restart quiz'}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 模式选择栏：全部 15 题 或 3 大主题 5 题快测 */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8"
          role="tablist"
          aria-label={isZh ? '选择问答模式' : 'Select quiz mode'}
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'all'}
            onClick={() => handleModeChange('all')}
            className={`text-left rounded-xl p-4 border transition-all cursor-pointer ${
              mode === 'all'
                ? 'bg-[var(--accent-amber)]/18 border-[var(--accent-amber)] shadow-lg shadow-black/20'
                : 'bg-[var(--bg-kiln-card)]/75 border-white/10 hover:border-white/25'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                <Layers className="w-4 h-4 text-[var(--accent-amber)]" />
                {isZh ? '全部 15 题综合挑战' : 'All 15 Questions'}
              </span>
              <span className="text-xs tabular-nums px-2 py-0.5 rounded-full bg-white/10 text-[var(--accent-amber)]">
                15
              </span>
            </div>
            <p className="text-xs text-[var(--ink-light-muted)] line-clamp-2">
              {isZh
                ? '三主题全覆盖，通关解锁非遗文化荣誉徽章'
                : 'Full cross-topic challenge to earn a cultural honor badge'}
            </p>
          </button>

          {QUIZ_TOPICS.map((topic) => {
            const selected = mode === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleModeChange(topic.id)}
                className={`text-left rounded-xl p-4 border transition-all cursor-pointer ${
                  selected
                    ? 'bg-white/12 border-[var(--accent-amber)] shadow-lg shadow-black/20'
                    : 'bg-[var(--bg-kiln-card)]/75 border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: topic.accentColor }}
                    />
                    {isZh ? topic.labelZh : topic.labelEn}
                  </span>
                  <span className="text-xs tabular-nums px-2 py-0.5 rounded-full bg-white/10 text-[var(--ink-light-muted)]">
                    5 {isZh ? '题' : 'Q'}
                  </span>
                </div>
                <p className="text-xs text-[var(--ink-light-muted)] line-clamp-2">
                  {isZh ? topic.descZh : topic.descEn}
                </p>
              </button>
            );
          })}
        </div>

        {/* 进度条与题号快速导航 */}
        <div className="mb-6 bg-[var(--bg-kiln-card)]/80 border border-white/10 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs text-[var(--ink-light-muted)] mb-2">
            <span>
              {isZh
                ? `已完成 ${answeredCount} / ${activeQuestions.length} 题（${progressPct}%）`
                : `Completed ${answeredCount} of ${activeQuestions.length} (${progressPct}%)`}
            </span>
            {allAnswered && !showSummary && (
              <button
                type="button"
                onClick={() => setShowSummary(true)}
                className="text-[var(--accent-amber)] hover:underline font-medium cursor-pointer"
              >
                {isZh ? '查看成绩单与荣誉徽章 →' : 'View Score & Honor Badge →'}
              </button>
            )}
          </div>
          <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden mb-3">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[var(--accent-glaze)] via-[var(--accent-amber)] to-[var(--accent-pomegranate)] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {activeQuestions.map((q, idx) => {
              const userAns = answers[q.id];
              const isActive = !showSummary && idx === currentIndex;
              let pillClass = 'bg-white/8 text-[var(--ink-light-muted)] border-white/10 hover:border-white/30';
              if (userAns) {
                pillClass =
                  userAns === q.correctOptionId
                    ? 'bg-[var(--accent-vine)]/35 text-emerald-100 border-emerald-400/50'
                    : 'bg-[var(--accent-pomegranate)]/35 text-red-100 border-red-400/50';
              }
              if (isActive) {
                pillClass += ' ring-2 ring-[var(--accent-amber)] ring-offset-1 ring-offset-[var(--bg-kiln)] text-white';
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setShowSummary(false);
                    setCurrentIndex(idx);
                  }}
                  className={`w-8 h-7 rounded-md text-xs font-medium tabular-nums border transition-all cursor-pointer ${pillClass}`}
                  aria-label={isZh ? `跳转到第 ${idx + 1} 题` : `Jump to question ${idx + 1}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* 主体区域：答题视图 vs 结算视图 */}
        {!showSummary && currentQuestion ? (
          <div className="bg-[var(--bg-surface)] text-[var(--ink-primary)] rounded-2xl border border-[var(--border-warm)] shadow-2xl overflow-hidden">
            {/* 题目头部 */}
            <div className="px-6 sm:px-8 pt-6 pb-4 border-b border-[var(--border-warm)] bg-[var(--bg-paper)]/70 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md text-xs font-bold tabular-nums bg-[var(--bg-kiln)] text-[var(--accent-amber)]">
                  Q{currentIndex + 1} / {activeQuestions.length}
                </span>
                {activeTopicMeta && (
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium text-white"
                    style={{ backgroundColor: activeTopicMeta.accentColor }}
                  >
                    {isZh ? activeTopicMeta.labelZh : activeTopicMeta.labelEn}
                  </span>
                )}
              </div>
              <span className="text-xs text-[var(--ink-muted)]">
                {currentSelected
                  ? isZh
                    ? '已作答并锁定'
                    : 'Answer locked'
                  : isZh
                    ? '请选择一个答案'
                    : 'Select one option'}
              </span>
            </div>

            {/* 题干与选项 */}
            <div className="p-6 sm:p-8">
              <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[var(--ink-primary)] leading-snug mb-2">
                {isZh ? currentQuestion.questionZh : currentQuestion.questionEn}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--ink-muted)] mb-6">
                {isZh ? currentQuestion.questionEn : currentQuestion.questionZh}
              </p>

              <div className="grid grid-cols-1 gap-3">
                {currentQuestion.options.map((opt) => {
                  const isPicked = currentSelected === opt.id;
                  const isCorrectOpt = opt.id === currentQuestion.correctOptionId;
                  const isLocked = Boolean(currentSelected);

                  let cardStyle =
                    'bg-white border-[var(--border-warm)] hover:border-[var(--accent-glaze)] hover:bg-[var(--bg-paper)]/60';
                  let badgeStyle = 'bg-[var(--bg-paper)] text-[var(--ink-primary)] border-[var(--border-warm)]';

                  if (isLocked) {
                    if (isCorrectOpt) {
                      cardStyle = 'bg-emerald-50/90 border-[var(--accent-vine)] ring-1 ring-[var(--accent-vine)]/30';
                      badgeStyle = 'bg-[var(--accent-vine)] text-white border-[var(--accent-vine)]';
                    } else if (isPicked && !isCorrectOpt) {
                      cardStyle = 'bg-red-50/90 border-[var(--accent-pomegranate)] ring-1 ring-[var(--accent-pomegranate)]/30';
                      badgeStyle = 'bg-[var(--accent-pomegranate)] text-white border-[var(--accent-pomegranate)]';
                    } else {
                      cardStyle = 'bg-white/60 border-[var(--border-warm)] opacity-65';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={isLocked}
                      onClick={() => handleSelectOption(currentQuestion.id, opt.id)}
                      className={`w-full text-left rounded-xl border p-4 transition-all flex items-start gap-3.5 ${
                        isLocked ? 'cursor-default' : 'cursor-pointer'
                      } ${cardStyle}`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg border text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${badgeStyle}`}
                      >
                        {opt.id}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm sm:text-base font-medium text-[var(--ink-primary)] leading-snug">
                          {isZh ? opt.zh : opt.en}
                        </div>
                        <div className="text-xs text-[var(--ink-muted)] mt-1">
                          {isZh ? opt.en : opt.zh}
                        </div>
                      </div>
                      {isLocked && isCorrectOpt && (
                        <CheckCircle2 className="w-5 h-5 text-[var(--accent-vine)] shrink-0 mt-0.5" />
                      )}
                      {isLocked && isPicked && !isCorrectOpt && (
                        <XCircle className="w-5 h-5 text-[var(--accent-pomegranate)] shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* 答题解析与可点击关联术语 */}
              {currentSelected && (
                <div
                  className={`mt-6 rounded-xl p-5 border ${
                    isCurrentCorrect
                      ? 'bg-emerald-50/70 border-[var(--accent-vine)]/40'
                      : 'bg-amber-50/70 border-[var(--accent-pomegranate)]/35'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    {isCurrentCorrect ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-[var(--accent-vine)]" />
                        <span className="font-semibold text-sm sm:text-base text-[var(--accent-vine)]">
                          {isZh ? '回答正确！' : 'Correct!'}
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 text-[var(--accent-pomegranate)]" />
                        <span className="font-semibold text-sm sm:text-base text-[var(--accent-pomegranate)]">
                          {isZh
                            ? `回答有误 · 正确答案为 ${currentQuestion.correctOptionId}`
                            : `Not quite · Correct answer: ${currentQuestion.correctOptionId}`}
                        </span>
                      </>
                    )}
                  </div>

                  <p className="text-sm text-[var(--ink-primary)] leading-relaxed mb-2">
                    {isZh ? currentQuestion.explanationZh : currentQuestion.explanationEn}
                  </p>
                  <p className="text-xs text-[var(--ink-secondary)] leading-relaxed mb-4">
                    {isZh ? currentQuestion.explanationEn : currentQuestion.explanationZh}
                  </p>

                  {/* 关联术语徽章（点击直接呼出 TermDrawer） */}
                  <div className="pt-3 border-t border-black/10">
                    <div className="text-xs font-medium text-[var(--ink-secondary)] mb-2 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[var(--accent-glaze)]" />
                      {isZh ? '关联双语术语（点击打开详卡）：' : 'Related Bilingual Terms (Click to inspect):'}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {currentQuestion.relatedTermIds.map((termId) => {
                        const term = getTermById(termId);
                        return (
                          <button
                            key={termId}
                            type="button"
                            onClick={() => openTerm(termId)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[var(--accent-glaze)] text-white hover:bg-[var(--bg-kiln)] transition-colors cursor-pointer"
                          >
                            <span>{term ? (isZh ? `${term.zh} · ${term.en}` : `${term.en} · ${term.zh}`) : termId}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* 底部切换按钮 */}
              <div className="mt-6 pt-5 border-t border-[var(--border-warm)] flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium border border-[var(--border-warm)] text-[var(--ink-primary)] hover:bg-[var(--bg-paper)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  {isZh ? '上一题' : 'Previous'}
                </button>

                <div className="flex items-center gap-2.5">
                  {currentIndex < activeQuestions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentIndex((prev) => prev + 1)}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[var(--accent-glaze)] text-white hover:bg-[var(--bg-kiln)] transition-colors cursor-pointer"
                    >
                      {isZh ? '下一题' : 'Next Question'}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!allAnswered}
                      onClick={() => setShowSummary(true)}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[var(--accent-pomegranate)] text-white hover:opacity-95 disabled:opacity-45 disabled:cursor-not-allowed transition-opacity cursor-pointer"
                    >
                      <Award className="w-4 h-4" />
                      {isZh
                        ? allAnswered
                          ? '生成成绩单与荣誉徽章'
                          : `还差 ${activeQuestions.length - answeredCount} 题未答`
                        : allAnswered
                          ? 'View Final Score & Badge'
                          : `${activeQuestions.length - answeredCount} unanswered`}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* 结算成绩单与荣誉徽章面板 */
          <div className="bg-[var(--bg-surface)] text-[var(--ink-primary)] rounded-2xl border border-[var(--border-warm)] shadow-2xl p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* 左侧荣誉印章与总分 */}
              <div className="lg:col-span-5 text-center lg:text-left space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-pomegranate)]/10 text-[var(--accent-pomegranate)] text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  {isZh ? '非遗文化荣誉评定' : 'Cultural Knowledge Honor'}
                </div>

                <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4">
                  <div className="seal-stamp w-16 h-16 text-lg shrink-0">
                    {badge.sealZh}
                  </div>
                  <div>
                    <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
                      {isZh ? badge.titleZh : badge.titleEn}
                    </h3>
                    <p className="text-sm text-[var(--ink-secondary)] mt-1">
                      {isZh ? badge.subtitleZh : badge.subtitleEn}
                    </p>
                  </div>
                </div>

                <div className="flex items-baseline justify-center lg:justify-start gap-3 pt-2">
                  <span className="font-serif-editorial text-5xl font-bold tabular-nums text-[var(--accent-glaze)]">
                    {score}
                  </span>
                  <span className="text-lg text-[var(--ink-muted)] tabular-nums">
                    / {activeQuestions.length}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold tabular-nums bg-[var(--accent-amber)]/20 text-[var(--ink-primary)]">
                    {activeQuestions.length > 0
                      ? Math.round((score / activeQuestions.length) * 100)
                      : 0}
                    %
                  </span>
                </div>

                <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[var(--accent-glaze)] text-white hover:bg-[var(--bg-kiln)] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    {isZh ? '重新挑战' : 'Retry Quiz'}
                  </button>
                  {wrongQuestions.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowWrongOnly((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-semibold border border-[var(--accent-pomegranate)] text-[var(--accent-pomegranate)] hover:bg-[var(--accent-pomegranate)]/10 transition-colors cursor-pointer"
                    >
                      {showWrongOnly
                        ? isZh
                          ? '收起错题回看'
                          : 'Hide Missed Questions'
                        : isZh
                          ? `错题回看 (${wrongQuestions.length})`
                          : `Review Missed (${wrongQuestions.length})`}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => scrollToSection('glossary')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium border border-[var(--border-warm)] text-[var(--ink-secondary)] hover:bg-[var(--bg-paper)] transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    {isZh ? '前往双语术语库' : 'Explore Glossary'}
                  </button>
                </div>
              </div>

              {/* 右侧：分主题正确率柱状图 */}
              <div className="lg:col-span-7 bg-[var(--bg-paper)] rounded-xl border border-[var(--border-warm)] p-5 sm:p-6">
                <h4 className="font-serif-editorial text-base font-bold text-[var(--ink-primary)] mb-4">
                  {isZh ? '分主题正确率统计' : 'Accuracy by Theme'}
                </h4>
                <div className="space-y-4">
                  {topicBreakdown.map((item) => (
                    <div key={item.id}>
                      <div className="flex items-center justify-between text-sm mb-1.5">
                        <span className="font-medium text-[var(--ink-primary)]">
                          {isZh ? item.labelZh : item.labelEn}
                        </span>
                        <span className="tabular-nums text-xs font-semibold text-[var(--ink-secondary)]">
                          {item.correct} / {item.total} ({item.pct}%)
                        </span>
                      </div>
                      <div className="h-3 w-full rounded-full bg-black/8 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${item.pct}%`,
                            backgroundColor: item.accentColor,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 错题回看列表 */}
            {showWrongOnly && wrongQuestions.length > 0 && (
              <div className="mt-8 pt-6 border-t border-[var(--border-warm)] space-y-4">
                <h4 className="font-serif-editorial text-lg font-bold text-[var(--ink-primary)]">
                  {isZh
                    ? `错题回看与术语巩固（共 ${wrongQuestions.length} 题）`
                    : `Missed Questions Review (${wrongQuestions.length})`}
                </h4>
                <div className="space-y-4">
                  {wrongQuestions.map((q) => {
                    const userChoice = q.options.find((o) => o.id === answers[q.id]);
                    const correctChoice = q.options.find((o) => o.id === q.correctOptionId);
                    return (
                      <div
                        key={q.id}
                        className="rounded-xl border border-[var(--border-warm)] bg-[var(--bg-paper)]/70 p-4 sm:p-5 space-y-2.5"
                      >
                        <div className="font-serif-editorial font-bold text-base text-[var(--ink-primary)]">
                          {isZh ? q.questionZh : q.questionEn}
                        </div>
                        <div className="flex flex-wrap gap-3 text-xs">
                          <span className="px-2.5 py-1 rounded bg-red-100 text-[var(--accent-pomegranate)] font-medium">
                            {isZh ? '你的选择：' : 'Your answer: '}
                            {userChoice ? `${userChoice.id}. ${isZh ? userChoice.zh : userChoice.en}` : '-'}
                          </span>
                          <span className="px-2.5 py-1 rounded bg-emerald-100 text-[var(--accent-vine)] font-medium">
                            {isZh ? '正确答案：' : 'Correct: '}
                            {correctChoice
                              ? `${correctChoice.id}. ${isZh ? correctChoice.zh : correctChoice.en}`
                              : '-'}
                          </span>
                        </div>
                        <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                          {isZh ? q.explanationZh : q.explanationEn}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {q.relatedTermIds.map((termId) => {
                            const term = getTermById(termId);
                            return (
                              <button
                                key={termId}
                                type="button"
                                onClick={() => openTerm(termId)}
                                className="px-2.5 py-1 rounded-full text-xs bg-[var(--accent-glaze)]/10 text-[var(--accent-glaze)] hover:bg-[var(--accent-glaze)] hover:text-white transition-colors cursor-pointer"
                              >
                                {term ? (isZh ? term.zh : term.en) : termId}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default QuizSection;
