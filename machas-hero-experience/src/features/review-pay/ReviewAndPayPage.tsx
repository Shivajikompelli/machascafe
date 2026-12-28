import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Heart,
  QrCode,
  Send,
  Smartphone,
  Sparkles,
  Star,
} from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

// ============================================================================
// EASY-TO-EDIT CONFIGURATION — swap your real Google Review link, UPI ID & QR
// ============================================================================
export const REVIEW_PAY_CONFIG = {
  GOOGLE_REVIEW_URL: 'https://g.page/r/YOUR_GOOGLE_REVIEW_LINK/review',
  UPI_ID: 'machas@upi',
  MERCHANT_NAME: "Macha's Coffee and Kitchen",
  UPI_QR_IMAGE: '/assets/machas-upi-qr.png',
} as const;

type FlowStep = 'review' | 'pay' | 'done';

const RATING_LABELS: Record<number, { title: string; subtitle: string }> = {
  1: { title: 'We’re sorry to hear that', subtitle: 'Tell us what went wrong so we can make it right.' },
  2: { title: 'We can do better', subtitle: 'Share a quick note privately with our café manager.' },
  3: { title: 'Thanks for the honest rating', subtitle: 'Anything we could improve for your next visit?' },
  4: { title: 'Glad you enjoyed it!', subtitle: 'A quick Google review helps our neighbourhood café grow.' },
  5: { title: 'You made our day!', subtitle: 'We’d love it if you shared a quick 5-star note on Google.' },
};

const STEP_TRANSITION = {
  initial: { opacity: 0, y: 14, scale: 0.985 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -12, scale: 0.985 },
  transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] as const },
};

export const ReviewAndPayPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const tableNumber = useMemo(() => {
    const raw = searchParams.get('table')?.trim();
    if (!raw) return null;
    // Allow clean alphanumeric table tags like "4", "A2", "C1"
    return raw.slice(0, 12);
  }, [searchParams]);

  const [step, setStep] = useState<FlowStep>('review');
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [reviewedOnGoogle, setReviewedOnGoogle] = useState(false);

  // Private feedback state for 1–3 star ratings
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  // Payment step state
  const [copied, setCopied] = useState(false);
  const [qrFailed, setQrFailed] = useState(false);

  const activeRating = hoverRating || rating;
  const isLowRating = rating >= 1 && rating <= 3;

  const upiDeepLink = useMemo(() => {
    const pa = encodeURIComponent(REVIEW_PAY_CONFIG.UPI_ID);
    const pn = encodeURIComponent(REVIEW_PAY_CONFIG.MERCHANT_NAME);
    return `upi://pay?pa=${pa}&pn=${pn}&cu=INR`;
  }, []);

  const handleGoogleReviewClick = () => {
    setReviewedOnGoogle(true);
  };

  const handlePrivateFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = feedbackText.trim();
    if (trimmed) {
      try {
        const key = 'machas_table_feedback';
        const existing = JSON.parse(window.localStorage.getItem(key) || '[]');
        existing.push({
          rating,
          table: tableNumber,
          message: trimmed,
          createdAt: new Date().toISOString(),
        });
        window.localStorage.setItem(key, JSON.stringify(existing));
      } catch {
        // Ignore storage errors in private browsing modes
      }
    }
    setFeedbackSubmitted(true);
    window.setTimeout(() => {
      setStep('pay');
    }, 450);
  };

  const handleCopyUpi = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(REVIEW_PAY_CONFIG.UPI_ID);
      } else {
        const input = document.createElement('input');
        input.value = REVIEW_PAY_CONFIG.UPI_ID;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const currentStepNumber = step === 'review' ? 1 : step === 'pay' ? 2 : 3;

  return (
    <div
      className="flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 py-6 text-[#2C1B10] sm:py-10"
      style={{
        background:
          'radial-gradient(ellipse 90% 70% at 50% 10%, #FBF4E6 0%, #F2E4CB 55%, #E4CFA9 100%)',
      }}
    >
      <div className="w-full max-w-[420px]">
        {/* Top Brand Header + Optional Table Badge */}
        <header className="mb-4 flex items-center justify-between px-1">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF6EE] p-1.5 shadow-sm ring-1 ring-[#4A2E1B]/15">
              <img
                src="/assets/logo.png"
                alt="Macha's Coffee & Kitchen"
                className="h-full w-full object-contain"
              />
            </span>
            <div>
              <p className="font-serif-accent text-base font-semibold leading-tight text-[#2C1B10]">
                Macha&apos;s Coffee &amp; Kitchen
              </p>
              <p className="font-mono-readout text-[9.5px] uppercase tracking-[0.14em] text-[#8F5A34]">
                Saroornagar · Table Express
              </p>
            </div>
          </Link>

          {tableNumber && (
            <span className="font-mono-readout rounded-full bg-[#4A2E1B] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF3E6] shadow-xs">
              Table {tableNumber}
            </span>
          )}
        </header>

        {/* Compact 3-Step Indicator */}
        <div
          aria-label="Checkout progress"
          className="mb-4 flex items-center justify-between gap-2 rounded-full bg-[#FAF6EE]/85 p-1.5 shadow-xs ring-1 ring-[#8F5A34]/18 backdrop-blur-sm"
        >
          {[
            { num: 1, label: 'Review', key: 'review' as FlowStep },
            { num: 2, label: 'Pay via UPI', key: 'pay' as FlowStep },
            { num: 3, label: 'Done', key: 'done' as FlowStep },
          ].map((item) => {
            const isActive = currentStepNumber === item.num;
            const isCompleted = currentStepNumber > item.num;
            return (
              <div
                key={item.key}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 text-[11px] font-bold transition ${
                  isActive
                    ? 'bg-[#4A2E1B] text-[#FAF3E6] shadow-xs'
                    : isCompleted
                      ? 'bg-[#DEC69E]/55 text-[#4A2E1B]'
                      : 'text-[#2C1B10]/45'
                }`}
              >
                <span className="font-mono-readout text-[10px]">
                  {isCompleted ? '✓' : `0${item.num}`}
                </span>
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>

        {/* Main Mobile-First Card */}
        <div className="overflow-hidden rounded-[28px] bg-[#FAF6EE] shadow-[0_24px_56px_-22px_rgba(44,27,16,0.32)] ring-1 ring-[#8F5A34]/22">
          <AnimatePresence mode="wait">
            {/* ==================== STEP 1: REVIEW ==================== */}
            {step === 'review' && (
              <motion.section
                key="step-review"
                {...STEP_TRANSITION}
                aria-labelledby="review-step-heading"
                className="p-6 sm:p-7"
              >
                <div className="text-center">
                  <span className="font-mono-readout inline-flex items-center gap-1.5 rounded-full bg-[#F3E5CC] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8F5A34]">
                    <Sparkles className="h-3 w-3" />
                    Quick 10-Second Check-Out
                  </span>

                  <h1
                    id="review-step-heading"
                    className="font-serif-accent mt-3.5 text-[1.75rem] font-semibold leading-tight text-[#2C1B10]"
                  >
                    Thanks for dining at Macha&apos;s!
                  </h1>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#2C1B10]/70">
                    How was your coffee, food &amp; courtyard vibe today?
                  </p>
                </div>

                {/* 1–5 Star Rating Selector */}
                <div
                  role="radiogroup"
                  aria-label="Rate your experience from 1 to 5 stars"
                  className="mt-5 flex items-center justify-center gap-2"
                >
                  {[1, 2, 3, 4, 5].map((value) => {
                    const filled = value <= activeRating;
                    return (
                      <motion.button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={rating === value}
                        aria-label={`${value} star${value > 1 ? 's' : ''}`}
                        whileTap={{ scale: 0.88 }}
                        onMouseEnter={() => setHoverRating(value)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => {
                          setRating(value);
                          setFeedbackSubmitted(false);
                        }}
                        className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-2xl bg-[#F4E9D6]/75 transition hover:bg-[#EFE0C5]"
                      >
                        <Star
                          className={`h-7 w-7 transition-colors ${
                            filled
                              ? 'fill-[#D98E2B] text-[#C67A19]'
                              : 'text-[#8F5A34]/35'
                          }`}
                        />
                      </motion.button>
                    );
                  })}
                </div>

                {/* Dynamic Star Feedback Prompt */}
                <div className="mt-3 min-h-[40px] text-center">
                  {activeRating > 0 ? (
                    <>
                      <p className="text-sm font-bold text-[#4A2E1B]">
                        {RATING_LABELS[activeRating].title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#2C1B10]/68">
                        {RATING_LABELS[activeRating].subtitle}
                      </p>
                    </>
                  ) : (
                    <p className="text-xs text-[#2C1B10]/55">
                      Tap a star above or head straight to Google Maps
                    </p>
                  )}
                </div>

                {/* Conditional Branch: 1–3 Stars Private Feedback OR 4–5 / Default Google Review */}
                {isLowRating ? (
                  <motion.form
                    key="private-feedback"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    onSubmit={handlePrivateFeedbackSubmit}
                    className="mt-4 space-y-3"
                  >
                    <label htmlFor="private-feedback-input" className="sr-only">
                      Private feedback for Macha&apos;s manager
                    </label>
                    <textarea
                      id="private-feedback-input"
                      rows={3}
                      value={feedbackText}
                      onChange={(e) => setFeedbackText(e.target.value)}
                      placeholder="Let our manager know what we can improve (dish, service, seating)..."
                      className="w-full resize-none rounded-2xl border border-[#4A2E1B]/18 bg-white px-3.5 py-3 text-xs leading-relaxed text-[#2C1B10] outline-none transition placeholder:text-[#4A2E1B]/40 focus:border-[#4A2E1B] focus:ring-2 focus:ring-[#4A2E1B]/15"
                    />

                    <button
                      type="submit"
                      className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#4A2E1B] px-5 py-3 text-xs font-extrabold tracking-[0.1em] text-[#FAF3E6] shadow-md shadow-[#4A2E1B]/20 transition hover:bg-[#362012] active:scale-[0.98]"
                    >
                      {feedbackSubmitted ? (
                        <>
                          <Check className="h-4 w-4 text-[#DEC69E]" />
                          FEEDBACK SAVED · OPENING PAY…
                        </>
                      ) : (
                        <>
                          <Send className="h-3.5 w-3.5" />
                          SHARE FEEDBACK &amp; PROCEED TO PAY
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-between pt-1 text-[11px]">
                      <a
                        href={REVIEW_PAY_CONFIG.GOOGLE_REVIEW_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleGoogleReviewClick}
                        className="inline-flex items-center gap-1 font-semibold text-[#8F5A34] underline underline-offset-4 hover:text-[#4A2E1B]"
                      >
                        Still review on Google Maps
                        <ExternalLink className="h-3 w-3" />
                      </a>

                      <button
                        type="button"
                        onClick={() => setStep('pay')}
                        className="cursor-pointer font-semibold text-[#2C1B10]/60 transition hover:text-[#4A2E1B]"
                      >
                        Skip &amp; Pay →
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <div className="mt-5 space-y-3">
                    {/* Primary CTA: Direct Google Maps Review */}
                    <a
                      href={REVIEW_PAY_CONFIG.GOOGLE_REVIEW_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleGoogleReviewClick}
                      className={`flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold tracking-[0.1em] transition active:scale-[0.98] ${
                        reviewedOnGoogle
                          ? 'border border-[#4A2E1B]/25 bg-[#F4E9D6] text-[#4A2E1B] hover:bg-[#ECDEC4]'
                          : 'bg-[#4A2E1B] text-[#FAF3E6] shadow-lg shadow-[#4A2E1B]/22 hover:bg-[#362012]'
                      }`}
                    >
                      <Star className="h-4 w-4 fill-[#E5A43B] text-[#E5A43B]" />
                      {reviewedOnGoogle ? 'OPEN GOOGLE MAPS AGAIN' : 'RATE US ON GOOGLE MAPS'}
                      <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                    </a>

                    {/* Highlighted Proceed to Pay CTA revealed once Google Review is tapped */}
                    <AnimatePresence>
                      {reviewedOnGoogle && (
                        <motion.button
                          key="proceed-to-pay"
                          type="button"
                          initial={{ opacity: 0, y: 8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6 }}
                          onClick={() => setStep('pay')}
                          className="flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8F5A34] via-[#A66A36] to-[#C88A3B] px-5 py-3 text-xs font-extrabold tracking-[0.12em] text-[#FAF6EE] shadow-lg shadow-[#8F5A34]/30 transition hover:brightness-105 active:scale-[0.98]"
                        >
                          PROCEED TO PAY
                          <ArrowRight className="h-4 w-4" />
                        </motion.button>
                      )}
                    </AnimatePresence>

                    {/* Always-available subtle Skip & Pay link */}
                    {!reviewedOnGoogle && (
                      <div className="pt-1 text-center">
                        <button
                          type="button"
                          onClick={() => setStep('pay')}
                          className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 text-xs font-semibold text-[#2C1B10]/60 transition hover:text-[#4A2E1B]"
                        >
                          In a hurry?{' '}
                          <span className="underline decoration-[#8F5A34]/50 underline-offset-4">
                            Skip &amp; Pay
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </motion.section>
            )}

            {/* ==================== STEP 2: STATIC UPI PAY ==================== */}
            {step === 'pay' && (
              <motion.section
                key="step-pay"
                {...STEP_TRANSITION}
                aria-labelledby="pay-step-heading"
                className="p-6 sm:p-7"
              >
                <div className="text-center">
                  <span className="font-mono-readout inline-flex items-center gap-1.5 rounded-full bg-[#F3E5CC] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8F5A34]">
                    <QrCode className="h-3 w-3" />
                    Instant UPI Checkout
                  </span>
                  <h1
                    id="pay-step-heading"
                    className="font-serif-accent mt-2.5 text-2xl font-semibold text-[#2C1B10]"
                  >
                    Pay {REVIEW_PAY_CONFIG.MERCHANT_NAME}
                  </h1>
                </div>

                {/* Static UPI QR Card */}
                <div className="mt-4 flex flex-col items-center rounded-3xl bg-white p-4 shadow-inner ring-1 ring-[#4A2E1B]/12">
                  {!qrFailed ? (
                    <img
                      src={REVIEW_PAY_CONFIG.UPI_QR_IMAGE}
                      alt={`UPI QR Code for ${REVIEW_PAY_CONFIG.MERCHANT_NAME}`}
                      onError={() => setQrFailed(true)}
                      className="h-52 w-52 rounded-2xl object-contain sm:h-56 sm:w-56"
                    />
                  ) : (
                    <div className="flex h-52 w-52 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#8F5A34]/35 bg-[#FAF6EE] p-4 text-center">
                      <QrCode className="h-12 w-12 text-[#8F5A34]" />
                      <p className="mt-2 text-xs font-bold text-[#4A2E1B]">UPI QR Placeholder</p>
                      <p className="mt-1 text-[10px] text-[#2C1B10]/60">
                        Add your QR image at {REVIEW_PAY_CONFIG.UPI_QR_IMAGE}
                      </p>
                    </div>
                  )}

                  {/* UPI ID + One-Tap Copy */}
                  <div className="mt-3.5 flex w-full items-center justify-between gap-2 rounded-2xl bg-[#F6ECDA] px-3.5 py-2.5 ring-1 ring-[#8F5A34]/18">
                    <div className="min-w-0 text-left">
                      <p className="font-mono-readout text-[9px] uppercase tracking-[0.14em] text-[#8F5A34]">
                        UPI ID
                      </p>
                      <p className="truncate font-mono-readout text-xs font-bold text-[#2C1B10]">
                        {REVIEW_PAY_CONFIG.UPI_ID}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyUpi}
                      className={`inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold transition active:scale-95 ${
                        copied
                          ? 'bg-[#1F7A3E] text-white'
                          : 'bg-[#4A2E1B] text-[#FAF3E6] hover:bg-[#362012]'
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy UPI ID
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Prominent Mobile UPI Deep-Link Button */}
                <div className="mt-4 space-y-2.5">
                  <a
                    href={upiDeepLink}
                    className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#4A2E1B] px-5 py-3 text-xs font-extrabold tracking-[0.11em] text-[#FAF3E6] shadow-lg shadow-[#4A2E1B]/22 transition hover:bg-[#362012] active:scale-[0.98]"
                  >
                    <Smartphone className="h-4 w-4 text-[#DEC69E]" />
                    PAY WITH UPI APP
                  </a>

                  <p className="px-2 text-center text-[11px] leading-relaxed text-[#2C1B10]/68">
                    Enter your bill amount in the app and show the confirmation screen to your
                    server.
                  </p>

                  {/* Done / Payment Complete CTA */}
                  <button
                    type="button"
                    onClick={() => setStep('done')}
                    className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#4A2E1B]/25 bg-[#F2E4CB] px-5 py-3 text-xs font-extrabold tracking-[0.1em] text-[#4A2E1B] transition hover:bg-[#E7D3B0] active:scale-[0.98]"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    DONE · PAYMENT COMPLETE
                  </button>
                </div>

                {/* Back to Review Link */}
                <div className="mt-4 text-center">
                  <button
                    type="button"
                    onClick={() => setStep('review')}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#8F5A34] transition hover:text-[#4A2E1B]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to Review
                  </button>
                </div>
              </motion.section>
            )}

            {/* ==================== STEP 3: THANK YOU ==================== */}
            {step === 'done' && (
              <motion.section
                key="step-done"
                {...STEP_TRANSITION}
                aria-labelledby="done-step-heading"
                className="p-6 text-center sm:p-8"
              >
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#4A2E1B] text-[#DEC69E] shadow-lg shadow-[#4A2E1B]/25"
                >
                  <CheckCircle2 className="h-8 w-8" />
                </motion.div>

                <h1
                  id="done-step-heading"
                  className="font-serif-accent mt-4 text-[1.75rem] font-semibold leading-tight text-[#2C1B10]"
                >
                  Thank you, Macha!
                </h1>

                <p className="mt-2 text-xs leading-relaxed text-[#2C1B10]/75">
                  Please show your UPI payment confirmation screen to your server
                  {tableNumber ? ` at Table ${tableNumber}` : ''}. We hope to see you back in our
                  courtyard soon!
                </p>

                <div className="mt-5 rounded-2xl bg-[#F3E5CC]/80 p-3.5 text-[11px] font-medium text-[#4A2E1B] ring-1 ring-[#8F5A34]/18">
                  <span className="inline-flex items-center gap-1.5">
                    <Heart className="h-3.5 w-3.5 fill-[#C88A3B] text-[#C88A3B]" />
                    Open daily · {SITE_CONFIG.hoursFull} · Beside Star Zudio
                  </span>
                </div>

                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#4A2E1B] px-5 py-2.5 text-xs font-extrabold tracking-[0.1em] text-[#FAF3E6] shadow-md transition hover:bg-[#362012]"
                  >
                    FOLLOW {SITE_CONFIG.instagramHandle.toUpperCase()}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <Link
                    to="/"
                    className="flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#4A2E1B]/22 bg-white px-5 py-2.5 text-xs font-bold tracking-[0.1em] text-[#4A2E1B] transition hover:bg-[#F4E9D6]"
                  >
                    EXPLORE OUR MENU &amp; WEBSITE
                  </Link>

                  <button
                    type="button"
                    onClick={() => setStep('pay')}
                    className="mt-1 cursor-pointer text-[11px] font-semibold text-[#8F5A34] underline underline-offset-4 hover:text-[#4A2E1B]"
                  >
                    Need to view UPI QR again?
                  </button>
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </div>

        {/* Subtle Footer */}
        <p className="font-mono-readout mt-4 text-center text-[9.5px] uppercase tracking-[0.14em] text-[#4A2E1B]/55">
          {REVIEW_PAY_CONFIG.MERCHANT_NAME} · Sagar Ring Road, Hyderabad
        </p>
      </div>
    </div>
  );
};
