import { animate, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

type ResultScreenProps = {
  score: number;
  onRestart: () => void;
};

export default function ResultScreen({ score, onRestart }: ResultScreenProps) {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    const controls = animate(0, score, {
      duration: 1.1,
      ease: 'easeInOut',
      onUpdate: (value) => setDisplayScore(Math.round(value)),
    });
    return () => controls.stop();
  }, [score]);

  return (
    <div className="flex flex-col items-center gap-6 py-10 text-center">
      <motion.span
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-full border border-white/70 bg-white/70 px-4 py-2 text-sm font-semibold text-primary/70 shadow-sm"
      >
        Keep Learning!
      </motion.span>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: 'easeInOut' }}
        className="space-y-2"
      >
        <p className="text-4xl font-display font-semibold leading-tight text-primary md:text-5xl">
          Your Final score is
        </p>
        <div className="flex items-start justify-center gap-2">
          <p className="text-7xl font-display font-semibold leading-none text-primary md:text-8xl">
            {displayScore}
          </p>
          <sup className="mt-2 text-3xl font-display text-primary md:text-4xl">%</sup>
        </div>
      </motion.div>
      <button
        type="button"
        onClick={onRestart}
        className="rounded-2xl border border-white/70 bg-gradient-to-r from-[#c7e6fa] to-[#a9daf6] px-6 py-3 text-base font-semibold text-primary shadow-sm transition hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        Start Again
      </button>
    </div>
  );
}

