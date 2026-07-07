import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { OnboardingData } from '@/types/onboarding';
import type { DatingPreference, Gender, LocationPermission } from '@/types/user';

interface OnboardingState extends OnboardingData {
  currentStepIndex: number;
  completedSteps: string[];
  isOnboardingComplete: boolean;
  setProfile: (profile: OnboardingData['profile']) => void;
  addPhoto: (photo: string) => void;
  removePhoto: (photo: string) => void;
  setGender: (gender: Gender) => void;
  setDatingPreference: (datingPreference: DatingPreference) => void;
  toggleInterest: (interest: string) => void;
  setLocationPermission: (permission: LocationPermission) => void;
  completeStep: (step: string) => void;
  setStepIndex: (stepIndex: number) => void;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
}

const initialState: OnboardingData = {
  photos: [],
  gender: '',
  datingPreference: '',
  interests: [],
  locationPermission: 'unknown',
  profile: {
    name: '',
    dob: '',
    bio: '',
  },
};

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      ...initialState,
      currentStepIndex: 0,
      completedSteps: [],
      isOnboardingComplete: false,
      setProfile: (profile) => set((state) => ({ profile: { ...state.profile, ...profile } })),
      addPhoto: (photo) =>
        set((state) => ({
          photos: state.photos.includes(photo) ? state.photos : [...state.photos, photo],
        })),
      removePhoto: (photo) => set((state) => ({ photos: state.photos.filter((item) => item !== photo) })),
      setGender: (gender) => set({ gender }),
      setDatingPreference: (datingPreference) => set({ datingPreference }),
      toggleInterest: (interest) =>
        set((state) => ({
          interests: state.interests.includes(interest)
            ? state.interests.filter((item) => item !== interest)
            : [...state.interests, interest],
        })),
      setLocationPermission: (locationPermission) => set({ locationPermission }),
      completeStep: (step) =>
        set((state) => ({
          completedSteps: state.completedSteps.includes(step) ? state.completedSteps : [...state.completedSteps, step],
        })),
      setStepIndex: (currentStepIndex) => set({ currentStepIndex }),
      completeOnboarding: () => set({ isOnboardingComplete: true, currentStepIndex: 6 }),
      resetOnboarding: () => set({ ...initialState, currentStepIndex: 0, completedSteps: [], isOnboardingComplete: false }),
    }),
    {
      name: 'luxematch-onboarding',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        photos: state.photos,
        gender: state.gender,
        datingPreference: state.datingPreference,
        interests: state.interests,
        locationPermission: state.locationPermission,
        profile: state.profile,
        currentStepIndex: state.currentStepIndex,
        completedSteps: state.completedSteps,
        isOnboardingComplete: state.isOnboardingComplete,
      }),
    },
  ),
);
