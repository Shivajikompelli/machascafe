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
    <header className="sticky top-0 z-40 w-full border-b border-[#181512]/10 bg-[#FAF6F0]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[72px] sm:px-10">
        {/* Logo -> Home */}
        <Link
          to="/"
          aria-label="Macha's Coffee & Kitchen Home"
          className="flex items-center gap-2.5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white p-1 shadow-xs ring-1 ring-[#181512]/10 sm:h-11 sm:w-11">
            <img
              src="/assets/logo.png"
              alt="Macha's Coffee & Kitchen"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="font-serif-accent hidden text-base font-semibold text-[#1F3B28] sm:inline">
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
                    ? 'bg-[#1F3B28] text-[#FAF6F0]'
                    : 'text-[#181512]/75 hover:bg-[#EDE6D8] hover:text-[#1F3B28]'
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
                  ? 'bg-[#181512] text-[#FAF6F0]'
                  : 'bg-[#1F3B28] text-[#FAF6F0] hover:bg-[#162b1d]'
              }`
            }
          >
            VISIT US
          </NavLink>

          <button
            type="button"
            onClick={onOpenVisitModal}
            aria-label="Visit Macha's Coffee & Kitchen"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#1F3B28]/10 text-[#1F3B28] transition hover:bg-[#1F3B28]/18 md:hidden"
          >
            <MapPin className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#1F3B28]/10 text-[#1F3B28] transition hover:bg-[#1F3B28]/18 md:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
