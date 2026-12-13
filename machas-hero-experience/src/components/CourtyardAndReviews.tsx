import React from 'react';
import { motion } from 'framer-motion';
import { Star, Trees, Car, Sun, ExternalLink } from 'lucide-react';
import { COURTYARD_SPOTS, REVIEWS } from '../data/siteContent';

const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps/search/?api=1&query=Macha%27s+Coffee+and+Kitchen+Saroornagar+Sagar+Ring+Road+Hyderabad';

const VENUE_HIGHLIGHTS = [
  { icon: Trees, label: 'Open-Air Courtyard', detail: 'Bamboo pergolas & palm seating' },
  { icon: Car, label: 'Drive-Through & Parking', detail: 'Effortless curbside pickup' },
  { icon: Sun, label: '10 AM – 10:30 PM', detail: 'Sunlit mornings to starlit nights' },
];

export const CourtyardSection: React.FC = () => (
      <section
        id="courtyard"
        aria-labelledby="courtyard-heading"
        className="border-t border-[#1A1714]/8 bg-[#F4EFE6] px-5 py-16 text-[#1A1714] sm:px-10 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-readout flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#1F3B28]">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#1F3B28]" />
                The Space · Saroornagar, Hyderabad
              </p>
              <h2
                id="courtyard-heading"
                className="mt-2.5 text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#1A1714]"
              >
                Designed for{' '}
                <em className="font-serif-accent font-medium italic text-[#1F3B28]">open-air</em>{' '}
                evenings.
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              {VENUE_HIGHLIGHTS.map(({ icon: Icon, label, detail }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-2xl bg-[#FAF6F0] px-4 py-3 ring-1 ring-[#1A1714]/8"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#1F3B28]" />
                  <div>
                    <p className="text-xs font-bold text-[#1A1714]">{label}</p>
                    <p className="text-[11px] text-[#1A1714]/60">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Asymmetric Editorial Bento Grid of Real Courtyard Photos */}
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12">
            {COURTYARD_SPOTS.map((spot, idx) => {
              const spanClass =
                idx === 0
                  ? 'md:col-span-7 md:aspect-[16/10]'
                  : idx === 1
                    ? 'md:col-span-5 md:aspect-[4/3]'
                    : idx === 2
                      ? 'md:col-span-5 md:aspect-[4/3]'
                      : 'md:col-span-7 md:aspect-[16/10]';

              return (
                <motion.figure
                  key={spot.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group relative aspect-[4/3] overflow-hidden rounded-[24px] bg-[#DDD5C7] ${spanClass}`}
                >
                  <img
                    src={spot.image}
                    alt={`${spot.title} — ${spot.subtitle}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1A1714]/75 via-[#1A1714]/25 to-transparent" />
                  <figcaption className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                    <div>
                      <p className="text-base font-bold leading-tight">{spot.title}</p>
                      <p className="mt-0.5 text-xs text-white/80">{spot.subtitle}</p>
                    </div>
                    <span className="font-mono-readout text-[10px] uppercase tracking-[0.14em] text-white/75">
                      0{idx + 1}
                    </span>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        </div>
      </section>
);

export const ReviewsSection: React.FC = () => (
      <section
        id="reviews"
        aria-labelledby="reviews-heading"
        className="border-t border-[#1A1714]/8 bg-white px-5 py-16 text-[#1A1714] sm:px-10 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono-readout flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#1F3B28]">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#1F3B28]" />
                Guest Notes · Google Reviews
              </p>
              <h2
                id="reviews-heading"
                className="mt-2.5 text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#1A1714]"
              >
                Loved by the{' '}
                <em className="font-serif-accent font-medium italic text-[#1F3B28]">
                  neighbourhood.
                </em>
              </h2>
            </div>

            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 self-start rounded-full bg-[#F4EFE6] px-5 py-3 transition hover:bg-[#EAE2D4] md:self-auto"
            >
              <div className="flex items-center gap-1 text-[#1F3B28]">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-[#1F3B28]" />
                ))}
              </div>
              <div className="h-4 w-px bg-[#1A1714]/15" aria-hidden="true" />
              <span className="font-mono-readout inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums text-[#1A1714]">
                4.7 / 5 on Google Maps
                <ExternalLink className="h-3.5 w-3.5 text-[#1F3B28]" />
              </span>
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map((review, idx) => (
              <motion.blockquote
                key={review.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between rounded-[24px] bg-[#FAF6F0] p-6 ring-1 ring-[#1A1714]/8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-[#1F3B28]">
                      {Array.from({ length: review.stars }).map((_, s) => (
                        <Star key={s} className="h-3.5 w-3.5 fill-[#1F3B28]" />
                      ))}
                    </div>
                    <span className="font-mono-readout text-[10px] uppercase tracking-[0.12em] text-[#1F3B28]/80">
                      {review.tag}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-[1.65] text-[#1A1714]/85">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                <footer className="mt-5 flex items-end justify-between gap-2 border-t border-[#1A1714]/8 pt-3.5 text-xs">
                  <div className="min-w-0">
                    <p className="truncate font-bold text-[#1A1714]">{review.name}</p>
                    <p className="mt-0.5 text-[11px] text-[#1A1714]/55">{review.role}</p>
                  </div>
                  <span className="font-mono-readout shrink-0 text-[10px] uppercase tracking-wider text-[#1A1714]/45">
                    {review.when}
                  </span>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>
);

export const CourtyardAndReviews: React.FC = () => (
  <>
    <CourtyardSection />
    <ReviewsSection />
  </>
);
