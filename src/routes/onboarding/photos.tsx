import { useEffect, useMemo, useRef } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/layout/glass-card';
import { GradientButton } from '@/components/layout/gradient-button';
import { OnboardingShell } from '@/components/navigation/onboarding-shell';
import { onboardingTotalSteps } from '@/lib/onboarding';
import { useOnboardingStore } from '@/store/onboardingStore';
import { mockUsers } from '@/lib/mock/mockUsers';
import { Badge } from '@/components/ui/badge';

const presetPhotos = mockUsers.slice(0, 4).map((profile) => profile.photos[0]).filter((photo): photo is string => Boolean(photo));

export function PhotosPage() {
  const navigate = useNavigate();
  const { photos, addPhoto, removePhoto, setStepIndex } = useOnboardingStore();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const objectUrls = useRef<string[]>([]);

  useEffect(() => {
    setStepIndex(1);
  }, [setStepIndex]);

  useEffect(() => () => {
    objectUrls.current.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  const slots = useMemo(() => Array.from({ length: 4 }, (_, index) => photos[index] ?? ''), [photos]);
  const canContinue = photos.length > 0;

  const handleFiles = (files: FileList | null) => {
    if (!files?.length) {
      return;
    }
    Array.from(files).forEach((file) => {
      const url = URL.createObjectURL(file);
      objectUrls.current.push(url);
      addPhoto(url);
    });
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <OnboardingShell step={1} totalSteps={onboardingTotalSteps} title="Add photos" description="Choose four strong images that feel polished and natural.">
      <div className="space-y-4">
        <input ref={inputRef} type="file" accept="image/*" multiple className="hidden" onChange={(event) => handleFiles(event.target.files)} />
        <div className="grid grid-cols-2 gap-3">
          {slots.map((slot, index) => (
            <button
              key={`${slot}-${index}`}
              type="button"
              onClick={() => {
                if (slot) {
                  removePhoto(slot);
                } else {
                  inputRef.current?.click();
                }
              }}
              className="group relative aspect-[3/4] overflow-hidden rounded-[1.45rem] border border-dashed border-white/12 bg-white/5"
            >
              {slot ? (
                <>
                  <img src={slot} alt={`Uploaded ${index + 1}`} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                  <div className="absolute right-2 top-2 rounded-full bg-black/65 p-2 text-white">
                    <Trash2 className="h-4 w-4" />
                  </div>
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-white/60">
                  <ImagePlus className="h-6 w-6" />
                  <span className="text-xs font-medium">Tap to add</span>
                </div>
              )}
            </button>
          ))}
        </div>

        <GlassCard className="space-y-3 p-4">
          <p className="text-sm font-semibold text-white">Preset suggestions</p>
          <div className="flex flex-wrap gap-2">
            {presetPhotos.map((photo) => (
              <Button key={photo} type="button" variant="glass" size="sm" onClick={() => addPhoto(photo)}>
                Add sample
              </Button>
            ))}
          </div>
          <p className="text-xs leading-5 text-white/52">You can mix uploaded photos with sample images. No backend is involved — everything stays on the device.</p>
        </GlassCard>

        <GradientButton disabled={!canContinue} onClick={() => navigate('/onboarding/gender')}>
          Continue
        </GradientButton>
        <div className="text-center text-xs text-white/45">
          Selected <Badge variant="outline">{photos.length}/4</Badge>
        </div>
      </div>
    </OnboardingShell>
  );
}
