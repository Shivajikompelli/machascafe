import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export type IntroPhase = 'video' | 'cup-reveal' | 'docked';

export interface IntroMascotExperienceProps {
  onPhaseChange?: (phase: IntroPhase) => void;
}

const VIDEO_PLAYBACK_RATE = 0.72;
const INTRO_DURATION_SECONDS = 5.2 / VIDEO_PLAYBACK_RATE;
const INTRO_SESSION_KEY = 'machas_intro_seen';

function shouldSkipIntro(): boolean {
  if (typeof window === 'undefined') return true;
  if (window.location.pathname !== '/') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  try {
    if (window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1') return true;
  } catch {
    // Ignore storage restrictions
  }
  return false;
}

export const IntroMascotExperience: React.FC<IntroMascotExperienceProps> = ({
  onPhaseChange,
}) => {
  const [phase, setPhase] = useState<IntroPhase>(() =>
    shouldSkipIntro() ? 'docked' : 'video',
  );
  const [showExactLogo, setShowExactLogo] = useState(false);
  const [startX, setStartX] = useState(() => {
    if (typeof window === 'undefined') return -420;
    const vw = window.innerWidth;
    const vidW = vw < 640 ? vw * 0.88 : vw < 768 ? vw * 0.74 : Math.min(vw * 0.6, 760);
    return -Math.round((vw - vidW) / 2) - 44;
  });

  useEffect(() => {
    const computeStartX = () => {
      const vw = window.innerWidth;
      const vidW = vw < 640 ? vw * 0.88 : vw < 768 ? vw * 0.74 : Math.min(vw * 0.6, 760);
      setStartX(-Math.round((vw - vidW) / 2) - 44);
    };
    window.addEventListener('resize', computeStartX);
    return () => window.removeEventListener('resize', computeStartX);
  }, []);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const advancedRef = useRef(false);

  const updatePhase = useCallback(
    (next: IntroPhase) => {
      setPhase(next);
      onPhaseChange?.(next);
    },
    [onPhaseChange],
  );

  // Sync initial skipped state with parent immediately
  useEffect(() => {
    if (phase === 'docked') {
      advancedRef.current = true;
      onPhaseChange?.('docked');
    }
  }, [phase, onPhaseChange]);

  // Finish intro splash cleanly directly into the landing page (no corner cup dock)
  const finishIntro = useCallback(() => {
    if (advancedRef.current) return;
    advancedRef.current = true;
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
    updatePhase('docked');
  }, [updatePhase]);

  // Apply calmer playback speed to the walking cup video
  useEffect(() => {
    if (phase !== 'video') return;
    if (videoRef.current) {
      videoRef.current.playbackRate = VIDEO_PLAYBACK_RATE;
    }
  }, [phase]);

  // Safety fallback timer in case browser delays video autoplay
  useEffect(() => {
    if (phase !== 'video') return;
    const fallbackTimer = window.setTimeout(() => {
      finishIntro();
    }, 8400);
    return () => window.clearTimeout(fallbackTimer);
  }, [phase, finishIntro]);

  // Lock body scroll while intro overlay is covering the screen
  useEffect(() => {
    if (phase === 'docked') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [phase]);

  const handleVideoTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || showExactLogo) return;
    // Right as the golden caramel swirl peaks (~3.65s source time), cross-fade cleanly
    // into the exact official Macha's Coffee & Kitchen logo.
    if (vid.currentTime >= 3.65) {
      setShowExactLogo(true);
    }
  };

  return (
    <AnimatePresence>
      {phase === 'video' && (
        <motion.div
          key="intro-splash-backdrop"
          initial={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 1.05, filter: 'blur(16px)' }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background:
              'radial-gradient(ellipse 84% 76% at 50% 40%, #EFE2C6 0%, #DEC69E 52%, #C6A26E 100%)',
          }}
          className="fixed inset-0 z-[70] flex items-center justify-center overflow-hidden"
        >
          {/* Soft warm golden champagne top sheen matching the hero stage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              background:
                'radial-gradient(circle at 50% 24%, rgba(255,248,232,0.58) 0%, rgba(255,248,232,0) 62%)',
            }}
          />

          {/* Transparent walking cup video starts off the far-left browser bezel and walks cleanly to dead-center */}
          <motion.div
            initial={{ x: startX, opacity: 1, scale: 1 }}
            animate={{
              x: 0,
              opacity: showExactLogo ? 0 : 1,
              scale: 1,
            }}
            transition={{
              x: { duration: 2.95, ease: [0.22, 0.61, 0.36, 1] },
              opacity: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
            }}
            className="relative z-10 flex h-full w-full items-center justify-center"
          >
            <video
              ref={videoRef}
              poster="/assets/cup_walking_poster.jpg"
              autoPlay
              muted
              playsInline
              preload="auto"
              onLoadedMetadata={(e) => {
                e.currentTarget.playbackRate = VIDEO_PLAYBACK_RATE;
              }}
              onTimeUpdate={handleVideoTimeUpdate}
              onEnded={finishIntro}
              onError={finishIntro}
              className="w-[88vw] max-w-[760px] object-contain sm:w-[74vw] md:w-[60vw]"
            >
              <source src="/assets/cup_walking_transparent.webm" type="video/webm" />
              <source src="/assets/cup_walking.mp4" type="video/mp4" />
            </video>
          </motion.div>

          {/* Exact Official Macha's Coffee & Kitchen Logo blooms out of the caramel swirl */}
          <AnimatePresence>
            {showExactLogo && (
              <motion.div
                key="exact-official-logo"
                initial={{ opacity: 0, scale: 0.88, filter: 'blur(6px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6"
              >
                <img
                  src="/machas-logo.png"
                  alt="Macha's Coffee & Kitchen"
                  className="w-[240px] max-w-[72vw] object-contain drop-shadow-[0_4px_12px_rgba(35,24,18,0.08)] sm:w-[300px] md:w-[340px]"
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Subtle Skip Intro pill */}
          <motion.button
            type="button"
            onClick={finishIntro}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed right-5 top-5 z-[75] cursor-pointer rounded-full border border-[#2C1E16]/20 bg-[#FAF6F0]/85 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#2C1E16] shadow-sm backdrop-blur-sm transition hover:bg-[#2C1E16] hover:text-[#FAF6F0]"
          >
            Skip Intro
          </motion.button>

          {/* Razor-thin deep espresso progress bar along bottom edge */}
          <motion.div
            aria-hidden="true"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none fixed inset-x-0 bottom-0 z-[75] h-[3px] bg-[#2C1E16]/15"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: INTRO_DURATION_SECONDS, ease: 'linear' }}
              style={{ originX: 0 }}
              className="h-full w-full bg-gradient-to-r from-[#5C361B] via-[#3B2314] to-[#231812]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
