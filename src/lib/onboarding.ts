import type { useOnboardingStore } from '@/store/onboardingStore';

export const onboardingRoutes = [
  '/onboarding/create-profile',
  '/onboarding/photos',
  '/onboarding/gender',
  '/onboarding/preference',
  '/onboarding/interests',
  '/onboarding/location',
] as const;

export const onboardingTotalSteps = onboardingRoutes.length;

type OnboardingState = ReturnType<typeof useOnboardingStore.getState>;

export function getFirstIncompleteOnboardingRoute(state: OnboardingState) {
  if (!state.profile.name || !state.profile.dob || !state.profile.bio) {
    return '/onboarding/create-profile';
  }
  if (state.photos.length === 0) {
    return '/onboarding/photos';
  }
  if (!state.gender) {
    return '/onboarding/gender';
  }
  if (!state.datingPreference) {
    return '/onboarding/preference';
  }
  if (state.interests.length === 0) {
    return '/onboarding/interests';
  }
  if (state.locationPermission !== 'granted') {
    return '/onboarding/location';
  }
  return '/home';
}

export function getOnboardingStepIndex(pathname: string) {
  const index = onboardingRoutes.findIndex((route) => pathname.startsWith(route));
  return Math.max(0, index);
}
