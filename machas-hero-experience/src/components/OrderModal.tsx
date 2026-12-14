import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, MapPin, Clock, Phone, Navigation, MessageCircle, Mail } from 'lucide-react';
import { DrinkItem, MACHAS_WHATSAPP } from '../data/drinks';
import { pauseScroll, resumeScroll, scrollToTarget } from '../lib/scroll-engine';

interface VisitModalProps {
  drink: DrinkItem | null;
  onClose: () => void;
}

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Macha%27s+Coffee+and+Kitchen+Saroornagar+Sagar+Ring+Road+Hyderabad';

export const OrderModal: React.FC<VisitModalProps> = ({ drink, onClose }) => {
  useEffect(() => {
    if (!drink) return;
    pauseScroll();
    return () => resumeScroll();
  }, [drink]);

  if (!drink) return null;

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi Macha's Coffee & Kitchen! I'd like to visit and try the ${drink.name}.`,
    );
    window.open(`https://wa.me/${MACHAS_WHATSAPP}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-3 backdrop-blur-sm sm:items-center sm:p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="visit-modal-title"
          className="relative w-full max-w-md overflow-hidden rounded-3xl bg-[#FAF6EE] shadow-2xl"
          initial={{ y: 40, opacity: 0, scale: 0.96 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 24, opacity: 0, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Colored header strip matching active drink */}
          <div
            className="relative flex items-center gap-4 px-6 py-5 text-white"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${drink.bgCenter}, ${drink.bgEdge})`,
            }}
          >
            <img
              src={drink.image}
              alt={drink.name}
              className="h-20 w-20 shrink-0 object-contain drop-shadow-lg"
            />
            <div className="min-w-0 pr-8">
              <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider backdrop-blur-sm">
                Open-Air Café · Hyderabad
              </span>
              <h2 id="visit-modal-title" className="mt-1 text-lg font-bold leading-tight">
                Macha&apos;s Coffee &amp; Kitchen
              </h2>
              <p className="mt-0.5 text-sm font-medium text-white/90">
                Open Daily · 10:00 AM – 10:30 PM
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close visit details"
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/20 text-white transition hover:bg-black/35"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-4 p-6">
            {/* Address */}
            <div className="flex items-start gap-3 rounded-2xl bg-[#EAE0D0]/65 p-4">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4A2E1B]" />
              <div className="text-xs leading-relaxed text-[#2C1B10]/80">
                <p className="font-bold text-[#2C1B10]">Beside Star Zudio, Sagar Ring Road</p>
                <p className="mt-0.5 text-[#2C1B10]/70">
                  Flat No. 4-91/1, Altaf Nagar, Lingoji Guda, Saroornagar, Bairamalguda, Hyderabad
                  500079
                </p>
              </div>
            </div>

            {/* Hours & Phone */}
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="flex items-center gap-2 rounded-xl border border-[#4A2E1B]/14 bg-white/70 px-3.5 py-3 text-[#2C1B10]/80">
                <Clock className="h-4 w-4 shrink-0 text-[#4A2E1B]" />
                <div>
                  <p className="font-bold text-[#2C1B10]">10 AM – 10:30 PM</p>
                  <p className="text-[11px] text-[#2C1B10]/55">Mon – Sun</p>
                </div>
              </div>
              <a
                href="tel:+919676498396"
                className="flex items-center gap-2 rounded-xl border border-[#4A2E1B]/14 bg-white/70 px-3.5 py-3 text-[#2C1B10]/80 transition hover:border-[#4A2E1B]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#4A2E1B]" />
                <div>
                  <p className="font-bold text-[#2C1B10]">+91 96764 98396</p>
                  <p className="text-[11px] text-[#2C1B10]/55">Tap to call</p>
                </div>
              </a>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#4A2E1B] px-5 py-3.5 text-xs font-bold tracking-wider text-[#FAF6EE] shadow-lg shadow-[#4A2E1B]/20 transition hover:bg-[#362012] active:scale-[0.98]"
              >
                <Navigation className="h-4 w-4" />
                GET DIRECTIONS
              </a>
              <button
                type="button"
                onClick={handleWhatsApp}
                className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#4A2E1B]/20 bg-white px-5 py-3.5 text-xs font-bold tracking-wider text-[#4A2E1B] transition hover:border-[#4A2E1B] hover:bg-[#EAE0D0]/50 active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" />
                WHATSAPP US
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                window.setTimeout(() => scrollToTarget('#visit'), 60);
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#EAE0D0] px-5 py-3 text-xs font-bold tracking-wider text-[#4A2E1B] transition hover:bg-[#DFD2BE]"
            >
              <Mail className="h-3.5 w-3.5" />
              SEND AN ENQUIRY
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
