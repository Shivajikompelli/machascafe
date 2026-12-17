import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Clock,
  Phone,
  Camera,
  Navigation,
  Send,
  ArrowUp,
  ArrowUpRight,
  Mail,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import { scrollToTarget } from '../lib/scroll-engine';

const MAPS_URL = SITE_CONFIG.mapsUrl;
const INSTAGRAM_URL = SITE_CONFIG.instagramUrl;
const WHATSAPP_URL = buildWhatsAppUrl("Hi Macha's Coffee & Kitchen!");
const TRIVYON_WHATSAPP_URL = SITE_CONFIG.developerWhatsAppUrl;

const FOOTER_NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Kitchen Album', to: '/album' },
  { label: 'Signature Dishes', to: '/signatures' },
  { label: 'Menu Book', to: '/menu' },
  { label: 'Our Story', to: '/about' },
  { label: 'Guest Reviews', to: '/reviews' },
  { label: 'The Courtyard', to: '/courtyard' },
  { label: 'Booking & Events', to: '/booking' },
  { label: 'Instagram Reels', to: '/reels' },
  { label: 'Visit & Enquiry', to: '/visit' },
];

export const VisitFooter: React.FC = () => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const wordmarkRef = useRef<HTMLSpanElement | null>(null);

  // Scrolltide exact measured edge-to-edge wordmark (patterns/type.md)
  useEffect(() => {
    const el = wordmarkRef.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;

    const PROBE = 100;
    const fit = () => {
      el.style.fontSize = `${PROBE}px`;
      const cs = getComputedStyle(parent);
      const available =
        parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const natural = el.offsetWidth;
      if (natural > 0) {
        el.style.fontSize = `${(PROBE * available) / natural}px`;
      }
    };

    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(parent);
    return () => ro.disconnect();
  }, []);

  // Compute live Open/Closed badge from current time (11:00 AM – 11:00 PM)
  const isOpenNow = useMemo(() => {
    const now = new Date();
    const minutes = now.getHours() * 60 + now.getMinutes();
    return minutes >= 11 * 60 && minutes <= 23 * 60;
  }, []);

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanContact = contact.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanContact || !cleanMessage) return;

    window.open(
      buildWhatsAppUrl(
        `Hi Macha's Coffee & Kitchen!\nName: ${cleanName}\nContact: ${cleanContact}\nEnquiry: ${cleanMessage}`,
      ),
      '_blank',
      'noopener,noreferrer',
    );
    setSubmitted(true);
    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <>
      {/* ===================== VISIT & ENQUIRY SECTION (Warm Golden Coffee-Sand) ===================== */}
      <section
        id="visit"
        aria-labelledby="visit-heading"
        className="bg-theme-sand relative border-t border-[#8F5A34]/20 py-16 text-[#2C1B10] md:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* -------- LEFT: LOCATION, HOURS & DIRECT LINKS -------- */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF3E6]/90 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-[#4A2E1B] ring-1 ring-[#8F5A34]/22">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isOpenNow ? 'bg-[#8F5A34]' : 'bg-[#B39772]'
                    }`}
                  />
                  <span className="font-mono-readout uppercase tracking-[0.14em]">
                    {isOpenNow ? 'Open Now · Until 11:00 PM' : 'Opens Daily at 11:00 AM'}
                  </span>
                </div>

                <h2
                  id="visit-heading"
                  className="mt-5 text-[clamp(2.1rem,4.6vw,3.75rem)] font-bold leading-[1.0] tracking-[-0.03em] text-[#2C1B10]"
                >
                  Pull up a chair in our{' '}
                  <em className="font-serif-accent font-medium italic text-[#8F5A34]">courtyard.</em>
                </h2>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-[#2C1B10]/78">
                  Walk in for slow evening coffees, focused daytime workspace hours, family
                  gatherings, corporate events, or private courtyard parties beside Star Zudio on
                  Sagar Ring Road.
                </p>

                {/* Contact Details */}
                <div className="mt-8 space-y-4 border-t border-[#4A2E1B]/15 pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8F5A34]" />
                    <div>
                      <p className="font-semibold text-[#2C1B10]">
                        Beside Star Zudio, Sagar Ring Road
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#2C1B10]/70">
                        Flat No. 4-91/1, Altaf Nagar, Lingoji Guda, Saroornagar, Bairamalguda,
                        Hyderabad, Telangana 500079
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-x-6 gap-y-3 pt-1 text-xs">
                    <span className="inline-flex items-center gap-2 font-medium text-[#2C1B10]/85">
                      <Clock className="h-4 w-4 text-[#8F5A34]" />
                      Mon – Sun · 11:00 AM – 11:00 PM
                    </span>
                    <a
                      href="tel:+918897705522"
                      className="inline-flex items-center gap-2 font-medium text-[#2C1B10]/85 transition hover:text-[#4A2E1B]"
                    >
                      <Phone className="h-4 w-4 text-[#8F5A34]" />
                      +91 88977 05522
                    </a>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-medium text-[#2C1B10]/85 transition hover:text-[#4A2E1B]"
                    >
                      <Camera className="h-4 w-4 text-[#8F5A34]" />
                      @machasrestaurant
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#4A2E1B] px-6 py-3 text-xs font-extrabold tracking-[0.12em] text-[#FAF3E6] shadow-md shadow-[#4A2E1B]/20 transition hover:bg-[#362012] active:scale-95"
                >
                  <Navigation className="h-4 w-4" />
                  GET DIRECTIONS
                </a>
                <a
                  href="tel:+918897705522"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#4A2E1B]/30 bg-[#FAF3E6]/75 px-6 py-3 text-xs font-bold tracking-[0.12em] text-[#4A2E1B] transition hover:border-[#4A2E1B] hover:bg-[#FAF3E6] active:scale-95"
                >
                  <Phone className="h-4 w-4" />
                  CALL CAFÉ
                </a>
              </div>
            </div>

            {/* -------- RIGHT: GENERAL ENQUIRY FORM (Warm Champagne Card) -------- */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleEnquiry}
                className="rounded-[28px] bg-[#FAF3E6]/95 p-6 text-[#2C1B10] shadow-[0_24px_48px_-20px_rgba(74,46,27,0.24)] ring-1 ring-[#8F5A34]/22 sm:p-8"
              >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono-readout text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8F5A34]">
                    Get In Touch
                  </p>
                  <h3 className="font-serif-accent mt-1 text-2xl font-semibold text-[#2C1B10]">
                    Send an Enquiry
                  </h3>
                </div>
                <Mail className="h-5 w-5 text-[#4A2E1B]" />
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="font-mono-readout block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4A2E1B]/65"
                  >
                    Your Name
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Enter your full name"
                    className="mt-1.5 w-full rounded-xl border border-[#4A2E1B]/18 bg-white px-4 py-3 text-sm text-[#2C1B10] outline-none transition placeholder:text-[#4A2E1B]/35 focus:border-[#4A2E1B] focus:ring-2 focus:ring-[#4A2E1B]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-contact"
                    className="font-mono-readout block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4A2E1B]/65"
                  >
                    Phone or Email
                  </label>
                  <input
                    id="enquiry-contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => {
                      setContact(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="+91 98765 43210 or you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#4A2E1B]/18 bg-white px-4 py-3 text-sm text-[#2C1B10] outline-none transition placeholder:text-[#4A2E1B]/35 focus:border-[#4A2E1B] focus:ring-2 focus:ring-[#4A2E1B]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="font-mono-readout block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4A2E1B]/65"
                  >
                    Message
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Ask about party bookings, family gatherings, corporate events, workspace seating, or menu items..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-[#4A2E1B]/18 bg-white px-4 py-3 text-sm text-[#2C1B10] outline-none transition placeholder:text-[#4A2E1B]/35 focus:border-[#4A2E1B] focus:ring-2 focus:ring-[#4A2E1B]/15"
                  />
                </div>

                {submitted && (
                  <p className="flex items-center gap-2 rounded-xl bg-[#4A2E1B]/10 px-3.5 py-2.5 text-xs font-semibold text-[#4A2E1B]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    Enquiry ready in WhatsApp — we&apos;ll get back to you shortly!
                  </p>
                )}

                <button
                  type="submit"
                  className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#4A2E1B] px-6 py-3.5 text-xs font-extrabold tracking-[0.12em] text-[#FAF6EE] shadow-lg shadow-[#4A2E1B]/20 transition hover:bg-[#362012] active:scale-[0.98]"
                >
                  <Send className="h-4 w-4" />
                  SEND ENQUIRY
                </button>
              </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== SEPARATE SITE FOOTER (Deep Roasted Espresso) ===================== */}
      <footer
        aria-label="Site footer"
        className="relative border-t border-[#DEC69E]/20 bg-[#2F1D11] pt-14 text-[#FAF3E6] md:pt-16"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 80% 45% at 50% 0%, rgba(222, 198, 158, 0.12) 0%, rgba(47, 29, 17, 0) 72%)',
        }}
      >
        <div className="mx-auto max-w-7xl px-5 pb-10 sm:px-10">
          {/* -------- REGULAR FOOTER DIRECTORY: BRAND, ROUTES, SOCIALS & LICENSES -------- */}
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Col 1: Brand Emblem + Tagline + Social Icons */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3.5 group">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FAF3E6] p-1.5 shadow-md ring-2 ring-[#DEC69E]/35 transition group-hover:scale-105">
                <img
                  src="/assets/logo.png"
                  alt="Macha's Coffee & Kitchen"
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="font-serif-accent text-xl font-semibold leading-tight text-[#FAF3E6]">
                  Macha&apos;s Coffee &amp; Kitchen
                </p>
                <p className="font-mono-readout mt-0.5 text-[10px] uppercase tracking-[0.16em] text-[#DEC69E]/80">
                  Saroornagar · Open-Air Café
                </p>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#FAF3E6]/70">
              Handcrafted European plates, slow-poured South Indian filter kaapi, and breezy
              bamboo-courtyard evenings beside Star Zudio, Sagar Ring Road.
            </p>

            {/* Social Media Links & Icons */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Macha's on Instagram"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#FAF3E6]/10 px-3.5 text-xs font-semibold text-[#FAF3E6] ring-1 ring-[#DEC69E]/20 transition hover:bg-[#DEC69E] hover:text-[#2C1B10]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                Instagram
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Macha's on WhatsApp"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#FAF3E6]/10 px-3.5 text-xs font-semibold text-[#FAF3E6] ring-1 ring-[#DEC69E]/20 transition hover:bg-[#DEC69E] hover:text-[#2C1B10]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                WhatsApp
              </a>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Macha's on Google Maps"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF3E6]/10 text-[#FAF3E6] ring-1 ring-[#DEC69E]/20 transition hover:bg-[#DEC69E] hover:text-[#2C1B10]"
              >
                <MapPin className="h-4 w-4" />
              </a>

              <a
                href="tel:+918897705522"
                aria-label="Call Macha's Coffee & Kitchen"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF3E6]/10 text-[#FAF3E6] ring-1 ring-[#DEC69E]/20 transition hover:bg-[#DEC69E] hover:text-[#2C1B10]"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Page Routing Links */}
          <div className="md:col-span-4">
            <p className="font-mono-readout text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DEC69E]">
              Explore Pages
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm"
            >
              {FOOTER_NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group inline-flex items-center gap-1 text-[#FAF3E6]/80 transition hover:text-[#DEC69E]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Col 3: Licenses, Standards & Hours */}
          <div className="md:col-span-3">
            <p className="font-mono-readout text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DEC69E]">
              Licenses &amp; Standards
            </p>
            <div className="mt-4 space-y-3 text-xs text-[#FAF3E6]/75">
              <div className="flex items-start gap-2.5 rounded-2xl bg-[#FAF3E6]/[0.06] p-3.5 ring-1 ring-[#DEC69E]/15">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#DEC69E]" />
                <div>
                  <p className="font-semibold text-[#FAF3E6]">FSSAI Registered Kitchen</p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-[#FAF3E6]/65">
                    Certified food &amp; beverage hospitality · Telangana, India
                  </p>
                </div>
              </div>

              <div className="space-y-1.5 pl-1 text-[11px] text-[#FAF3E6]/75">
                <p className="font-mono-readout text-[9.5px] uppercase tracking-[0.14em] text-[#DEC69E]/85">
                  Hosted At Macha&apos;s
                </p>
                <p className="leading-relaxed text-[#FAF3E6]/75">
                  Party Venue · Family Gatherings · Corporate Events · Café Workspace
                </p>
                <p className="text-[#FAF3E6]/60">Daily 11:00 AM – 11:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* -------- BOTTOM LEGAL & COPYRIGHT BAR -------- */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#DEC69E]/14 pt-6 text-xs text-[#FAF3E6]/65 sm:flex-row">
          <div className="flex flex-col items-center gap-1.5 text-center sm:items-start sm:text-left">
            <span>
              © {new Date().getFullYear()} Macha&apos;s Coffee &amp; Kitchen. All rights reserved.
            </span>
            <span className="font-mono-readout text-[10px] uppercase tracking-[0.12em] text-[#DEC69E]/60">
              Trademark &amp; Brand Assets Owned by Macha&apos;s · Hyderabad
            </span>
            <span className="mt-0.5 inline-flex flex-wrap items-center justify-center gap-1.5 text-[11px] text-[#FAF3E6]/75 sm:justify-start">
              <span>Website built by</span>
              <a
                href={TRIVYON_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact Trivyon Innovatives on WhatsApp"
                className="inline-flex items-center gap-1 font-semibold text-[#DEC69E] underline decoration-[#DEC69E]/40 underline-offset-4 transition hover:text-[#FAF3E6] hover:decoration-[#FAF3E6]"
              >
                Trivyon Innovatives
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </span>
          </div>

          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="font-mono-readout inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DEC69E]/25 px-4 py-2 text-[10px] uppercase tracking-[0.14em] text-[#FAF3E6]/85 transition hover:border-[#DEC69E] hover:bg-[#DEC69E]/12 hover:text-[#FAF3E6]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* -------- SCROLLTIDE EDGE-TO-EDGE MEASURED CLOSING WORDMARK (Warm Beige Ground) -------- */}
      <div
        aria-hidden="true"
        className="w-full select-none overflow-hidden bg-[#EAE0D0] px-4 pb-3 pt-6 text-center leading-none sm:px-8 sm:pb-5 sm:pt-8"
      >
        <span
          ref={wordmarkRef}
          className="font-display inline-block whitespace-nowrap uppercase leading-[0.82] tracking-[-0.02em] text-[#4A2E1B]"
        >
          MACHA&apos;S
        </span>
      </div>
    </footer>
    </>
  );
};
