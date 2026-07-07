import { BellRing, Sparkles } from 'lucide-react';
import { GlassCard } from '@/components/layout/glass-card';
import { SectionHeader } from '@/components/layout/section-header';
import { mockUsers } from '@/lib/mock/mockUsers';
import { Badge } from '@/components/ui/badge';

export function NotificationsTab() {
  const items = mockUsers.slice(14, 18);

  return (
    <div className="space-y-5 px-4 pb-4 pt-4">
      <SectionHeader eyebrow="Notifications" title="Recent activity" description="A small feed of premium-style updates." />
      <div className="space-y-3">
        {items.map((profile, index) => (
          <GlassCard key={profile.id} className="flex items-start gap-3 p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/8">
              <BellRing className="h-4 w-4 text-pink-300" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate font-semibold text-white">{profile.name}</p>
                <Badge variant={index % 2 === 0 ? 'gradient' : 'outline'}>{index % 2 === 0 ? 'Hot' : 'New'}</Badge>
              </div>
              <p className="mt-1 text-sm text-white/58">{profile.name} viewed your profile and appears in your recommended matches.</p>
            </div>
            <Sparkles className="mt-1 h-4 w-4 text-cyan-300" />
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
