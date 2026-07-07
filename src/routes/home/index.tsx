import { useMemo } from 'react';
import { HeartHandshake, Sparkles } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { featuredMockUsers } from '@/lib/mock/mockUsers';
import { GlassCard } from '@/components/layout/glass-card';
import { SectionHeader } from '@/components/layout/section-header';
import { ProfileCard } from '@/components/match/profile-card';
import { Badge } from '@/components/ui/badge';

export function HomeTab() {
  const user = useAuthStore((state) => state.user);
  const featured = useMemo(() => featuredMockUsers.slice(0, 3), []);

  return (
    <div className="space-y-5 px-4 pb-4 pt-4">
      <GlassCard className="overflow-hidden p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <Badge variant="gradient" className="w-fit">
              <Sparkles className="mr-1 h-3 w-3" />
              Match day
            </Badge>
            <h1 className="text-2xl font-bold tracking-tight">Hello, {user?.name ?? 'there'}.</h1>
            <p className="max-w-xs text-sm leading-6 text-white/68">Your premium feed is ready with curated chemistry and a calm, elegant experience.</p>
          </div>
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/6">
            <HeartHandshake className="h-6 w-6 text-pink-300" />
          </div>
        </div>
      </GlassCard>

      <SectionHeader eyebrow="Recommended" title="Matches picked for you" description="A few profiles aligned with your onboarding choices." />
      <div className="space-y-4">
        {featured.map((profile) => (
          <ProfileCard key={profile.id} profile={profile} compact />
        ))}
      </div>
    </div>
  );
}
