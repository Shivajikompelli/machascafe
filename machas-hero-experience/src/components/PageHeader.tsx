import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MapPin, Menu } from 'lucide-react';

export const APP_ROUTES = [
  { label: 'HOME', to: '/' },
  { label: 'SIGNATURES', to: '/signatures' },
  { label: 'MENU', to: '/menu' },
  { label: 'ABOUT', to: '/about' },
  { label: 'REVIEWS', to: '/reviews' },
  { label: 'COURTYARD', to: '/courtyard' },
  { label: 'BOOKING', to: '/booking' },
  { label: 'REELS', to: '/reels' },
];

interface PageHeaderProps {
  onOpenVisitModal: () => void;
  onOpenMobileMenu: () => void;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  onOpenVisitModal,
  onOpenMobileMenu,
}) => {
  return (
    <header className="relative z-40 w-full border-b border-[#8F5A34]/18 bg-[#F6ECDA]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[72px] sm:px-10">
        {/* Logo -> Home */}
        <Link
          to="/"
          aria-label="Macha's Coffee & Kitchen Home"
          className="flex items-center gap-2.5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white p-1 shadow-xs ring-1 ring-[#4A2E1B]/12 sm:h-11 sm:w-11">
            <img
              src="/assets/logo.png"
              alt="Macha's Coffee & Kitchen"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="font-serif-accent hidden text-base font-semibold text-[#4A2E1B] sm:inline">
            Macha&apos;s
          </span>
        </Link>

        {/* Desktop Route Links */}
        <nav aria-label="Primary page navigation" className="hidden items-center gap-1 md:flex">
          {APP_ROUTES.map((route) => (
            <NavLink
              key={route.to}
              to={route.to}
              end={route.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-[11px] font-bold tracking-[0.12em] transition ${
                  isActive
                    ? 'bg-[#4A2E1B] text-[#FAF3E6]'
                    : 'text-[#2C1B10]/78 hover:bg-[#E4CFA9] hover:text-[#4A2E1B]'
                }`
              }
            >
              {route.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <NavLink
            to="/visit"
            className={({ isActive }) =>
              `hidden rounded-full px-5 py-2 text-[11px] font-bold tracking-[0.12em] transition md:inline-flex ${
                isActive
                  ? 'bg-[#4A2E1B] text-[#FAF3E6]'
                  : 'border border-[#4A2E1B]/30 text-[#4A2E1B] hover:bg-[#E4CFA9]'
              }`
            }
          >
            VISIT US
          </NavLink>

          <button
            type="button"
            onClick={onOpenVisitModal}
            aria-label="Visit Macha's Coffee & Kitchen"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#4A2E1B]/10 text-[#4A2E1B] transition hover:bg-[#4A2E1B]/18 md:hidden"
          >
            <MapPin className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#4A2E1B]/10 text-[#4A2E1B] transition hover:bg-[#4A2E1B]/18 md:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
