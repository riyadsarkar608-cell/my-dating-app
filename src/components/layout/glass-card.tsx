import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type GlassCardProps = React.HTMLAttributes<HTMLDivElement>;

export function GlassCard({ className, ...props }: GlassCardProps) {
  return <Card className={cn('bg-white/6 backdrop-blur-2xl', className)} {...props} />;
}
