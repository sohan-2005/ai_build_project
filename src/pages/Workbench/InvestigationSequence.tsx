import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2, SkipForward } from 'lucide-react';
import type { InvestigationStep } from '@/data/models';

interface InvestigationSequenceProps {
  steps: InvestigationStep[];
  onComplete: () => void;
}

export function InvestigationSequence({ steps, onComplete }: InvestigationSequenceProps) {
  const [completedCount, setCompletedCount] = useState(0);
  const skippedRef = useRef(false);

  useEffect(() => {
    if (completedCount >= steps.length) {
      const t = setTimeout(onComplete, 350);
      return () => clearTimeout(t);
    }
    if (skippedRef.current) return;
    const t = setTimeout(() => setCompletedCount((c) => c + 1), steps[completedCount].durationMs);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [completedCount, steps]);

  const handleSkip = () => {
    skippedRef.current = true;
    setCompletedCount(steps.length);
  };

  return (
    <div className="flex flex-col items-center justify-center gap-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-8 py-16">
      <div className="flex flex-col items-center gap-2">
        <div className="relative flex h-14 w-14 items-center justify-center">
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-[var(--color-accent)]/30"
            animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-accent)]/15">
            <Loader2 className="h-5 w-5 animate-spin text-[var(--color-accent)]" />
          </div>
        </div>
        <h2 className="text-sm font-semibold text-[var(--color-text)]">Running Fraud Investigation Pipeline</h2>
        <p className="text-xs text-[var(--color-text-dim)]">
          Multi-agent analysis across transaction, identity, and graph signals
        </p>
      </div>

      <div className="flex w-full max-w-md flex-col gap-2.5">
        <AnimatePresence initial={false}>
          {steps.map((step, i) => {
            const isDone = i < completedCount;
            const isActive = i === completedCount;
            if (i > completedCount) return null;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-3"
              >
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full">
                  {isDone ? (
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-low)]/20">
                      <Check className="h-3 w-3 text-[var(--color-low)]" strokeWidth={3} />
                    </div>
                  ) : isActive ? (
                    <Loader2 className="h-4 w-4 animate-spin text-[var(--color-accent)]" />
                  ) : null}
                </div>
                <span className={`text-xs ${isDone ? 'text-[var(--color-text-dim)]' : 'text-[var(--color-text)] font-medium'}`}>
                  {step.label}
                  {isActive && <span className="animate-pulse">…</span>}
                </span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <button
        onClick={handleSkip}
        className="flex items-center gap-1.5 rounded-md border border-[var(--color-border)] px-3 py-1.5 text-[11px] text-[var(--color-text-dim)] transition-colors hover:text-[var(--color-text)]"
      >
        <SkipForward className="h-3 w-3" />
        Skip animation
      </button>
    </div>
  );
}
