import { cn } from '@/lib/utils';

interface PhoneFrameProps {
  children: React.ReactNode;
}

export function PhoneFrame({ children }: PhoneFrameProps) {
  return (
    <div className="min-h-screen bg-black px-0 py-0 md:flex md:items-center md:justify-center md:px-6 md:py-8">
      <div
        className={cn(
          'relative min-h-screen w-full overflow-hidden bg-black text-white md:min-h-[844px] md:max-w-[430px] md:rounded-[2.2rem] md:border md:border-white/10 md:shadow-glass',
        )}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(236,72,153,0.16),transparent_32%),radial-gradient(circle_at_bottom,rgba(168,85,247,0.1),transparent_25%)]" />
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}
