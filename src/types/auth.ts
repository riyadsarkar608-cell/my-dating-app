import type { CurrentUser } from '@/types/user';

export interface AuthState {
  user: CurrentUser | null;
  isAuthenticated: boolean;
  login: (credentials: { email: string; password: string }) => void;
  signup: (credentials: { name: string; email: string; password: string }) => void;
  logout: () => void;
}
