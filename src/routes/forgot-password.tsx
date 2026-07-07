import { useState } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { GlassCard } from '@/components/layout/glass-card';
import { Label } from '@/components/ui/label';
import { GradientButton } from '@/components/layout/gradient-button';

const schema = z.object({
  email: z.string().email('Enter a valid email'),
});

type ForgotPasswordForm = z.infer<typeof schema>;

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [sent, setSent] = useState(false);
  const form = useForm<ForgotPasswordForm>({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
  });

  const onSubmit = form.handleSubmit(async () => {
    setSent(true);
    window.setTimeout(() => navigate('/otp', { replace: true }), 850);
  });

  return (
    <GlassCard className="space-y-6 p-5">
      <div className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-pink-300/80">Recovery</p>
        <h1 className="text-2xl font-bold tracking-tight">Reset password</h1>
        <p className="text-sm leading-6 text-white/68">We’ll simulate a secure reset and continue to verification.</p>
      </div>

      {sent ? (
        <div className="space-y-3 rounded-2xl border border-emerald-500/15 bg-emerald-500/10 p-4">
          <p className="text-sm font-semibold text-emerald-200">Reset link sent</p>
          <p className="text-sm text-emerald-100/70">For the demo, the next step is a one-time passcode verification screen.</p>
        </div>
      ) : (
        <form className="space-y-4" onSubmit={onSubmit}>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="you@example.com" {...form.register('email')} />
            {form.formState.errors.email ? <p className="text-xs text-red-300">{form.formState.errors.email.message}</p> : null}
          </div>
          <GradientButton type="submit">Send reset link</GradientButton>
        </form>
      )}

      <p className="text-center text-sm text-white/62">
        Return to{' '}
        <Link to="/login" className="font-semibold text-pink-300 hover:text-pink-200">
          sign in
        </Link>
      </p>
    </GlassCard>
  );
}
