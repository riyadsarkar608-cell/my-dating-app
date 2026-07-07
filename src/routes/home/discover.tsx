import { useEffect, useMemo, useState } from 'react';
import { Filter, Flame, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/toaster';
import { GlassCard } from '@/components/layout/glass-card';
import { SectionHeader } from '@/components/layout/section-header';
import { ProfileCard } from '@/components/match/profile-card';
import { mockApi } from '@/lib/mock/api';
import type { DatingProfile } from '@/types/user';
import { Button } from '@/components/ui/button';
import { Sheet } from '@/components/ui/sheet';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';

export function DiscoverTab() {
  const { toast } = useToast();
  const [profiles, setProfiles] = useState<DatingProfile[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filterOpen, setFilterOpen] = useState(false);
  const [distance, setDistance] = useState(25);
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  useEffect(() => {
    let mounted = true;
    mockApi.getFeedProfiles().then((feed) => {
      if (mounted) {
        setProfiles(feed);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(
    () => profiles.filter((profile) => profile.distance <= distance && (!verifiedOnly || profile.verified)),
    [distance, profiles, verifiedOnly],
  );

  const current = filtered.length ? filtered[currentIndex % filtered.length] : undefined;

  const advance = (action: 'pass' | 'like') => {
    if (!current) {
      return;
    }
    toast({
      title: action === 'like' ? `Liked ${current.name}` : `Passed on ${current.name}`,
      description: action === 'like' ? 'Saved to your premium interest list.' : 'Fresh recommendation loading next.',
      variant: action === 'like' ? 'success' : 'default',
    });
    setCurrentIndex((value) => value + 1);
  };

  return (
    <div className="space-y-5 px-4 pb-4 pt-4">
      <div className="flex items-center justify-between">
        <SectionHeader eyebrow="Discovery" title="New in your area" description={`${filtered.length} curated profiles`} className="mb-0" />
        <Button variant="glass" size="icon" onClick={() => setFilterOpen(true)}>
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      {current ? (
        <motion.div key={current.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.24 }}>
          <ProfileCard profile={current} />
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Button variant="glass" className="w-full" onClick={() => advance('pass')}>
              Pass
            </Button>
            <Button variant="gradient" className="w-full" onClick={() => advance('like')}>
              <Star className="mr-2 h-4 w-4" />
              Like
            </Button>
          </div>
        </motion.div>
      ) : (
        <GlassCard className="p-6 text-center">
          <Flame className="mx-auto mb-3 h-8 w-8 text-pink-300" />
          <p className="text-lg font-semibold">No profiles right now</p>
          <p className="mt-1 text-sm text-white/60">Try widening the distance range or include verified-only profiles off.</p>
        </GlassCard>
      )}

      <Sheet open={filterOpen} onOpenChange={setFilterOpen} title="Discovery filters" description="Narrow the premium feed in a way that feels personal.">
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-white">Distance radius</span>
              <span className="text-white/55">{distance} km</span>
            </div>
            <Slider value={distance} onValueChange={setDistance} min={2} max={50} />
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/5 px-4 py-3">
            <div>
              <p className="text-sm font-medium text-white">Verified only</p>
              <p className="text-xs text-white/45">Hide unverified profiles for now</p>
            </div>
            <Switch checked={verifiedOnly} onCheckedChange={setVerifiedOnly} />
          </div>
          <Button variant="gradient" className="w-full" onClick={() => setFilterOpen(false)}>
            Apply filters
          </Button>
        </div>
      </Sheet>
    </div>
  );
}
