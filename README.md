# LuxeMatch — Premium AI Dating Platform (Demo Mode)

A world-class, mobile-only (Android-style) AI dating app built as a fully **offline demo**.
No Supabase / Firebase / backend / API / environment variables — everything runs on mock data,
Zustand and `localStorage`. The mock layer is isolated so it can later be swapped for a real
backend without touching the UI.

## Tech Stack

React · Vite · TypeScript (strict) · TailwindCSS · shadcn/ui · Framer Motion · Zustand ·
React Router · React Hook Form · Zod

## Design

Dark AMOLED, luxury, glassmorphism, gradient buttons, smooth 60fps animation. Designed only for
mobile widths (360–430px); on larger screens the app renders inside a centered phone frame.

## Getting Started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build
npm run lint     # eslint
npm run typecheck # tsc --noEmit
```

## Status

Built module by module. Module 1 delivers the foundation: design system, mock data layer,
persisted auth/onboarding stores, guarded routing, the full onboarding flow (Splash → Home),
and a functional 7-tab home shell.
