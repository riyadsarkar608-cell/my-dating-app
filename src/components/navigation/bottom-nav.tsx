import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Bell, Heart, Home, MessagesSquare, Search, Sparkles, UserRound } from 'lucide-react';

const items = [
  { to: '/home', label: 'Home', icon: Home, end: true },
  { to: '/home/discover', label: 'Discover', icon: Search },
  { to: '/home/likes', label: 'Likes', icon: Heart },
  { to: '/home/matches', label: 'Matches', icon: Sparkles },
  { to: '/home/chat', label: 'Chat', icon: MessagesSquare },
  { to: '/home/notifications', label: 'Notifications', icon: Bell },
  { to: '/home/profile', label: 'Profile', icon: UserRound },
];

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[430px] border-t border-white/10 bg-black/82 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-2xl">
      <div className="grid grid-cols-7 gap-1">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={Boolean(end)}
            className={({ isActive }) =>
              cn(
                'flex min-w-0 flex-col items-center justify-center gap-1 rounded-2xl px-1 py-2 text-[10px] font-medium transition',
                isActive ? 'bg-white/10 text-white' : 'text-white/45 hover:bg-white/5 hover:text-white/70',
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={cn('h-4 w-4', isActive && 'text-pink-300')} />
                <span className="truncate">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
