import { motion, type HTMLMotionProps } from 'framer-motion';

type OptionButtonProps = {
  label: string;
  selected: boolean;
  onSelect: () => void;
} & HTMLMotionProps<'button'>;

export default function OptionButton({
  label,
  selected,
  onSelect,
  disabled,
  ...props
}: OptionButtonProps) {
  return (
    <motion.button
      type="button"
      className={`w-full rounded-3xl border border-white/70 bg-gradient-to-r from-[#e8f6ff] to-[#f7fcff] px-5 py-4 text-base font-semibold text-primary shadow-sm transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
        selected
          ? 'ring-4 ring-accent/70 ring-offset-2 bg-gradient-to-r from-[#cbe9fb] to-[#b1ddf5] shadow-[0_10px_30px_rgba(34,124,165,0.25)]'
          : ''
      } ${disabled ? 'cursor-not-allowed opacity-70' : ''}`}
      onClick={onSelect}
      aria-pressed={selected}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.01 } : undefined}
      whileTap={!disabled ? { scale: 0.99 } : undefined}
      {...props}
    >
      {label}
    </motion.button>
  );
}

