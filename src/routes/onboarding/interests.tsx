import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GradientButton } from '@/components/layout/gradient-button';
import { OnboardingShell } from '@/components/navigation/onboarding-shell';
import { onboardingTotalSteps } from '@/lib/onboarding';
import { mockInterests } from '@/lib/mock/mockInterests';
import { useOnboardingStore } from '@/store/onboardingStore';

export function InterestsPage() {
  const navigate = useNavigate();
  const { interests, toggleInterest, setStepIndex } = useOnboardingStore();
  const selectedCount = interests.length;

  useEffect(() => {
    setStepIndex(4);
  }, [setStepIndex]);

  const chips = useMemo(() => [...mockInterests], []);

  return (
    <OnboardingShell step={4} totalSteps={onboardingTotalSteps} title="Choose interests" description="Pick at least three so the match engine can personalize your profile.">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {chips.map((interest) => {
            const active = interests.includes(interest);
            return (
              <Button
                key={interest}
                type="button"
                variant={active ? 'gradient' : 'glass'}
                size="sm"
                className="rounded-full px-4"
                onClick={() => toggleInterest(interest)}
              >
                {interest}
              </Button>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-sm text-white/60">
          <span>Selected</span>
          <Badge variant={selectedCount >= 3 ? 'success' : 'outline'}>{selectedCount} chosen</Badge>
        </div>

        <GradientButton disabled={selectedCount < 3} onClick={() => navigate('/onboarding/location')}>
          Continue
        </GradientButton>
      </div>
    </OnboardingShell>
  );
}
