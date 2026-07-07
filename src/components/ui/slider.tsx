import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  value: number;
  onValueChange: (value: number) => void;
}

const Slider = React.forwardRef<HTMLInputElement, SliderProps>(({ className, value, onValueChange, min = 0, max = 100, ...props }, ref) => {
  return (
    <div className={cn('relative flex items-center py-2', className)}>
      <input
        ref={ref}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onValueChange(Number(event.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/12 accent-pink-400"
        {...props}
      />
    </div>
  );
});

Slider.displayName = 'Slider';

export { Slider };
