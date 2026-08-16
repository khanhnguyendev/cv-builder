import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/data-display/card';

export type SkeletonShape = 'line' | 'block' | 'chip' | 'circle';

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  shape?: SkeletonShape;
  width?: string | number;
  height?: string | number;
}

const shapes: Record<SkeletonShape, string> = {
  line: 'h-3 rounded-ds-sm',
  block: 'rounded-ds-md',
  chip: 'h-[13px] rounded-full',
  circle: 'rounded-full',
};

function normalize(value: string | number | undefined): string | undefined {
  if (value === undefined) return undefined;
  return typeof value === 'number' ? `${value}px` : value;
}

export const Skeleton = forwardRef<HTMLSpanElement, SkeletonProps>(function Skeleton(
  { shape = 'line', width, height, className, style, ...rest },
  ref,
) {
  const w = normalize(width);
  const h = normalize(height);
  const resolvedHeight = shape === 'circle' && !h && w ? w : h;

  return (
    <span
      ref={ref}
      aria-hidden
      className={cn(
        'block bg-gradient-to-r from-surface-sunken via-neutral-100 to-surface-sunken',
        'bg-[length:420px_100%] animate-ds-shimmer',
        shapes[shape],
        className,
      )}
      style={{
        width: w,
        height: resolvedHeight,
        ...style,
      }}
      {...rest}
    />
  );
});

export interface SkeletonCardProps extends HTMLAttributes<HTMLDivElement> {}

export function SkeletonCard({ className, ...rest }: SkeletonCardProps) {
  return (
    <Card padding="md" className={cn('flex flex-col gap-4', className)} {...rest}>
      <Skeleton shape="line" width="60%" />
      <Skeleton shape="block" height={120} width="100%" />
      <div className="flex items-center gap-2">
        <Skeleton shape="chip" width={64} />
        <Skeleton shape="chip" width={48} />
        <Skeleton shape="chip" width={80} />
      </div>
    </Card>
  );
}
