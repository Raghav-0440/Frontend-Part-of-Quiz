// src/components/Quiz.tsx
import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Question, questions } from '../data/questions';
import Navigation from './Navigation';
import ProgressSegments from './ProgressSegments';
import QuestionCard from './QuestionCard';
import ResultScreen from './ResultScreen';

type Answer = number | null;

const STORAGE_KEY = 'animated-quiz-state-v1';

const questionVariants = {
  initial: (direction: number) => ({
    x: direction > 0 ? 200 : -200,
    opacity: 0,
    scale: 0.98,
  }),
  animate: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: 'easeInOut' },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -200 : 200,
    opacity: 0,
    scale: 0.98,
    transition: { duration: 0.45, ease: 'easeInOut' },
  }),
};

type PersistedState = {
  answers: Answer[];
  current: number;
};

const emptyAnswers = Array<Answer>(questions.length).fill(null);

function getInitialState(): PersistedState {
  if (typeof window === 'undefined') return { answers: emptyAnswers, current: 0 };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { answers: emptyAnswers, current: 0 };
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    if (
      Array.isArray(parsed.answers) &&
      parsed.answers.length === questions.length &&
      typeof parsed.current === 'number'
    ) {
      return {
        answers: parsed.answers.map((v) =>
          typeof v === 'number' || v === null ? v : null,
        ),
        current: Math.min(Math.max(parsed.current, 0), questions.length - 1),
      };
    }
  } catch (error) {
    console.warn('Failed to read quiz state', error);
  }

  return { answers: emptyAnswers, current: 0 };
}

export default function Quiz() {
  const [{ answers, current }, setState] = useState<PersistedState>(() =>
    getInitialState(),
  );
  const [direction, setDirection] = useState(1);
  const [showResult, setShowResult] = useState(false);

  const answeredFlags = useMemo(
    () => answers.map((answer) => answer !== null),
    [answers],
  );

  const allAnswered = answeredFlags.every(Boolean);

  const score = useMemo(() => {
    const correct = answers.reduce<number>((total, answer, idx) => {
      const question: Question | undefined = questions[idx];
      if (!question) return total;
      return answer === question.answerIndex ? total + 1 : total;
    }, 0);
    return Math.round((correct / questions.length) * 100);
  }, [answers]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        answers,
        current,
      }),
    );
  }, [answers, current]);

  const handleSelect = useCallback((optionIndex: number) => {
    setState((prev) => {
      const nextAnswers = [...prev.answers];
      nextAnswers[prev.current] = optionIndex;
      return { ...prev, answers: nextAnswers };
    });
  }, []);

  const goNext = useCallback(() => {
    setDirection(1);
    setState((prev) => {
      if (prev.current >= questions.length - 1) return prev;
      return { ...prev, current: prev.current + 1 };
    });
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setState((prev) => {
      if (prev.current <= 0) return prev;
      return { ...prev, current: prev.current - 1 };
    });
  }, []);

  const handleSubmit = useCallback(() => {
    if (allAnswered) {
      setShowResult(true);
    }
  }, [allAnswered]);

  const handleRestart = useCallback(() => {
    setState({ answers: emptyAnswers, current: 0 });
    setDirection(1);
    setShowResult(false);
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'r') {
        event.preventDefault();
        handleRestart();
        return;
      }

      if (showResult) return;

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [goNext, goPrev, handleRestart, showResult]);

  const disableNext = current >= questions.length - 1;
  const disablePrev = current === 0;

  return (
    <div className="relative flex min-h-[500px] flex-col items-center gap-3 overflow-visible text-center text-primary">
      {!showResult && (
        <>
          <header className="space-y-2">
            <h1 className="font-display text-3xl font-semibold md:text-5xl">
              Test Your Knowledge
            </h1>
            <p className="mx-auto inline-flex items-center justify-center rounded-2xl border border-white/70 bg-white/70 px-4 py-1.5 text-xs font-semibold text-muted shadow-sm">
              Answer all questions to see your results
            </p>
          </header>
          <ProgressSegments
            total={questions.length}
            activeIndex={current}
            answered={answeredFlags}
          />
        </>
      )}

      <div className="relative mt-4 flex w-full justify-center px-2">
        <div className="w-full max-w-3xl">
          <AnimatePresence mode="wait" custom={direction}>
            {showResult ? (
              <motion.div
                key="result"
                variants={questionVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                custom={direction}
                className="relative"
              >
                <ResultScreen score={score} onRestart={handleRestart} />
              </motion.div>
            ) : (
              // NOTE: motion.div is now relative so absolute decorative elements inside it are measured against this container.
              <motion.div
                key={questions[current].id}
                variants={questionVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                custom={direction}
                className="relative"
              >
                <QuestionCard
                  question={questions[current]}
                  selectedIndex={answers[current]}
                  onSelect={handleSelect}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {!showResult && (
        <>
          <div className="mt-2 flex w-full items-center justify-end gap-3 px-4">
            <Navigation
              onPrev={goPrev}
              onNext={goNext}
              disablePrev={disablePrev}
              disableNext={disableNext}
              onSubmit={handleSubmit}
              canSubmit={allAnswered && current === questions.length - 1}
            />
          </div>
        </>
      )}
    </div>
  );
}
