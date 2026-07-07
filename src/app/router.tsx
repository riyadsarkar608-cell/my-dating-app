import { createBrowserRouter, Navigate, Outlet, useLocation } from 'react-router-dom';
import { PhoneFrame } from '@/components/layout/phone-frame';
import { useAuthStore } from '@/store/authStore';
import { useOnboardingStore } from '@/store/onboardingStore';
import { getFirstIncompleteOnboardingRoute } from '@/lib/onboarding';
import { SplashPage } from '@/routes/splash';
import { WelcomePage } from '@/routes/welcome';
import { LoginPage } from '@/routes/login';
import { SignupPage } from '@/routes/signup';
import { ForgotPasswordPage } from '@/routes/forgot-password';
import { OtpPage } from '@/routes/otp';
import { CreateProfilePage } from '@/routes/onboarding/create-profile';
import { PhotosPage } from '@/routes/onboarding/photos';
import { GenderPage } from '@/routes/onboarding/gender';
import { PreferencePage } from '@/routes/onboarding/preference';
import { InterestsPage } from '@/routes/onboarding/interests';
import { LocationPage } from '@/routes/onboarding/location';
import { HomeLayout } from '@/routes/home/layout';
import { HomeTab } from '@/routes/home';
import { DiscoverTab } from '@/routes/home/discover';
import { LikesTab } from '@/routes/home/likes';
import { MatchesTab } from '@/routes/home/matches';
import { ChatTab } from '@/routes/home/chat';
import { NotificationsTab } from '@/routes/home/notifications';
import { ProfileTab } from '@/routes/home/profile';

function FrameLayout() {
  return (
    <PhoneFrame>
      <Outlet />
    </PhoneFrame>
  );
}

function LandingRedirect() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isOnboardingComplete = useOnboardingStore((state) => state.isOnboardingComplete);
  const onboardingState = useOnboardingStore.getState();

  if (isAuthenticated && isOnboardingComplete) {
    return <Navigate to="/home" replace />;
  }

  if (isAuthenticated && !isOnboardingComplete) {
    return <Navigate to={getFirstIncompleteOnboardingRoute(onboardingState)} replace />;
  }

  return <Navigate to="/splash" replace />;
}

function MainAppGate() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isOnboardingComplete = useOnboardingStore((state) => state.isOnboardingComplete);
  const onboardingState = useOnboardingStore.getState();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!isOnboardingComplete) {
    return <Navigate to={getFirstIncompleteOnboardingRoute(onboardingState)} replace />;
  }

  return <Outlet />;
}

function PublicGate() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isOnboardingComplete = useOnboardingStore((state) => state.isOnboardingComplete);

  if (isAuthenticated && isOnboardingComplete) {
    return <Navigate to="/home" replace />;
  }

  return <Outlet />;
}

function OnboardingGate() {
  const location = useLocation();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isOnboardingComplete = useOnboardingStore((state) => state.isOnboardingComplete);
  const onboardingState = useOnboardingStore.getState();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (isOnboardingComplete) {
    return <Outlet />;
  }

  const activeStep = getFirstIncompleteOnboardingRoute(onboardingState);
  if (location.pathname !== activeStep) {
    return <Navigate to={activeStep} replace />;
  }

  return <Outlet />;
}

export const router = createBrowserRouter([
  {
    element: <FrameLayout />,
    children: [
      { path: '/', element: <LandingRedirect /> },
      { path: '/splash', element: <SplashPage /> },
      {
        element: <PublicGate />,
        children: [
          { path: '/welcome', element: <WelcomePage /> },
          { path: '/login', element: <LoginPage /> },
          { path: '/signup', element: <SignupPage /> },
          { path: '/forgot-password', element: <ForgotPasswordPage /> },
          { path: '/otp', element: <OtpPage /> },
        ],
      },
      {
        element: <OnboardingGate />,
        children: [
          { path: '/onboarding/create-profile', element: <CreateProfilePage /> },
          { path: '/onboarding/photos', element: <PhotosPage /> },
          { path: '/onboarding/gender', element: <GenderPage /> },
          { path: '/onboarding/preference', element: <PreferencePage /> },
          { path: '/onboarding/interests', element: <InterestsPage /> },
          { path: '/onboarding/location', element: <LocationPage /> },
        ],
      },
      {
        element: <MainAppGate />,
        children: [
          {
            path: '/home',
            element: <HomeLayout />,
            children: [
              { index: true, element: <HomeTab /> },
              { path: 'discover', element: <DiscoverTab /> },
              { path: 'likes', element: <LikesTab /> },
              { path: 'matches', element: <MatchesTab /> },
              { path: 'chat', element: <ChatTab /> },
              { path: 'notifications', element: <NotificationsTab /> },
              { path: 'profile', element: <ProfileTab /> },
            ],
          },
        ],
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);
