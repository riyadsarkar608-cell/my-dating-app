export type Gender = 'woman' | 'man' | 'non-binary' | 'transgender' | 'other';

export type DatingPreference = 'women' | 'men' | 'everyone';

export type LocationPermission = 'granted' | 'denied' | 'unknown';

export interface DatingProfile {
  id: string;
  name: string;
  age: number;
  bio: string;
  photos: string[];
  distance: number;
  profession: string;
  education: string;
  religion: string;
  languages: string[];
  interests: string[];
  verified: boolean;
  lastActive: string;
  compatibility: number;
  gender: Gender;
}

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
}
