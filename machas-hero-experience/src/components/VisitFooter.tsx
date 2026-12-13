import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  Camera,
  Navigation,
  Send,
  ArrowUp,
  Mail,
  CheckCircle2,
} from 'lucide-react';
import { MACHAS_WHATSAPP } from '../data/drinks';
import { scrollToTarget } from '../lib/scroll-engine';

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Macha%27s+Coffee+and+Kitchen+Saroornagar+Sagar+Ring+Road+Hyderabad';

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

  // Compute live Open/Closed badge from current time (10:00 AM – 10:30 PM)
  const isOpenNow = useMemo(() => {
    const now = new Date();
    const minutes = now.getHours() * 60 + now.getMinutes();
    return minutes >= 10 * 60 && minutes <= 22 * 60 + 30;
  }, []);

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanContact = contact.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanContact || !cleanMessage) return;

    const text = encodeURIComponent(
      `Hi Macha's Coffee & Kitchen!\nName: ${cleanName}\nContact: ${cleanContact}\nEnquiry: ${cleanMessage}`,
    );
    window.open(
      `https://wa.me/${MACHAS_WHATSAPP}?text=${text}`,
      '_blank',
      'noopener,noreferrer',
    );
    setSubmitted(true);
    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <footer
      id="visit"
      aria-labelledby="visit-heading"
      className="bg-[#1F3B28] pt-16 text-[#FAF6F0] md:pt-24"
    >
      <div className="mx-auto max-w-7xl px-5 pb-10 sm:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* -------- LEFT: LOCATION, HOURS & DIRECT LINKS -------- */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-[#FAF6F0]">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isOpenNow ? 'bg-[#8FD19E]' : 'bg-[#E5A96F]'
                  }`}
                />
                <span className="font-mono-readout uppercase tracking-[0.14em]">
                  {isOpenNow ? 'Open Now · Until 10:30 PM' : 'Opens Daily at 10:00 AM'}
                </span>
              </div>

              <h2
                id="visit-heading"
                className="mt-5 text-[clamp(2.1rem,4.6vw,3.75rem)] font-bold leading-[1.0] tracking-[-0.03em]"
              >
                Pull up a chair in our{' '}
                <em className="font-serif-accent font-medium italic text-[#D9E6C3]">courtyard.</em>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FAF6F0]/75">
                Walk in for slow evening coffees, European plates, or quick drive-through pickup
                beside Star Zudio on Sagar Ring Road.
              </p>

              {/* Contact Details */}
              <div className="mt-8 space-y-4 border-t border-white/12 pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D9E6C3]" />
                  <div>
                    <p className="font-semibold text-[#FAF6F0]">
                      Beside Star Zudio, Sagar Ring Road
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#FAF6F0]/70">
                      Flat No. 4-91/1, Altaf Nagar, Lingoji Guda, Saroornagar, Bairamalguda,
                      Hyderabad, Telangana 500079
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-6 gap-y-3 pt-1 text-xs">
                  <span className="inline-flex items-center gap-2 text-[#FAF6F0]/85">
                    <Clock className="h-4 w-4 text-[#D9E6C3]" />
                    Mon – Sun · 10:00 AM – 10:30 PM
                  </span>
                  <a
                    href="tel:+919676498396"
                    className="inline-flex items-center gap-2 text-[#FAF6F0]/85 transition hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-[#D9E6C3]" />
                    +91 96764 98396
                  </a>
                  <a
                    href="https://instagram.com/machascoffeeandkitchen"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#FAF6F0]/85 transition hover:text-white"
                  >
                    <Camera className="h-4 w-4 text-[#D9E6C3]" />
                    @machascoffeeandkitchen
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FAF6F0] px-6 py-3 text-xs font-extrabold tracking-[0.12em] text-[#1F3B28] shadow-md transition hover:bg-white active:scale-95"
              >
                <Navigation className="h-4 w-4" />
                GET DIRECTIONS
              </a>
              <a
                href="tel:+919676498396"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-bold tracking-[0.12em] text-[#FAF6F0] transition hover:border-white/50 hover:bg-white/10 active:scale-95"
              >
                <Phone className="h-4 w-4" />
                CALL CAFÉ
              </a>
            </div>
          </div>

          {/* -------- RIGHT: GENERAL ENQUIRY FORM -------- */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleEnquiry}
              className="rounded-[28px] bg-[#FAF6F0] p-6 text-[#1A1714] shadow-2xl sm:p-8"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono-readout text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1F3B28]">
                    Get In Touch
                  </p>
                  <h3 className="font-serif-accent mt-1 text-2xl font-semibold text-[#1A1714]">
                    Send an Enquiry
                  </h3>
                </div>
                <Mail className="h-5 w-5 text-[#1F3B28]" />
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="font-mono-readout block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1A1714]/60"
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
                    className="mt-1.5 w-full rounded-xl border border-[#1A1714]/15 bg-white px-4 py-3 text-sm text-[#1A1714] outline-none transition placeholder:text-[#1A1714]/35 focus:border-[#1F3B28] focus:ring-2 focus:ring-[#1F3B28]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-contact"
                    className="font-mono-readout block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1A1714]/60"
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
                    className="mt-1.5 w-full rounded-xl border border-[#1A1714]/15 bg-white px-4 py-3 text-sm text-[#1A1714] outline-none transition placeholder:text-[#1A1714]/35 focus:border-[#1F3B28] focus:ring-2 focus:ring-[#1F3B28]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="font-mono-readout block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1A1714]/60"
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
                    placeholder="Ask about events, catering, menu items, or anything else..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-[#1A1714]/15 bg-white px-4 py-3 text-sm text-[#1A1714] outline-none transition placeholder:text-[#1A1714]/35 focus:border-[#1F3B28] focus:ring-2 focus:ring-[#1F3B28]/15"
                  />
                </div>

                {submitted && (
                  <p className="flex items-center gap-2 rounded-xl bg-[#1F3B28]/10 px-3.5 py-2.5 text-xs font-semibold text-[#1F3B28]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    Enquiry ready in WhatsApp — we&apos;ll get back to you shortly!
                  </p>
                )}

                <button
                  type="submit"
                  className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1F3B28] px-6 py-3.5 text-xs font-extrabold tracking-[0.12em] text-white shadow-lg shadow-[#1F3B28]/20 transition hover:bg-[#162b1d] active:scale-[0.98]"
                >
                  <Send className="h-4 w-4" />
                  SEND ENQUIRY
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* -------- BOTTOM BAR -------- */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/12 pt-6 text-xs text-[#FAF6F0]/60 sm:flex-row">
          <div className="flex items-center gap-3">
            <img
              src="/assets/logo.png"
              alt="Macha's Coffee & Kitchen"
              className="h-8 w-8 rounded-full bg-[#FAF6F0] object-contain p-1"
            />
            <span>© {new Date().getFullYear()} Macha&apos;s Coffee &amp; Kitchen · Hyderabad</span>
          </div>

          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="font-mono-readout inline-flex cursor-pointer items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#FAF6F0]/80 transition hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* -------- SCROLLTIDE EDGE-TO-EDGE MEASURED CLOSING WORDMARK (Warm Cream Ground) -------- */}
      <div
        aria-hidden="true"
        className="w-full select-none overflow-hidden bg-[#F4EFE6] px-4 pb-3 pt-6 text-center leading-none sm:px-8 sm:pb-5 sm:pt-8"
      >
        <span
          ref={wordmarkRef}
          className="font-display inline-block whitespace-nowrap uppercase leading-[0.82] tracking-[-0.02em] text-[#1F3B28]"
        >
          MACHA&apos;S
        </span>
      </div>
    </footer>
  );
};
