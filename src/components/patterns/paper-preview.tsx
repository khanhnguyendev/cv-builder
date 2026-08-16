import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface PaperPreviewProps extends HTMLAttributes<HTMLDivElement> {
  width?: number;
  height?: number;
  scale?: number;
  /**
   * When true, skip the inner white-paper wrapper — use this when the child
   * already renders its own sheet (e.g. the CV output templates render
   * `.cv-sheet` themselves).
   */
  bare?: boolean;
  children: ReactNode;
}

export const PaperPreview = forwardRef<HTMLDivElement, PaperPreviewProps>(
  function PaperPreview(
    { width = 816, height = 1056, scale = 1, bare = false, className, children, ...rest },
    ref,
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          'flex justify-center overflow-auto bg-surface-sunken min-h-0 p-8',
          className,
        )}
        {...rest}
      >
        <div
          className="origin-top"
          style={{ transform: `scale(${scale})` }}
        >
          {bare ? (
            children
          ) : (
            <div
              className="bg-white text-neutral-900 shadow-ds-md rounded-ds-sm"
              style={{ width, minHeight: height }}
            >
              {children}
            </div>
          )}
        </div>
      </div>
    );
  },
);
