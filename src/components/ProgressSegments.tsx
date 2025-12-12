import { motion } from 'framer-motion';

type ProgressSegmentsProps = {
  total: number;
  activeIndex: number;
  answered: boolean[];
};

export default function ProgressSegments({
  total,
  activeIndex,
  answered,
}: ProgressSegmentsProps) {
  return (
    <ol
      className="flex w-full max-w-3xl items-center gap-4 px-4"
      aria-label="Question progress"
    >
      {Array.from({ length: total }).map((_, idx) => {
        const isActive = idx === activeIndex;
        const isComplete = answered[idx];

        return (
          <li key={idx} className="h-2 flex-1 rounded-full bg-progress-track/70">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: isActive || isComplete ? 1 : 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="h-full w-full origin-left rounded-full bg-progress-fill"
              aria-current={isActive ? 'step' : undefined}
            />
          </li>
        );
      })}
    </ol>
  );
}

