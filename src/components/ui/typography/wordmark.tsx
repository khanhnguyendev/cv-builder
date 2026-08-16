import { cn } from '@/lib/utils';

export type WordmarkSize = 'sm' | 'md' | 'lg' | 'xl';

export interface WordmarkProps {
  size?: WordmarkSize;
  className?: string;
}

const sizes: Record<WordmarkSize, { text: string; dot: string; gap: string }> = {
  sm: { text: 'text-[17px]', dot: 'h-[4px] w-[4px]', gap: 'mx-[3px]' },
  md: { text: 'text-[19px]', dot: 'h-[4.5px] w-[4.5px]', gap: 'mx-[3px]' },
  lg: { text: 'text-[21px]', dot: 'h-[5px] w-[5px]', gap: 'mx-[3px]' },
  xl: { text: 'text-[40px]', dot: 'h-[9px] w-[9px]', gap: 'mx-[6px]' },
};

export function Wordmark({ size = 'lg', className }: WordmarkProps) {
  const s = sizes[size];
  return (
    <span
      className={cn(
        'inline-flex items-baseline font-display font-semibold tracking-ds-display text-content-primary',
        s.text,
        className,
      )}
    >
      CV
      <span
        aria-hidden
        className={cn('rounded-full bg-accent self-center', s.dot, s.gap)}
      />
      Builder
    </span>
  );
}
