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

const schema = z
  .object({
    name: z.string().min(2, 'Add your name'),
    email: z.string().email('Enter a valid email'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(6, 'Confirm your password'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords must match',
    path: ['confirmPassword'],
  });

type SignupForm = z.infer<typeof schema>;

export function SignupPage() {
  const navigate = useNavigate();
  const signup = useAuthStore((state) => state.signup);
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const form = useForm<SignupForm>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setLoading(true);
    signup(values);
    toast({ title: 'Account created', description: 'Your LuxeMatch profile is ready.', variant: 'success' });
    setLoading(false);
    navigate('/otp', { replace: true });
  });

  return (
    <GlassCard className="space-y-6 p-5">
      <div className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-pink-300/80">Join LuxeMatch</p>
        <h1 className="text-2xl font-bold tracking-tight">Create account</h1>
        <p className="text-sm leading-6 text-white/68">Start with a premium profile and finish onboarding in minutes.</p>
      </div>

      <form className="space-y-4" onSubmit={onSubmit}>
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Your name" {...form.register('name')} />
          {form.formState.errors.name ? <p className="text-xs text-red-300">{form.formState.errors.name.message}</p> : null}
        </div>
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
        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Confirm password</Label>
          <Input id="confirmPassword" type="password" placeholder="••••••••" {...form.register('confirmPassword')} />
          {form.formState.errors.confirmPassword ? <p className="text-xs text-red-300">{form.formState.errors.confirmPassword.message}</p> : null}
        </div>

        <GradientButton type="submit" disabled={loading}>
          {loading ? 'Creating…' : 'Create account'}
        </GradientButton>
      </form>

      <p className="text-center text-sm text-white/62">
        Already joined?{' '}
        <Link to="/login" className="font-semibold text-pink-300 hover:text-pink-200">
          Sign in
        </Link>
      </p>
    </GlassCard>
  );
}
