import * as React from 'react';
import { cn } from '@/lib/utils';

const Avatar = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => {
  return <div ref={ref} className={cn('relative flex h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/10 bg-white/10', className)} {...props} />;
});

Avatar.displayName = 'Avatar';

const AvatarImage = React.forwardRef<HTMLImageElement, React.ImgHTMLAttributes<HTMLImageElement>>(({ className, ...props }, ref) => {
  return <img ref={ref} className={cn('h-full w-full object-cover', className)} {...props} />;
});

AvatarImage.displayName = 'AvatarImage';

const AvatarFallback = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => {
  return <div ref={ref} className={cn('flex h-full w-full items-center justify-center bg-white/10 text-xs font-semibold uppercase text-white/80', className)} {...props} />;
});

AvatarFallback.displayName = 'AvatarFallback';

export { Avatar, AvatarImage, AvatarFallback };
