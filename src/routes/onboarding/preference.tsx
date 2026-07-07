import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { GradientButton } from '@/components/layout/gradient-button';
import { OnboardingShell } from '@/components/navigation/onboarding-shell';
import { onboardingTotalSteps } from '@/lib/onboarding';
import { useOnboardingStore } from '@/store/onboardingStore';

const preferences = [
  { value: 'women', label: 'Women' },
  { value: 'men', label: 'Men' },
  { value: 'everyone', label: 'Everyone' },
] as const;

export function PreferencePage() {
  const navigate = useNavigate();
  const { datingPreference, setDatingPreference, setStepIndex } = useOnboardingStore();

  useEffect(() => {
    setStepIndex(3);
  }, [setStepIndex]);

  return (
    <OnboardingShell step={3} totalSteps={onboardingTotalSteps} title="Who do you want to meet?" description="Set your dating preference to personalize the feed.">
      <div className="space-y-4">
        <div className="grid gap-3">
          {preferences.map((option) => (
            <Button
              key={option.value}
              type="button"
              variant={datingPreference === option.value ? 'gradient' : 'glass'}
              className="justify-start rounded-2xl px-4 py-3 text-left"
              onClick={() => setDatingPreference(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
        <GradientButton disabled={!datingPreference} onClick={() => navigate('/onboarding/interests')}>
          Continue
        </GradientButton>
      </div>
    </OnboardingShell>
  );
}
