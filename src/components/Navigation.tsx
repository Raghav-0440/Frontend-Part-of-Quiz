type NavigationProps = {
  onPrev: () => void;
  onNext: () => void;
  disablePrev: boolean;
  disableNext: boolean;
  onSubmit?: () => void;
  canSubmit?: boolean;
};

export default function Navigation({
  onPrev,
  onNext,
  disablePrev,
  disableNext,
  onSubmit,
  canSubmit,
}: NavigationProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onPrev}
          disabled={disablePrev}
          aria-label="Previous question"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/80 text-primary shadow-sm transition hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ArrowLeftIcon />
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={disableNext}
          aria-label="Next question"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/80 text-primary shadow-sm transition hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ArrowRightIcon />
        </button>
      </div>
      {onSubmit && (
        <button
          type="button"
          onClick={onSubmit}
          disabled={!canSubmit}
          className="rounded-xl border border-white/60 bg-gradient-to-r from-[#c7e6fa] to-[#a9daf6] px-5 py-2 text-sm font-semibold text-primary shadow-sm transition hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50"
        >
          Submit
        </button>
      )}
    </div>
  );
}

function ArrowLeftIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M15 5l-7 7 7 7" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

