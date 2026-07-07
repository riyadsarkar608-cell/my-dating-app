import { Heart, ShieldCheck } from 'lucide-react';
import { GlassCard } from '@/components/layout/glass-card';
import { SectionHeader } from '@/components/layout/section-header';
import { featuredMockUsers } from '@/lib/mock/mockUsers';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export function LikesTab() {
  const liked = featuredMockUsers.slice(2, 6);

  return (
    <div className="space-y-5 px-4 pb-4 pt-4">
      <SectionHeader eyebrow="Likes" title="People who stand out" description="A refined shortlist from the current mock data." />
      <div className="space-y-3">
        {liked.map((profile) => (
          <GlassCard key={profile.id} className="flex items-center gap-3 p-4">
            <Avatar className="h-14 w-14">
              <AvatarImage src={profile.photos[0]} alt={profile.name} />
              <AvatarFallback>{profile.name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate font-semibold text-white">
                  {profile.name}, {profile.age}
                </p>
                {profile.verified ? <ShieldCheck className="h-4 w-4 text-cyan-300" /> : null}
              </div>
              <p className="truncate text-sm text-white/58">{profile.profession}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge variant="outline">{profile.compatibility}% match</Badge>
                <Badge variant="outline">{profile.distance} km away</Badge>
              </div>
            </div>
            <Heart className="h-5 w-5 fill-pink-400 text-pink-400" />
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
