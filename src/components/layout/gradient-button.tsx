import { Button, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function GradientButton({ className, ...props }: ButtonProps) {
  return <Button variant="gradient" className={cn('w-full', className)} {...props} />;
}
