import React, { useMemo, useState } from 'react';
import { AlertCircle, Calendar, ArrowRight, Info, MessageSquare } from 'lucide-react';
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

export interface EnquiryDraft {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomPreference: RoomPreference;
}

interface BookingEnquiryBarProps {
  draft: EnquiryDraft;
  onChangeDraft: (next: EnquiryDraft) => void;
  onProceedToForm: (validatedDraft: EnquiryDraft) => void;
}

export const BookingEnquiryBar: React.FC<BookingEnquiryBarProps> = React.memo(
  ({ draft, onChangeDraft, onProceedToForm }) => {
    const [submittedSummary, setSubmittedSummary] = useState(false);
    const [errors, setErrors] = useState<string[]>([]);

    const today = getTodayDateString();
    const nights = calculateNights(draft.checkIn, draft.checkOut);
    const selectedRoom = draft.roomPreference === 'any' ? undefined : getRoomById(draft.roomPreference);
    const estimatedSubtotal = selectedRoom && nights > 0 ? nights * selectedRoom.startingRate : null;

    const whatsappHref = useMemo(() => {
      if (propertyConfig.demoMode || !/^\d{10,15}$/.test(propertyConfig.whatsappNumber.trim())) {
        return null;
      }
      const lines = [
        'Hello, I would like to enquire about a stay at The Himalayan Hideaway.',
        `Check-in: ${formatReadableDate(draft.checkIn)} (${draft.checkIn})`,
        `Check-out: ${formatReadableDate(draft.checkOut)} (${draft.checkOut})`,
        `Number of nights: ${nights}`,
        `Adults: ${draft.adults}`,
        `Children: ${draft.children}`,
        `Room preference: ${selectedRoom ? selectedRoom.name : 'Any available room'}`,
        ...(estimatedSubtotal !== null && selectedRoom
          ? [
              `Estimated accommodation cost: ${formatINR(estimatedSubtotal)} (${nights} × ${formatINR(selectedRoom.startingRate)})`,
            ]
          : []),
        'Please confirm availability and final pricing.',
      ];
      return `https://wa.me/${propertyConfig.whatsappNumber.trim()}?text=${encodeURIComponent(lines.join('\n'))}`;
    }, [draft.checkIn, draft.checkOut, draft.adults, draft.children, nights, selectedRoom, estimatedSubtotal]);

  const handleFieldChange = (patch: Partial<EnquiryDraft>) => {
    const updated = { ...draft, ...patch };
    onChangeDraft(updated);
    if (errors.length > 0) {
      const recheck = validateStayDatesAndOccupancy(updated);
      setErrors(recheck.errors);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateStayDatesAndOccupancy(draft);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmittedSummary(false);
      return;
    }
    setErrors([]);
    setSubmittedSummary(true);
  };

  return (
    <form
      id="enquiry-bar"
      onSubmit={handleSubmit}
      noValidate
      className="bg-surface text-on-surface border border-outline-variant rounded-md p-5 sm:p-6 shadow-sm"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-outline-variant">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-tertiary shrink-0" aria-hidden="true" />
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface">
            Reservation Enquiry
          </span>
        </div>
        <span className="font-body text-xs text-on-surface-variant">
          Personalised response within 24 hours · No instant charge
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 items-end">
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface">
            Check-in
          </span>
          <input
            type="date"
            min={today}
            value={draft.checkIn}
            onChange={(e) => handleFieldChange({ checkIn: e.target.value })}
            className="w-full min-h-[44px] px-3 py-2 bg-surface-container-low text-on-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface">
            Check-out
          </span>
          <input
            type="date"
            min={draft.checkIn || today}
            value={draft.checkOut}
            onChange={(e) => handleFieldChange({ checkOut: e.target.value })}
            className="w-full min-h-[44px] px-3 py-2 bg-surface-container-low text-on-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface">
            Adults
          </span>
          <select
            value={draft.adults}
            onChange={(e) => handleFieldChange({ adults: Number(e.target.value) })}
            className="w-full min-h-[44px] px-3 py-2 bg-surface-container-low text-on-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          >
            {[1, 2, 3, 4].map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? 'Adult' : 'Adults'}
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
            onChange={(e) => handleFieldChange({ children: Number(e.target.value) })}
            className="w-full min-h-[44px] px-3 py-2 bg-surface-container-low text-on-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          >
            {[0, 1, 2, 3].map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? 'Child' : 'Children'}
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
            onChange={(e) => handleFieldChange({ roomPreference: e.target.value as RoomPreference })}
            className="w-full min-h-[44px] px-3 py-2 bg-surface-container-low text-on-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          >
            <option value="any">Any available room</option>
            {ROOMS.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name} (Up to {room.maxGuests})
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="w-full min-h-[44px] px-4 py-2.5 bg-primary text-on-primary rounded-sm border border-primary hover:bg-secondary transition-colors duration-150 cursor-pointer font-label text-sm font-semibold whitespace-nowrap"
        >
          Check Availability
        </button>
      </div>

      {/* Validation Errors */}
      {errors.length > 0 && (
        <div
          role="alert"
          className="mt-4 p-3.5 bg-error/10 border border-error/40 rounded-sm flex items-start gap-2.5 text-sm text-error"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            {errors.map((err) => (
              <p key={err}>{err}</p>
            ))}
          </div>
        </div>
      )}

      {/* Validated Enquiry Summary */}
      {submittedSummary && errors.length === 0 && (
        <div
          role="status"
          className="mt-4 pt-4 border-t border-outline-variant flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-on-surface font-medium">
              <span>
                {selectedRoom ? selectedRoom.name : 'Any Available Room'}
              </span>
              <span aria-hidden="true" className="text-outline">·</span>
              <span className="tabular-nums">
                {formatReadableDate(draft.checkIn)} to {formatReadableDate(draft.checkOut)} ({nights}{' '}
                {nights === 1 ? 'night' : 'nights'})
              </span>
              <span aria-hidden="true" className="text-outline">·</span>
              <span className="tabular-nums">
                {draft.adults} {draft.adults === 1 ? 'Adult' : 'Adults'}
                {draft.children > 0 ? `, ${draft.children} ${draft.children === 1 ? 'Child' : 'Children'}` : ''}
              </span>
              {estimatedSubtotal !== null && (
                <>
                  <span aria-hidden="true" className="text-outline">·</span>
                  <span className="font-semibold text-primary tabular-nums">
                    Estimated accommodation: {formatINR(estimatedSubtotal)} ({nights} × {formatINR(selectedRoom!.startingRate)})
                  </span>
                </>
              )}
            </div>
            <p className="flex items-start gap-1.5 text-xs text-on-surface-variant">
              <Info className="w-3.5 h-3.5 text-tertiary mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                Actual room availability, applicable taxes, seasonal tariffs, and extra guest charges must be confirmed directly by our hosts.
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-on-primary rounded-sm hover:bg-secondary transition-colors duration-150 font-label text-xs font-semibold uppercase tracking-wider whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => onProceedToForm(draft)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-tertiary text-on-tertiary rounded-sm hover:bg-primary transition-colors duration-150 cursor-pointer font-label text-xs font-semibold uppercase tracking-wider whitespace-nowrap"
            >
              <span>Complete Enquiry Form</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </form>
  );
  }
);

BookingEnquiryBar.displayName = 'BookingEnquiryBar';
