import { useState } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { GlassCard } from '@/components/layout/glass-card';
import { Label } from '@/components/ui/label';
import { GradientButton } from '@/components/layout/gradient-button';
import { useAuthStore } from '@/store/authStore';
import { useToast } from '@/components/ui/toaster';

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginForm = z.infer<typeof schema>;

export function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const form = useForm<LoginForm>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setLoading(true);
    login(values);
    toast({ title: 'Welcome back to LuxeMatch', description: 'Demo login succeeded.', variant: 'success' });
    setLoading(false);
    navigate('/otp', { replace: true });
  });

  return (
    <GlassCard className="space-y-6 p-5">
      <div className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-pink-300/80">Welcome back</p>
        <h1 className="text-2xl font-bold tracking-tight">Sign in</h1>
        <p className="text-sm leading-6 text-white/68">Use any valid email and password to continue the offline demo flow.</p>
      </div>

      <form className="space-y-4" onSubmit={onSubmit}>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@example.com" {...form.register('email')} />
          {form.formState.errors.email ? <p className="text-xs text-red-300">{form.formState.errors.email.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" placeholder="••••••••" {...form.register('password')} />
          {form.formState.errors.password ? <p className="text-xs text-red-300">{form.formState.errors.password.message}</p> : null}
        </div>

        <div className="flex items-center justify-between text-sm">
          <Link to="/forgot-password" className="text-pink-300/90 hover:text-pink-200">
            Forgot password?
          </Link>
        </div>

        <GradientButton type="submit" disabled={loading}>
          {loading ? 'Signing in…' : 'Continue'}
        </GradientButton>
      </form>

      <p className="text-center text-sm text-white/62">
        Need an account?{' '}
        <Link to="/signup" className="font-semibold text-pink-300 hover:text-pink-200">
          Create one
        </Link>
      </p>
    </GlassCard>
  );
}
