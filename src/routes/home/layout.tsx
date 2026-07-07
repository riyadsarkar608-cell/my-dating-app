import { Outlet } from 'react-router-dom';
import { BottomNav } from '@/components/navigation/bottom-nav';

export function HomeLayout() {
  return (
    <div className="relative min-h-screen pb-24">
      <Outlet />
      <BottomNav />
    </div>
  );
}
