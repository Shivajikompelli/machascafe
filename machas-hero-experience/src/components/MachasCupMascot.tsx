import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export type MascotMode = 'walking' | 'hop' | 'idle' | 'docked';

export interface MachasCupMascotProps {
  mode?: MascotMode;
  size?: 'hero' | 'dock';
  steamSpeed?: 'normal' | 'fast';
  showLegs?: boolean;
  layoutId?: string;
  className?: string;
}

const SPRING_TRANSITION = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 24,
};

export const MachasCupMascot: React.FC<MachasCupMascotProps> = ({
  mode = 'idle',
  size = 'hero',
  steamSpeed = 'normal',
  showLegs = mode !== 'docked',
  layoutId = 'machas-mascot',
  className = '',
}) => {
  const isDock = size === 'dock' || mode === 'docked';
  const steamDuration = steamSpeed === 'fast' ? 1.05 : 2.35;

  // Body vertical bounce + playful tilt per choreography stage
  const bodyAnimate =
    mode === 'walking'
      ? {
          y: [0, -11, 0, -11, 0],
          rotate: [-3.5, 2.5, -3.5, 2.5, -2],
          scaleY: [1, 1.03, 0.97, 1.03, 1],
          scaleX: [1, 0.98, 1.02, 0.98, 1],
        }
      : mode === 'hop'
        ? {
            y: [0, -28, 3, -6, 0],
            rotate: [0, -10, 7, -2, 0],
            scaleY: [1, 1.08, 0.93, 1.02, 1],
            scaleX: [1, 0.94, 1.06, 0.99, 1],
          }
        : mode === 'idle'
          ? {
              y: [0, -5, 0],
              rotate: [-0.8, 1.2, -0.8],
              scaleY: 1,
              scaleX: 1,
            }
          : {
              y: 0,
              rotate: 0,
              scaleY: 1,
              scaleX: 1,
            };

  const bodyTransition =
    mode === 'walking'
      ? {
          duration: 0.72,
          repeat: Infinity,
          ease: 'easeInOut' as const,
        }
      : mode === 'hop'
        ? {
            duration: 0.78,
            times: [0, 0.36, 0.64, 0.84, 1],
            ease: [0.22, 1, 0.36, 1] as const,
          }
        : mode === 'idle'
          ? {
              duration: 3.4,
              repeat: Infinity,
              ease: 'easeInOut' as const,
            }
          : SPRING_TRANSITION;

  return (
    <motion.div
      layoutId={layoutId}
      transition={SPRING_TRANSITION}
      className={`relative inline-flex select-none flex-col items-center ${className}`}
    >
      {/* Rising Aromatic Steam Wisps */}
      <div
        aria-hidden="true"
        className={`pointer-events-none relative flex items-end justify-center ${
          isDock ? '-mb-1 h-4 w-8' : '-mb-2 h-10 w-20 sm:h-12 sm:w-22'
        }`}
      >
        {[
          { delay: 0, xOffset: isDock ? -4 : -10, height: isDock ? 14 : 34, drift: isDock ? -2 : -5 },
          { delay: steamDuration * 0.32, xOffset: 0, height: isDock ? 18 : 42, drift: isDock ? 2 : 5 },
          { delay: steamDuration * 0.64, xOffset: isDock ? 4 : 10, height: isDock ? 13 : 32, drift: isDock ? -1.5 : -4 },
        ].map((wisp, idx) => (
          <motion.svg
            key={`${idx}-${steamSpeed}`}
            viewBox="0 0 24 56"
            fill="none"
            style={{
              height: wisp.height,
              marginLeft: idx === 0 ? 0 : isDock ? -3 : -4,
            }}
            className="overflow-visible"
            initial={{ opacity: 0, y: 6, x: 0, scale: 0.85 }}
            animate={{
              opacity: [0, isDock ? 0.75 : 0.62, isDock ? 0.55 : 0.42, 0],
              y: [isDock ? 4 : 10, isDock ? -4 : -14, isDock ? -9 : -28],
              x: [0, wisp.drift, wisp.drift * -0.4],
              scale: [0.85, 1.05, 1.18],
            }}
            transition={{
              duration: steamDuration,
              delay: wisp.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <path
              d="M12 52 C6 40, 18 30, 11 19 C7 12, 13 6, 12 2"
              stroke={isDock ? '#C89B6E' : '#6F4E37'}
              strokeWidth={isDock ? 2.6 : 2.2}
              strokeLinecap="round"
            />
          </motion.svg>
        ))}
      </div>

      {/* Clean Studio Corrugated Takeaway Cup */}
      <motion.div
        animate={bodyAnimate}
        transition={bodyTransition}
        style={{ originY: 0.85 }}
        className={`relative z-10 flex items-center justify-center ${
          isDock
            ? 'h-[52px] w-[42px]'
            : 'h-[112px] w-[86px] sm:h-[128px] sm:w-[98px] md:h-[138px] md:w-[106px]'
        }`}
      >
        <img
          src="/assets/machas-cup-clean.png"
          alt="Macha's Coffee & Kitchen takeaway cup mascot"
          draggable={false}
          className="h-full w-full object-contain drop-shadow-[0_12px_18px_rgba(44,30,22,0.16)]"
        />
      </motion.div>

      {/* Expressive Bouncy Animated Legs (tuck away smoothly when docked) */}
      <AnimatePresence initial={false}>
        {showLegs && !isDock && (
          <motion.div
            key="mascot-legs"
            aria-hidden="true"
            initial={{ opacity: 0, scaleY: 0.2, y: -12 }}
            animate={{ opacity: 1, scaleY: 1, y: 0 }}
            exit={{ opacity: 0, scaleY: 0, y: -16 }}
            transition={SPRING_TRANSITION}
            style={{ originY: 0 }}
            className="relative z-0 -mt-3 flex flex-col items-center"
          >
            <svg
              viewBox="0 0 120 64"
              fill="none"
              className="h-12 w-24 overflow-visible sm:h-14 sm:w-28"
            >
              {/* Left Leg */}
              <motion.g
                style={{ originX: '44px', originY: '6px' }}
                animate={
                  mode === 'walking'
                    ? {
                        rotate: [24, -24, 24],
                        y: [0, -7, 0],
                      }
                    : mode === 'hop'
                      ? {
                          rotate: [0, 28, -8, 0],
                          y: [0, -8, 2, 0],
                        }
                      : {
                          rotate: [0, -3, 0],
                          y: 0,
                        }
                }
                transition={
                  mode === 'walking'
                    ? { duration: 0.72, repeat: Infinity, ease: 'easeInOut' }
                    : mode === 'hop'
                      ? { duration: 0.78, times: [0, 0.38, 0.72, 1], ease: 'easeInOut' }
                      : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                <path
                  d="M44 6 C42 22, 40 34, 41 48"
                  stroke="#2C1E16"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
                {/* Left little espresso shoe */}
                <path
                  d="M36 47 C36 44, 44 43, 50 47 C54 49.5, 53 54, 48 54 L36 54 C33 54, 33 49, 36 47 Z"
                  fill="#3B2314"
                />
                <path
                  d="M35 53 L51 53"
                  stroke="#C89B6E"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </motion.g>

              {/* Right Leg */}
              <motion.g
                style={{ originX: '76px', originY: '6px' }}
                animate={
                  mode === 'walking'
                    ? {
                        rotate: [-24, 24, -24],
                        y: [-7, 0, -7],
                      }
                    : mode === 'hop'
                      ? {
                          rotate: [0, -28, 8, 0],
                          y: [0, -8, 2, 0],
                        }
                      : {
                          rotate: [0, 3, 0],
                          y: 0,
                        }
                }
                transition={
                  mode === 'walking'
                    ? { duration: 0.72, repeat: Infinity, ease: 'easeInOut' }
                    : mode === 'hop'
                      ? { duration: 0.78, times: [0, 0.38, 0.72, 1], ease: 'easeInOut' }
                      : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                <path
                  d="M76 6 C78 22, 80 34, 79 48"
                  stroke="#2C1E16"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
                {/* Right little espresso shoe */}
                <path
                  d="M70 47 C76 43, 84 44, 84 47 C87 49, 87 54, 84 54 L72 54 C67 54, 66 49.5, 70 47 Z"
                  fill="#3B2314"
                />
                <path
                  d="M69 53 L85 53"
                  stroke="#C89B6E"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </motion.g>
            </svg>

            {/* Grounded shadow ellipse that responds to walk/hop lift */}
            <motion.div
              animate={
                mode === 'walking'
                  ? { scaleX: [1, 0.84, 1, 0.84, 1], opacity: [0.22, 0.14, 0.22, 0.14, 0.22] }
                  : mode === 'hop'
                    ? { scaleX: [1, 0.58, 1.06, 1], opacity: [0.22, 0.1, 0.26, 0.22] }
                    : { scaleX: [1, 0.94, 1], opacity: [0.2, 0.16, 0.2] }
              }
              transition={
                mode === 'walking'
                  ? { duration: 0.72, repeat: Infinity, ease: 'easeInOut' }
                  : mode === 'hop'
                    ? { duration: 0.78, times: [0, 0.36, 0.64, 1] }
                    : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
              }
              className="-mt-1.5 h-3 w-28 rounded-full bg-[#2C1E16] blur-[3px]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
