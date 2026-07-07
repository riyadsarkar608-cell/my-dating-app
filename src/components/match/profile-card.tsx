import { Badge } from '@/components/ui/badge';
import { GlassCard } from '@/components/layout/glass-card';
import type { DatingProfile } from '@/types/user';
import { MapPin, ShieldCheck, Zap } from 'lucide-react';

interface ProfileCardProps {
  profile: DatingProfile;
  compact?: boolean;
}

export function ProfileCard({ profile, compact = false }: ProfileCardProps) {
  return (
    <GlassCard className="overflow-hidden p-0">
      <div className="relative">
        <img src={profile.photos[0]} alt={profile.name} className="h-72 w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 space-y-3 p-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-2xl font-bold text-white">
                  {profile.name}
                  <span className="ml-1 text-white/80">{profile.age}</span>
                </h3>
                {profile.verified ? <ShieldCheck className="h-4 w-4 text-cyan-300" /> : null}
              </div>
              <div className="mt-1 flex items-center gap-2 text-sm text-white/80">
                <MapPin className="h-3.5 w-3.5" />
                {profile.distance} km away
                <span className="text-white/35">•</span>
                <span>{profile.profession}</span>
              </div>
            </div>
            <Badge variant="gradient" className="shrink-0">
              <Zap className="mr-1 h-3 w-3" />
              {profile.compatibility}%
            </Badge>
          </div>
        </div>
      </div>
      <div className="space-y-4 p-4">
        <p className="text-sm text-white/78">{profile.bio}</p>
        <div className="flex flex-wrap gap-2">
          {profile.interests.slice(0, compact ? 3 : 4).map((interest) => (
            <Badge key={interest} variant="outline" className="border-white/10 bg-white/5 text-white/82">
              {interest}
            </Badge>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/5 px-3 py-2 text-xs text-white/68">
          <span>{profile.education}</span>
          <span>{profile.lastActive}</span>
        </div>
      </div>
    </GlassCard>
  );
}
