import { useEffect, useState } from 'react';
import { MapPin, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/layout/glass-card';
import { GradientButton } from '@/components/layout/gradient-button';
import { OnboardingShell } from '@/components/navigation/onboarding-shell';
import { onboardingTotalSteps } from '@/lib/onboarding';
import { useOnboardingStore } from '@/store/onboardingStore';
import { useToast } from '@/components/ui/toaster';

export function LocationPage() {
  const navigate = useNavigate();
  const { locationPermission, setLocationPermission, completeOnboarding, setStepIndex } = useOnboardingStore();
  const { toast } = useToast();
  const [allowed, setAllowed] = useState(locationPermission === 'granted');

  useEffect(() => {
    setStepIndex(5);
  }, [setStepIndex]);

  const finish = () => {
    setLocationPermission('granted');
    completeOnboarding();
    toast({ title: 'Location enabled', description: 'Your premium feed is ready.', variant: 'success' });
    navigate('/home', { replace: true });
  };

  return (
    <OnboardingShell step={5} totalSteps={onboardingTotalSteps} title="Location access" description="Enable location to surface nearby matches and better recommendations.">
      <div className="space-y-4">
        <GlassCard className="space-y-4 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-luxury-gradient">
              <MapPin className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="font-semibold text-white">Nearby matches</p>
              <p className="text-sm text-white/60">Show profiles close to your area with more accurate recommendations.</p>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/5 px-4 py-3">
            <div>
              <p className="text-sm font-medium text-white">Allow location</p>
              <p className="text-xs text-white/45">Demo-only permission toggle</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAllowed((value) => {
                const next = !value;
                setLocationPermission(next ? 'granted' : 'denied');
                return next;
              });
              }}
              className={`relative h-8 w-14 rounded-full transition ${allowed ? 'bg-luxury-gradient' : 'bg-white/10'}`}
            >
              <span className={`absolute top-1 h-6 w-6 rounded-full bg-white transition ${allowed ? 'left-7' : 'left-1'}`} />
            </button>
          </div>
        </GlassCard>

        <Button variant="glass" className="w-full justify-start" onClick={() => finish()}>
          <ShieldCheck className="mr-2 h-4 w-4 text-emerald-300" />
          Grant permission & finish
        </Button>

        <GradientButton
          onClick={() => {
            if (!allowed) {
              setAllowed(true);
              setLocationPermission('granted');
            }
            finish();
          }}
        >
          Finish onboarding
        </GradientButton>
      </div>
    </OnboardingShell>
  );
}
