import { cn } from '@/lib/utils';

interface ScreenProps {
  children: React.ReactNode;
  className?: string;
}

export function Screen({ children, className }: ScreenProps) {
  return <main className={cn('min-h-screen px-4 pb-8 pt-4', 'safe-x safe-top safe-bottom', className)}>{children}</main>;
}
