import { useState } from 'react';
import { LogOut, Settings2, ShieldCheck } from 'lucide-react';
import { GlassCard } from '@/components/layout/glass-card';
import { SectionHeader } from '@/components/layout/section-header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Dialog } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { useAuthStore } from '@/store/authStore';
import { useOnboardingStore } from '@/store/onboardingStore';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/toaster';

export function ProfileTab() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const onboarding = useOnboardingStore();
  const { toast } = useToast();
  const [boostEnabled, setBoostEnabled] = useState(true);
  const [logoutOpen, setLogoutOpen] = useState(false);

  const completion = [
    onboarding.profile.name,
    onboarding.photos.length > 0,
    onboarding.gender,
    onboarding.datingPreference,
    onboarding.interests.length >= 3,
    onboarding.locationPermission === 'granted',
  ].filter(Boolean).length;

  return (
    <div className="space-y-5 px-4 pb-6 pt-4">
      <SectionHeader eyebrow="Profile" title="Your account" description="Manage your demo profile and lightweight app settings." />
      <GlassCard className="space-y-4 p-5">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={onboarding.photos[0] ?? 'https://picsum.photos/seed/luxematch-profile/400/400'} alt={user?.name ?? 'User'} />
            <AvatarFallback>{(user?.name ?? 'LM').slice(0, 2)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h3 className="truncate text-lg font-semibold text-white">{user?.name ?? onboarding.profile.name ?? 'Luxe Guest'}</h3>
              <ShieldCheck className="h-4 w-4 text-cyan-300" />
            </div>
            <p className="truncate text-sm text-white/58">{user?.email ?? 'guest@luxematch.demo'}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <Badge variant="success">Completed</Badge>
              <Badge variant="outline">{completion}/6 onboarding</Badge>
            </div>
          </div>
        </div>
        <Progress value={(completion / 6) * 100} />
      </GlassCard>

      <GlassCard className="space-y-4 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-white">Boost visibility</p>
            <p className="text-xs text-white/45">A simple demo toggle with real local state.</p>
          </div>
          <Switch checked={boostEnabled} onCheckedChange={setBoostEnabled} />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-white">Edit profile</p>
            <p className="text-xs text-white/45">Future modules can expand this area.</p>
          </div>
          <Button variant="glass" size="icon" onClick={() => navigate('/onboarding/create-profile')}>
            <Settings2 className="h-4 w-4" />
          </Button>
        </div>
      </GlassCard>

      <Button variant="destructive" className="w-full" onClick={() => setLogoutOpen(true)}>
        <LogOut className="mr-2 h-4 w-4" />
        Log out
      </Button>

      <Dialog
        open={logoutOpen}
        onOpenChange={setLogoutOpen}
        title="Log out?"
        description="You’ll return to the splash and onboarding flow when signing back in."
      >
        <div className="space-y-3">
          <p className="text-sm leading-6 text-white/68">This demo stores only local app state, so logging out clears the current authenticated session on this device.</p>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="glass" onClick={() => setLogoutOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                logout();
                toast({ title: 'Logged out', description: 'See you again soon.', variant: 'success' });
                navigate('/welcome', { replace: true });
              }}
            >
              Confirm
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
