import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { AuthState } from '@/types/auth';

const makeUser = (name: string, email: string) => ({
  id: email.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  name,
  email,
});

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: ({ email }) =>
        set({
          user: makeUser((email.split('@')[0] ?? 'user').replace(/[._-]/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase()), email),
          isAuthenticated: true,
        }),
      signup: ({ name, email }) =>
        set({
          user: makeUser(name, email),
          isAuthenticated: true,
        }),
      logout: () =>
        set({
          user: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: 'luxematch-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    },
  ),
);
