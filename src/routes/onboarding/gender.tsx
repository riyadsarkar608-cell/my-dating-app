import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { GradientButton } from '@/components/layout/gradient-button';
import { OnboardingShell } from '@/components/navigation/onboarding-shell';
import { onboardingTotalSteps } from '@/lib/onboarding';
import { useOnboardingStore } from '@/store/onboardingStore';

const genders = ['woman', 'man', 'non-binary', 'transgender', 'other'] as const;

export function GenderPage() {
  const navigate = useNavigate();
  const { gender, setGender, setStepIndex } = useOnboardingStore();

  useEffect(() => {
    setStepIndex(2);
  }, [setStepIndex]);

  return (
    <OnboardingShell step={2} totalSteps={onboardingTotalSteps} title="What best describes you?" description="Choose the identity that feels right for your profile.">
      <div className="space-y-4">
        <div className="grid gap-3">
          {genders.map((option) => (
            <Button
              key={option}
              type="button"
              variant={gender === option ? 'gradient' : 'glass'}
              className="justify-start rounded-2xl px-4 py-3 text-left capitalize"
              onClick={() => setGender(option)}
            >
              {option}
            </Button>
          ))}
        </div>
        <GradientButton disabled={!gender} onClick={() => navigate('/onboarding/preference')}>
          Continue
        </GradientButton>
      </div>
    </OnboardingShell>
  );
}
