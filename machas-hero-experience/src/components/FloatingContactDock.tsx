import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';

const WHATSAPP_URL = buildWhatsAppUrl("Hi Macha's Coffee & Kitchen!");
const INSTAGRAM_URL = SITE_CONFIG.instagramUrl;

const MOBILE_VISIBLE_SELECTORS = '#reviews, #visit, footer[aria-label="Site footer"]';

export const FloatingContactDock: React.FC = () => {
  const { pathname } = useLocation();
  const [showOnMobile, setShowOnMobile] = useState(
    () => pathname === '/reviews' || pathname === '/visit',
  );

  useEffect(() => {
    const visibilityMap = new Map<Element, boolean>();
    const observed = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibilityMap.set(entry.target, entry.isIntersecting);
        });
        const anyVisible = Array.from(visibilityMap.values()).some(Boolean);
        setShowOnMobile(anyVisible);
      },
      { threshold: 0.05 },
    );

    const syncTargets = () => {
      const targets = Array.from(document.querySelectorAll(MOBILE_VISIBLE_SELECTORS));
      targets.forEach((el) => {
        if (!observed.has(el)) {
          observed.add(el);
          visibilityMap.set(el, false);
          observer.observe(el);
        }
      });
    };

    syncTargets();
    const mo = new MutationObserver(syncTargets);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return (
    <aside
      aria-label="Quick contact actions"
      className="fixed bottom-3.5 right-3.5 z-40 flex flex-col items-end gap-2 sm:bottom-5 sm:right-5"
    >
      {/* WhatsApp (always visible on mobile & desktop) */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md shadow-black/20 ring-1 ring-white/85 transition hover:-translate-y-0.5 hover:bg-[#1fb858] active:scale-95 sm:h-10 sm:w-10"
      >
        <span className="pointer-events-none absolute right-full mr-2 hidden whitespace-nowrap rounded-full bg-[#1A1714] px-2.5 py-1 text-[10px] font-semibold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 md:block">
          WhatsApp
        </span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      </a>

      {/* Phone & Instagram: always visible on desktop; on mobile only in Reviews, Visit Us, and Footer */}
      <div
        className={`flex-col items-end gap-2 ${
          showOnMobile ? 'flex' : 'hidden md:flex'
        }`}
      >
        {/* Phone */}
        <a
          href={SITE_CONFIG.phoneHref}
          aria-label="Call Macha's Coffee & Kitchen"
          className="group relative flex h-9 w-9 items-center justify-center rounded-full bg-[#4A2E1B] text-[#FAF6EE] shadow-md shadow-black/20 ring-1 ring-white/85 transition hover:-translate-y-0.5 hover:bg-[#362012] active:scale-95 sm:h-10 sm:w-10"
        >
          <span className="pointer-events-none absolute right-full mr-2 hidden whitespace-nowrap rounded-full bg-[#2C1B10] px-2.5 py-1 text-[10px] font-semibold text-[#FAF6EE] opacity-0 shadow-md transition-opacity group-hover:opacity-100 md:block">
            Call Café
          </span>
          <Phone className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
        </a>

        {/* Instagram */}
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Macha's on Instagram"
          className="group relative flex h-9 w-9 items-center justify-center rounded-full bg-[#2C1B10] text-[#FAF6EE] shadow-md shadow-black/20 ring-1 ring-white/85 transition hover:-translate-y-0.5 hover:bg-[#E1306C] active:scale-95 sm:h-10 sm:w-10"
        >
          <span className="pointer-events-none absolute right-full mr-2 hidden whitespace-nowrap rounded-full bg-[#2C1B10] px-2.5 py-1 text-[10px] font-semibold text-[#FAF6EE] opacity-0 shadow-md transition-opacity group-hover:opacity-100 md:block">
            Instagram
          </span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
        </a>
      </div>
    </aside>
  );
};
