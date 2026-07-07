import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/layout/glass-card';
import { GradientButton } from '@/components/layout/gradient-button';
import { useOnboardingStore } from '@/store/onboardingStore';
import { getFirstIncompleteOnboardingRoute } from '@/lib/onboarding';
import { useAuthStore } from '@/store/authStore';
import { useToast } from '@/components/ui/toaster';

export function OtpPage() {
  const navigate = useNavigate();
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const inputs = useRef<Array<HTMLInputElement | null>>([]);
  const isComplete = digits.every((digit) => digit.length === 1);
  const onboardingState = useOnboardingStore();
  const { isAuthenticated } = useAuthStore();
  const { toast } = useToast();

  const routeAfterOtp = useMemo(() => {
    if (!isAuthenticated) {
      return '/login';
    }
    return onboardingState.isOnboardingComplete ? '/home' : getFirstIncompleteOnboardingRoute(onboardingState);
  }, [isAuthenticated, onboardingState]);

  useEffect(() => {
    if (isComplete) {
      const timeout = window.setTimeout(() => {
        toast({ title: 'Verification complete', description: 'Welcome to LuxeMatch.', variant: 'success' });
        navigate(routeAfterOtp, { replace: true });
      }, 250);
      return () => window.clearTimeout(timeout);
    }
    return undefined;
  }, [isComplete, navigate, onboardingState.isOnboardingComplete, routeAfterOtp, toast]);

  const updateDigit = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) {
      return;
    }
    setDigits((current) => {
      const next = [...current];
      next[index] = value;
      return next;
    });
    if (value && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <GlassCard className="space-y-6 p-5">
      <div className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-pink-300/80">Verification</p>
        <h1 className="text-2xl font-bold tracking-tight">Enter code</h1>
        <p className="text-sm leading-6 text-white/68">Any six digits will unlock the demo and move you forward.</p>
      </div>

      <div className="grid grid-cols-6 gap-2">
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(node) => {
              inputs.current[index] = node;
            }}
            value={digit}
            onChange={(event) => updateDigit(index, event.target.value.slice(-1))}
            onKeyDown={(event) => handleKeyDown(index, event)}
            inputMode="numeric"
            maxLength={1}
            className="h-14 rounded-2xl border border-white/10 bg-white/5 text-center text-lg font-semibold outline-none transition focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
          />
        ))}
      </div>

      <GradientButton disabled={!isComplete} onClick={() => {
        toast({ title: 'OTP accepted', description: 'Your account is ready.', variant: 'success' });
        navigate(routeAfterOtp, { replace: true });
      }}>
        Continue
      </GradientButton>

      <Button
        variant="ghost"
        className="w-full text-sm text-white/70"
        onClick={() => {
          setDigits(['', '', '', '', '', '']);
          inputs.current[0]?.focus();
        }}
      >
        Clear code
      </Button>
    </GlassCard>
  );
}
