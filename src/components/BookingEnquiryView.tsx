import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Info,
  Mail,
  MessageSquare,
  Phone,
  X,
} from 'lucide-react';
import { propertyConfig } from '../config/propertyConfig';
import {
  ROOMS,
  RoomPreference,
  calculateNights,
  formatINR,
  formatReadableDate,
  getRoomById,
  getTodayDateString,
  validateStayDatesAndOccupancy,
} from '../data/rooms';
import { EnquiryDraft } from './BookingEnquiryBar';
import { ResilientImage } from './ResilientImage';

interface BookingEnquiryViewProps {
  draft: EnquiryDraft;
  onChangeDraft: (next: EnquiryDraft) => void;
}

export const BookingEnquiryView: React.FC<BookingEnquiryViewProps> = ({
  draft,
  onChangeDraft,
}) => {
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const today = getTodayDateString();
  const nights = calculateNights(draft.checkIn, draft.checkOut);
  const selectedRoom = draft.roomPreference === 'any' ? undefined : getRoomById(draft.roomPreference);
  const totalGuests = draft.adults + draft.children;
  const estimatedSubtotal = selectedRoom && nights > 0 ? nights * selectedRoom.startingRate : null;

  const isLiveWhatsAppConfigured =
    !propertyConfig.demoMode && /^\d{10,15}$/.test(propertyConfig.whatsappNumber.trim());

  const updateDraft = (patch: Partial<EnquiryDraft>) => {
    const next = { ...draft, ...patch };
    onChangeDraft(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const stayValidation = validateStayDatesAndOccupancy(draft);
    const formErrors = [...stayValidation.errors];

    if (!guestName.trim()) {
      formErrors.push('Please enter your full name.');
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (!phone.trim()) {
      formErrors.push('Please enter a contact phone or WhatsApp number.');
    } else if (digitsOnly.length < 8 || digitsOnly.length > 15) {
      formErrors.push('Please enter a valid phone number (8 to 15 digits).');
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      formErrors.push('Please enter a valid email address or leave it blank.');
    }

    if (formErrors.length > 0) {
      setErrors(formErrors);
      return;
    }

    setErrors([]);
    const roomLabel = selectedRoom ? selectedRoom.name : 'Any available room';
    const estimatedText =
      estimatedSubtotal !== null && selectedRoom
        ? `${formatINR(estimatedSubtotal)} (${nights} ${nights === 1 ? 'night' : 'nights'} × ${formatINR(selectedRoom.startingRate)} starting rate, subject to confirmation)`
        : 'To be confirmed upon room selection';

    const message = [
      'Hello, I would like to enquire about a stay at The Himalayan Hideaway.',
      `Name: ${guestName.trim()}`,
      `Phone: ${phone.trim()}`,
      ...(email.trim() ? [`Email: ${email.trim()}`] : []),
      `Check-in: ${formatReadableDate(draft.checkIn)} (${draft.checkIn})`,
      `Check-out: ${formatReadableDate(draft.checkOut)} (${draft.checkOut})`,
      `Number of nights: ${nights}`,
      `Adults: ${draft.adults}`,
      `Children: ${draft.children}`,
      `Room preference: ${roomLabel}`,
      `Estimated accommodation cost: ${estimatedText}`,
      `Special requests: ${specialRequests.trim() || 'None'}`,
      'Please confirm availability and final pricing.',
    ].join('\n');

    setCopied(false);
    setGeneratedMessage(message);

    if (isLiveWhatsAppConfigured) {
      const targetUrl = `https://wa.me/${propertyConfig.whatsappNumber.trim()}?text=${encodeURIComponent(message)}`;
      const link = document.createElement('a');
      link.href = targetUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleCopyMessage = async () => {
    if (!generatedMessage) return;
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl =
    generatedMessage && isLiveWhatsAppConfigured
      ? `https://wa.me/${propertyConfig.whatsappNumber.trim()}?text=${encodeURIComponent(generatedMessage)}`
      : undefined;

  return (
    <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
      {/* Enquiry Form Column */}
      <div className="lg:col-span-7">
        <div className="flex flex-col gap-2 mb-6 sm:mb-8">
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary">
            Reservation Request
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-medium text-on-surface">
            Plan Your Mountain Stay
          </h1>
          <p className="font-body text-sm sm:text-base text-on-surface-variant text-pretty leading-relaxed">
            This is a direct stay enquiry—not an automated instant booking. Share your preferred dates and our hosts will reply personally with availability.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-surface-container-low border border-outline-variant rounded-md p-5 sm:p-8 flex flex-col gap-6"
        >
          {/* Stay Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface">
                Check-in Date
              </span>
              <input
                type="date"
                required
                min={today}
                value={draft.checkIn}
                onChange={(e) => updateDraft({ checkIn: e.target.value })}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface">
                Check-out Date
              </span>
              <input
                type="date"
                required
                min={draft.checkIn || today}
                value={draft.checkOut}
                onChange={(e) => updateDraft({ checkOut: e.target.value })}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>
          </div>

          {/* Guests & Room */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface">
                Adults
              </span>
              <select
                value={draft.adults}
                onChange={(e) => updateDraft({ adults: Number(e.target.value) })}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              >
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Adult' : 'Adults'}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface">
                Children
              </span>
              <select
                value={draft.children}
                onChange={(e) => updateDraft({ children: Number(e.target.value) })}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              >
                {[0, 1, 2, 3].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Child' : 'Children'}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface">
                Room Preference
              </span>
              <select
                value={draft.roomPreference}
                onChange={(e) => updateDraft({ roomPreference: e.target.value as RoomPreference })}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              >
                <option value="any">Any available room</option>
                {ROOMS.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.name} ({formatINR(room.startingRate)}+)
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Guest Contact Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-outline-variant">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface">
                Full Name <span className="text-error">*</span>
              </span>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Aarav Mehta"
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface">
                Phone Number <span className="text-error">*</span>
              </span>
              <div className="relative flex items-center">
                <Phone
                  className="w-4 h-4 text-on-surface-variant absolute left-3 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98000 00000"
                  className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none tabular-nums"
                />
              </div>
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface">
              Email Address (Optional)
            </span>
            <div className="relative flex items-center">
              <Mail
                className="w-4 h-4 text-on-surface-variant absolute left-3 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="guest@example.com"
                className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </div>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface">
              Special Requests (Optional)
            </span>
            <textarea
              rows={3}
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder="Evening bonfire, Garhwali dinner, extra bedding, or local cab pickup..."
              className="w-full px-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </label>

          {errors.length > 0 && (
            <div
              role="alert"
              className="p-4 bg-error/10 border border-error/40 rounded-sm flex items-start gap-2.5 text-sm text-error"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              <ul className="flex flex-col gap-1">
                {errors.map((err) => (
                  <li key={err}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          <button
            type="submit"
            className="w-full min-h-[48px] py-3 bg-primary text-on-primary rounded-sm border border-primary hover:bg-secondary transition-colors duration-150 cursor-pointer font-label text-sm font-semibold inline-flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>{isLiveWhatsAppConfigured ? 'Send Enquiry on WhatsApp' : 'Prepare Stay Enquiry'}</span>
          </button>
        </form>
      </div>

      {/* Live Accommodation Price Estimator Sidebar */}
      <aside className="lg:col-span-5 flex flex-col gap-6">
        <div className="bg-surface-container-high border border-outline-variant rounded-md overflow-hidden">
          <ResilientImage
            asset={selectedRoom ? selectedRoom.images[0].asset : 'hero-cottage'}
            sizes="(max-width: 1023px) 100vw, 42vw"
            alt={selectedRoom ? selectedRoom.images[0].alt : 'The Himalayan Hideaway in Mussoorie'}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            fallbackTitle={selectedRoom ? selectedRoom.name : propertyConfig.propertyName}
            className="w-full aspect-[4/3] object-cover border-b border-outline-variant"
          />

          <div className="p-6 flex flex-col gap-4">
            <div>
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-primary">
                Accommodation Price Estimator
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl font-semibold text-on-surface mt-1">
                {selectedRoom ? selectedRoom.name : 'Any Available Room'}
              </h2>
              <p className="font-title text-sm font-semibold text-primary mt-1 tabular-nums">
                {selectedRoom
                  ? `Starting from ${formatINR(selectedRoom.startingRate)} / night`
                  : 'Stays starting from ₹2,499 / night'}
              </p>
            </div>

            <div className="bg-surface border border-outline-variant rounded-sm p-4 flex flex-col gap-2.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">Selected dates</span>
                <span className="font-medium text-on-surface tabular-nums">
                  {formatReadableDate(draft.checkIn)} – {formatReadableDate(draft.checkOut)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">Number of nights</span>
                <span className="font-medium text-on-surface tabular-nums">
                  {nights > 0 ? `${nights} ${nights === 1 ? 'night' : 'nights'}` : 'Select valid dates'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">Guest count</span>
                <span className="font-medium text-on-surface tabular-nums">
                  {totalGuests} {totalGuests === 1 ? 'guest' : 'guests'} ({draft.adults}A
                  {draft.children > 0 ? `, ${draft.children}C` : ''})
                </span>
              </div>

              {selectedRoom && (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-on-surface-variant">Nightly starting rate</span>
                    <span className="font-medium text-on-surface tabular-nums">
                      {formatINR(selectedRoom.startingRate)}
                    </span>
                  </div>
                  <div className="pt-2.5 mt-1 border-t border-outline-variant flex items-center justify-between">
                    <span className="font-semibold text-on-surface">Estimated subtotal</span>
                    <span className="font-headline text-2xl font-semibold text-primary tabular-nums">
                      {estimatedSubtotal !== null ? formatINR(estimatedSubtotal) : '—'}
                    </span>
                  </div>
                </>
              )}
            </div>

            <div className="flex items-start gap-2 text-xs text-on-surface-variant leading-relaxed">
              <Info className="w-4 h-4 text-tertiary mt-0.5 shrink-0" aria-hidden="true" />
              <p>
                This estimate reflects base starting accommodation tariffs only. Applicable taxes, seasonal rates, extra guest fees, meal requests, and actual room availability require direct confirmation from our hosts.
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* WhatsApp / Demo Enquiry Modal */}
      {generatedMessage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
          className="fixed inset-0 z-50 bg-charcoal/75 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setGeneratedMessage(null);
          }}
        >
          <div className="bg-surface text-on-surface border border-outline-variant rounded-md max-w-xl w-full p-6 flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-3">
              <div>
                <span className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary">
                  {isLiveWhatsAppConfigured ? 'Ready to Send via WhatsApp' : 'Demo Enquiry Preview'}
                </span>
                <h2 id="enquiry-modal-title" className="font-headline text-2xl font-semibold text-on-surface">
                  Your Formatted Stay Enquiry
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setGeneratedMessage(null)}
                aria-label="Close enquiry preview"
                className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container-low cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="font-body text-sm text-on-surface-variant leading-relaxed">
              {isLiveWhatsAppConfigured
                ? 'Review your enquiry details below and continue to WhatsApp to send directly to our hosts. No reservation is confirmed until we reply.'
                : 'This site is running in demonstration mode with no live business WhatsApp number configured. Copy your formatted enquiry below—no reservation has been confirmed.'}
            </p>

            <pre className="bg-surface-container-low border border-outline-variant rounded-sm p-4 font-body text-xs sm:text-sm text-on-surface whitespace-pre-wrap leading-relaxed">
              {generatedMessage}
            </pre>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-outline-variant">
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-primary text-primary rounded-sm hover:bg-surface-container-low transition-colors cursor-pointer font-label text-xs font-semibold uppercase tracking-wider"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Enquiry</span>
                  </>
                )}
              </button>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-on-primary rounded-sm hover:bg-secondary transition-colors font-label text-xs font-semibold uppercase tracking-wider"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Continue to WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default BookingEnquiryView;
