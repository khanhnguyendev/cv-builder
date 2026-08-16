import { forwardRef } from 'react';
import { Search } from '@/components/ui/icons';
import { Input, type InputProps } from '@/components/ui/forms/input';
import { cn } from '@/lib/utils';

export interface SearchInputProps extends Omit<InputProps, 'leadingIcon'> {}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(function SearchInput(
  { placeholder = 'Search…', wrapperClassName, type = 'search', ...rest },
  ref,
) {
  return (
    <Input
      ref={ref}
      type={type}
      placeholder={placeholder}
      leadingIcon={<Search className="h-4 w-4" />}
      wrapperClassName={cn('bg-surface-sunken', wrapperClassName)}
      {...rest}
    />
  );
});
