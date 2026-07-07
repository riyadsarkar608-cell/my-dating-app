import { MessageCircleMore, Sparkles } from 'lucide-react';
import { GlassCard } from '@/components/layout/glass-card';
import { SectionHeader } from '@/components/layout/section-header';
import { mockUsers } from '@/lib/mock/mockUsers';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

export function MatchesTab() {
  const matches = mockUsers.slice(5, 9);

  return (
    <div className="space-y-5 px-4 pb-4 pt-4">
      <SectionHeader eyebrow="Matches" title="Spark connections" description="Ready-to-message sample matches from the mock layer." />
      <div className="space-y-3">
        {matches.map((profile) => (
          <GlassCard key={profile.id} className="flex items-center gap-3 p-4">
            <Avatar className="h-14 w-14">
              <AvatarImage src={profile.photos[0]} alt={profile.name} />
              <AvatarFallback>{profile.name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate font-semibold text-white">{profile.name}</p>
                <Sparkles className="h-4 w-4 text-pink-300" />
              </div>
              <p className="truncate text-sm text-white/58">{profile.bio}</p>
            </div>
            <Button variant="glass" size="icon" aria-label={`Message ${profile.name}`}>
              <MessageCircleMore className="h-4 w-4" />
            </Button>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
