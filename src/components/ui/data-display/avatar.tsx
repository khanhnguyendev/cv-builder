import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export type AvatarSize = 24 | 32 | 34 | 40 | 56 | 80;

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  size?: AvatarSize;
  src?: string;
  alt?: string;
  initials?: string;
}

const sizeStyles: Record<AvatarSize, { box: string; font: string; display: boolean }> = {
  24: { box: 'h-6 w-6', font: 'text-[11px] font-semibold', display: false },
  32: { box: 'h-8 w-8', font: 'text-[12px] font-semibold', display: false },
  34: { box: 'h-[34px] w-[34px]', font: 'text-[13px] font-semibold', display: false },
  40: { box: 'h-10 w-10', font: 'text-[14px] font-semibold', display: false },
  56: { box: 'h-14 w-14', font: 'text-[18px] font-display', display: true },
  80: { box: 'h-20 w-20', font: 'text-[24px] font-display', display: true },
};

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { size = 40, src, alt = '', initials, className, ...rest },
  ref,
) {
  const style = sizeStyles[size];

  return (
    <span
      ref={ref}
      className={cn(
        'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full',
        'border border-stroke-subtle',
        !src && 'bg-accent-soft text-accent',
        style.box,
        className,
      )}
      {...rest}
    >
      {src ? (
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <span
          className={cn(
            'leading-none uppercase',
            style.font,
            style.display && 'tracking-ds-display',
          )}
        >
          {initials}
        </span>
      )}
    </span>
  );
});
