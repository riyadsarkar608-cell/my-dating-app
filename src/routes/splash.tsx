import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { useOnboardingStore } from '@/store/onboardingStore';
import { GlassCard } from '@/components/layout/glass-card';

export function SplashPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const { isOnboardingComplete } = useOnboardingStore();

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      if (isAuthenticated && isOnboardingComplete) {
        navigate('/home', { replace: true });
        return;
      }
      if (isAuthenticated) {
        navigate('/onboarding/create-profile', { replace: true });
        return;
      }
      navigate('/welcome', { replace: true });
    }, 2000);

    return () => window.clearTimeout(timeout);
  }, [isAuthenticated, isOnboardingComplete, navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: 'easeOut' }} className="w-full max-w-sm">
        <GlassCard className="space-y-6 p-8 text-center">
          <motion.div
            animate={{ rotate: [0, 4, -4, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 3.5, repeat: Infinity, repeatType: 'reverse' }}
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-[1.8rem] bg-luxury-gradient shadow-glass"
          >
            <Sparkles className="h-9 w-9 text-white" />
          </motion.div>
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-pink-300/80">Premium AI Dating</p>
            <h1 className="text-3xl font-extrabold tracking-tight text-white">LuxeMatch</h1>
            <p className="text-sm leading-6 text-white/68">Curated chemistry, elevated design, and intelligent matches built for meaningful connection.</p>
          </div>
          <motion.div className="h-1 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-luxury-gradient"
              initial={{ width: '18%' }}
              animate={{ width: ['18%', '92%'] }}
              transition={{ duration: 2, ease: 'easeInOut' }}
            />
          </motion.div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
