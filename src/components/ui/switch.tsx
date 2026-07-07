import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SwitchProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(({ className, checked = false, onCheckedChange, ...props }, ref) => {
  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onCheckedChange?.(!checked)}
      className={cn(
        'relative h-8 w-14 rounded-full border border-white/10 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        checked ? 'bg-luxury-gradient' : 'bg-white/10',
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          'absolute top-1 left-1 h-6 w-6 rounded-full bg-white shadow-md transition-transform duration-200',
          checked && 'translate-x-6',
        )}
      />
    </button>
  );
});

Switch.displayName = 'Switch';

export { Switch };
