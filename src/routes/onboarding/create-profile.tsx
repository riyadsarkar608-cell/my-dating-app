import { useEffect } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { GradientButton } from '@/components/layout/gradient-button';
import { OnboardingShell } from '@/components/navigation/onboarding-shell';
import { onboardingTotalSteps } from '@/lib/onboarding';
import { useOnboardingStore } from '@/store/onboardingStore';
import { useAuthStore } from '@/store/authStore';

const schema = z.object({
  name: z.string().min(2, 'Add your name'),
  dob: z.string().min(1, 'Add your date of birth'),
  bio: z.string().min(20, 'Write a little more about yourself'),
});

type CreateProfileForm = z.infer<typeof schema>;

export function CreateProfilePage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { profile, setProfile, setStepIndex } = useOnboardingStore();
  const form = useForm<CreateProfileForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: profile.name || user?.name || '',
      dob: profile.dob,
      bio: profile.bio,
    },
  });

  useEffect(() => {
    setStepIndex(0);
  }, [setStepIndex]);

  const bio = useWatch({ control: form.control, name: 'bio' }) ?? '';

  const onSubmit = form.handleSubmit((values) => {
    setProfile(values);
    navigate('/onboarding/photos');
  });

  return (
    <OnboardingShell step={0} totalSteps={onboardingTotalSteps} title="Create your profile" description="Set up the core identity that shapes your matches.">
      <form className="space-y-4" onSubmit={onSubmit}>
        <div className="space-y-2">
          <Label htmlFor="name">Display name</Label>
          <Input id="name" placeholder="Your name" {...form.register('name')} />
          {form.formState.errors.name ? <p className="text-xs text-red-300">{form.formState.errors.name.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="dob">Date of birth</Label>
          <Input id="dob" type="date" {...form.register('dob')} />
          {form.formState.errors.dob ? <p className="text-xs text-red-300">{form.formState.errors.dob.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="bio">Bio</Label>
          <Textarea id="bio" placeholder="Write something magnetic, specific, and real..." {...form.register('bio')} />
          <div className="flex items-center justify-between text-xs text-white/45">
            <span>{bio.length}/160</span>
            {form.formState.errors.bio ? <span className="text-red-300">{form.formState.errors.bio.message}</span> : <span>Keep it under 160 characters</span>}
          </div>
        </div>
        <GradientButton type="submit">Continue</GradientButton>
      </form>
    </OnboardingShell>
  );
}
