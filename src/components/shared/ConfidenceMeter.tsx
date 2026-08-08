import { motion } from 'framer-motion';

interface ConfidenceMeterProps {
  value: number; // 0-100
  label?: string;
}

export function ConfidenceMeter({ value, label = 'Model Confidence' }: ConfidenceMeterProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-[var(--color-text-dim)]">{label}</span>
        <span className="font-medium tabular-nums text-[var(--color-text)]">{value}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-surface-2)]">
        <motion.div
          className="h-full rounded-full bg-[var(--color-accent)]"
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
