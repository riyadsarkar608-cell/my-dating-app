import type { DatingPreference, Gender, LocationPermission } from '@/types/user';

export interface OnboardingData {
  photos: string[];
  gender: Gender | '';
  datingPreference: DatingPreference | '';
  interests: string[];
  locationPermission: LocationPermission;
  profile: {
    name: string;
    dob: string;
    bio: string;
  };
}
