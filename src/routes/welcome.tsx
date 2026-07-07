import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/layout/glass-card';
import { GradientButton } from '@/components/layout/gradient-button';
import { SectionHeader } from '@/components/layout/section-header';
import { featuredMockUsers } from '@/lib/mock/mockUsers';
import { ProfileCard } from '@/components/match/profile-card';

export function WelcomePage() {
  return (
    <div className="space-y-6 pb-10">
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-luxury-gradient shadow-glass">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-pink-300/80">LuxeMatch</p>
            <h1 className="text-2xl font-bold tracking-tight">Date smarter, not louder.</h1>
          </div>
        </div>
        <p className="text-sm leading-6 text-white/68">
          A luxurious offline demo of premium AI matching, designed for a sleek mobile-first experience.
        </p>
      </div>

      <GlassCard className="p-4">
        <SectionHeader eyebrow="Curated" title="Featured matches" description="A snapshot of your future feed." />
        <div className="space-y-4">
          {featuredMockUsers.slice(0, 2).map((profile) => (
            <ProfileCard key={profile.id} profile={profile} compact />
          ))}
        </div>
      </GlassCard>

      <div className="space-y-3">
        <GradientButton asChild>
          <Link to="/signup" className="flex items-center justify-center gap-2">
            Create account <ArrowRight className="h-4 w-4" />
          </Link>
        </GradientButton>
        <Button variant="glass" asChild className="w-full">
          <Link to="/login">I already have an account</Link>
        </Button>
      </div>
    </div>
  );
}
