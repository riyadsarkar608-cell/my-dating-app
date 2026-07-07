import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/layout/glass-card';
import { Progress } from '@/components/ui/progress';
import { SectionHeader } from '@/components/layout/section-header';

interface OnboardingShellProps {
  step: number;
  totalSteps: number;
  title: string;
  description: string;
  children: React.ReactNode;
  canGoBack?: boolean;
}

export function OnboardingShell({ step, totalSteps, title, description, children, canGoBack = true }: OnboardingShellProps) {
  const navigate = useNavigate();
  const progress = ((step + 1) / totalSteps) * 100;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)} disabled={!canGoBack}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="text-right">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-white/45">
            Step {step + 1}/{totalSteps}
          </p>
          <p className="text-sm text-white/75">{Math.round(progress)}% complete</p>
        </div>
      </div>
      <GlassCard className="space-y-4 p-5">
        <SectionHeader title={title} description={description} />
        <Progress value={progress} />
        <div className="pt-2">{children}</div>
      </GlassCard>
    </div>
  );
}
