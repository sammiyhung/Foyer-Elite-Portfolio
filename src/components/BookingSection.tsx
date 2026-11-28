import React, { useEffect, useState } from 'react';
import { CalendarCheck, CheckCircle2, Clock, Download, MapPin } from 'lucide-react';
import type { PortfolioConfig } from '../types/portfolio';

interface BookingSectionProps {
  config: PortfolioConfig;
  preselectedMandate?: string;
  preselectedNote?: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  config,
  preselectedMandate,
  preselectedNote,
}) => {
  const { booking, services, identity } = config;

  const [selectedDateId, setSelectedDateId] = useState<string>(
    booking.availableDates[0]?.id ?? ''
  );
  const selectedDate =
    booking.availableDates.find((d) => d.id === selectedDateId) ??
    booking.availableDates[0];

  const [selectedSlot, setSelectedSlot] = useState<string>(
    selectedDate?.slots[0] ?? ''
  );
  const [mandateFocus, setMandateFocus] = useState<string>(
    preselectedMandate || services[0]?.title || ''
  );

  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [contextNote, setContextNote] = useState(preselectedNote || '');
  const [errors, setErrors] = useState<{
    fullName?: string;
    workEmail?: string;
    organization?: string;
  }>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    fullName: string;
    workEmail: string;
    organization: string;
    mandateFocus: string;
    dateLabel: string;
    isoDate: string;
    slot: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedMandate) {
      setMandateFocus(preselectedMandate);
    }
  }, [preselectedMandate]);

  useEffect(() => {
    if (preselectedNote) {
      setContextNote(preselectedNote);
    }
  }, [preselectedNote]);

  useEffect(() => {
    if (selectedDate && !selectedDate.slots.includes(selectedSlot)) {
      setSelectedSlot(selectedDate.slots[0] ?? '');
    }
  }, [selectedDate, selectedSlot]);

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(workEmail.trim())) {
      nextErrors.workEmail = 'Please enter a valid work email address.';
    }
    if (!organization.trim()) {
      nextErrors.organization = 'Please enter your company or fund name.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmittedRecord({
      fullName: fullName.trim(),
      workEmail: workEmail.trim(),
      organization: organization.trim(),
      mandateFocus,
      dateLabel: selectedDate ? `${selectedDate.dayShort}, ${selectedDate.dateLabel}` : '',
      isoDate: selectedDate?.isoDate ?? '2027-01-12',
      slot: selectedSlot,
    });
  };

  const handleDownloadIcs = () => {
    if (!submittedRecord) return;
    const cleanDate = submittedRecord.isoDate.replace(/-/g, '');
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Pocket Foyer//Executive Briefing//EN',
      'BEGIN:VEVENT',
      `UID:briefing-${cleanDate}@vance-advisory`,
      `DTSTAMP:${cleanDate}T090000Z`,
      `DTSTART;VALUE=DATE:${cleanDate}`,
      `SUMMARY:Executive Briefing — ${identity.fullName} & ${submittedRecord.organization}`,
      `DESCRIPTION:Mandate Focus: ${submittedRecord.mandateFocus}\\nRequested Slot: ${submittedRecord.slot}\\nContact: ${identity.directEmail}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `executive-briefing-${cleanDate}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="briefing"
      className="relative z-10 border-t py-14 sm:py-20 lg:py-24"
      style={{
        borderColor: 'var(--pf-border)',
        backgroundColor: 'var(--pf-recessed)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Context & Schedule Summary */}
          <div className="lg:col-span-5">
            <h2 className="font-serif-display text-balance text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-[var(--pf-ink)]">
              {booking.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--pf-ink-muted)]">
              {booking.subheading}
            </p>

            <div
              className="mt-8 space-y-4 rounded-2xl border p-5 sm:p-6"
              style={{
                backgroundColor: 'var(--pf-surface)',
                borderColor: 'var(--pf-border)',
              }}
            >
              <div className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: 'var(--pf-accent)' }}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <div>
                  <div className="text-xs font-semibold text-[var(--pf-ink)]">
                    Session Duration
                  </div>
                  <div className="text-sm text-[var(--pf-ink-muted)]">
                    {booking.briefingDuration} · Direct Principal Briefing
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: 'var(--pf-accent-secondary)' }}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <div>
                  <div className="text-xs font-semibold text-[var(--pf-ink)]">Format</div>
                  <div className="text-sm text-[var(--pf-ink-muted)]">
                    {booking.locationFormat}
                  </div>
                </div>
              </div>

              <div
                className="border-t pt-4 text-xs text-[var(--pf-ink-muted)]"
                style={{ borderColor: 'var(--pf-border)' }}
              >
                Direct inquiry desk:{' '}
                <a
                  href={`mailto:${identity.directEmail}`}
                  className="font-medium text-[var(--pf-ink)] underline decoration-[var(--pf-border)] underline-offset-4 hover:text-[var(--pf-accent)]"
                >
                  {identity.directEmail}
                </a>
              </div>
            </div>
          </div>

          {/* Right Interactive Date & Inquiry Form */}
          <div className="min-w-0 lg:col-span-7">
            <div
              className="rounded-2xl border p-5 sm:p-8 shadow-sm"
              style={{
                backgroundColor: 'var(--pf-surface)',
                borderColor: 'var(--pf-border)',
              }}
            >
              {submittedRecord ? (
                <div className="py-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      className="h-6 w-6 shrink-0"
                      style={{ color: 'var(--pf-accent-secondary)' }}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <h3 className="font-serif-display text-xl sm:text-2xl font-medium text-[var(--pf-ink)]">
                      {booking.confirmationTitle}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--pf-ink-muted)]">
                    {booking.confirmationNote}
                  </p>

                  <div
                    className="mt-6 grid grid-cols-1 gap-4 rounded-xl p-5 sm:grid-cols-2"
                    style={{ backgroundColor: 'var(--pf-recessed)' }}
                  >
                    <div>
                      <div className="text-xs text-[var(--pf-ink-muted)]">Reserved Window</div>
                      <div className="font-mono-tabular mt-1 text-sm font-semibold text-[var(--pf-ink)]">
                        {submittedRecord.dateLabel} · {submittedRecord.slot}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[var(--pf-ink-muted)]">Mandate Focus</div>
                      <div className="mt-1 text-sm font-semibold text-[var(--pf-ink)]">
                        {submittedRecord.mandateFocus}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[var(--pf-ink-muted)]">Participant</div>
                      <div className="mt-1 text-sm text-[var(--pf-ink)]">
                        {submittedRecord.fullName} ({submittedRecord.organization})
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[var(--pf-ink-muted)]">Confirmation Email</div>
                      <div className="mt-1 text-sm text-[var(--pf-ink)] truncate">
                        {submittedRecord.workEmail}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleDownloadIcs}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap"
                      style={{ backgroundColor: 'var(--pf-accent)' }}
                    >
                      <Download className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                      <span>Download Calendar (.ics)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center rounded-xl border px-4 py-2.5 text-sm font-medium text-[var(--pf-ink)] whitespace-nowrap hover:bg-[var(--pf-recessed)]"
                      style={{ borderColor: 'var(--pf-border)' }}
                    >
                      Modify Window
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={validateAndSubmit} noValidate className="space-y-6">
                  {/* Responsive Date Grid / Wrap */}
                  <div>
                    <label className="block text-xs font-semibold text-[var(--pf-ink)]">
                      1. Select Available Date
                    </label>
                    <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-5">
                      {booking.availableDates.map((d) => {
                        const isSelected = d.id === selectedDate?.id;
                        return (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => setSelectedDateId(d.id)}
                            className={`flex min-h-[58px] cursor-pointer flex-col items-center justify-center rounded-xl border px-2 py-2 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pf-accent)] ${
                              isSelected
                                ? 'text-white'
                                : 'text-[var(--pf-ink)] hover:bg-[var(--pf-recessed)]'
                            }`}
                            style={{
                              backgroundColor: isSelected ? 'var(--pf-accent)' : 'transparent',
                              borderColor: isSelected ? 'var(--pf-accent)' : 'var(--pf-border)',
                            }}
                          >
                            <span
                              className={`text-[11px] font-medium ${
                                isSelected ? 'text-white/80' : 'text-[var(--pf-ink-muted)]'
                              }`}
                            >
                              {d.dayShort}
                            </span>
                            <span className="font-mono-tabular mt-0.5 text-xs font-semibold">
                              {d.dateLabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time Slots for Selected Date */}
                  {selectedDate && (
                    <div>
                      <label className="block text-xs font-semibold text-[var(--pf-ink)]">
                        2. Select Time Slot
                      </label>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {selectedDate.slots.map((slot) => {
                          const active = slot === selectedSlot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setSelectedSlot(slot)}
                              className={`font-mono-tabular min-h-[44px] cursor-pointer rounded-xl border px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pf-accent)] ${
                                active
                                  ? 'text-white'
                                  : 'text-[var(--pf-ink)] hover:bg-[var(--pf-recessed)]'
                              }`}
                              style={{
                                backgroundColor: active ? 'var(--pf-ink)' : 'transparent',
                                borderColor: active ? 'var(--pf-ink)' : 'var(--pf-border)',
                              }}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Mandate Focus Selector */}
                  <div>
                    <label
                      htmlFor="mandate-select"
                      className="block text-xs font-semibold text-[var(--pf-ink)]"
                    >
                      3. Mandate Focus
                    </label>
                    <select
                      id="mandate-select"
                      value={mandateFocus}
                      onChange={(e) => setMandateFocus(e.target.value)}
                      className="mt-2 min-h-[44px] w-full rounded-xl border bg-transparent px-3.5 py-2.5 text-sm text-[var(--pf-ink)] focus:outline-2 focus:outline-[var(--pf-accent)]"
                      style={{ borderColor: 'var(--pf-border)' }}
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.index}. {s.title}
                        </option>
                      ))}
                      {preselectedMandate &&
                        !services.some((s) => s.title === preselectedMandate) && (
                          <option value={preselectedMandate}>{preselectedMandate}</option>
                        )}
                    </select>
                  </div>

                  {/* Contact Inputs */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold text-[var(--pf-ink)]"
                      >
                        Full Name
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        placeholder="Henrik Lindqvist"
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border bg-transparent px-3.5 py-2 text-sm text-[var(--pf-ink)] placeholder:text-[var(--pf-ink-muted)]/60 focus:outline-2 focus:outline-[var(--pf-accent)]"
                        style={{
                          borderColor: errors.fullName ? '#B91C1C' : 'var(--pf-border)',
                        }}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-semibold text-[var(--pf-ink)]"
                      >
                        Work Email
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={workEmail}
                        onChange={(e) => {
                          setWorkEmail(e.target.value);
                          if (errors.workEmail) setErrors({ ...errors, workEmail: undefined });
                        }}
                        placeholder="henrik@company.com"
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border bg-transparent px-3.5 py-2 text-sm text-[var(--pf-ink)] placeholder:text-[var(--pf-ink-muted)]/60 focus:outline-2 focus:outline-[var(--pf-accent)]"
                        style={{
                          borderColor: errors.workEmail ? '#B91C1C' : 'var(--pf-border)',
                        }}
                      />
                      {errors.workEmail && (
                        <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                          {errors.workEmail}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-org"
                      className="block text-xs font-semibold text-[var(--pf-ink)]"
                    >
                      Organization & Role
                    </label>
                    <input
                      id="booking-org"
                      type="text"
                      value={organization}
                      onChange={(e) => {
                        setOrganization(e.target.value);
                        if (errors.organization)
                          setErrors({ ...errors, organization: undefined });
                      }}
                      placeholder="Krono Robotics AB · CEO"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border bg-transparent px-3.5 py-2 text-sm text-[var(--pf-ink)] placeholder:text-[var(--pf-ink-muted)]/60 focus:outline-2 focus:outline-[var(--pf-accent)]"
                      style={{
                        borderColor: errors.organization ? '#B91C1C' : 'var(--pf-border)',
                      }}
                    />
                    {errors.organization && (
                      <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                        {errors.organization}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-context"
                      className="block text-xs font-semibold text-[var(--pf-ink)]"
                    >
                      Brief Commercial Context (Optional)
                    </label>
                    <textarea
                      id="booking-context"
                      rows={3}
                      value={contextNote}
                      onChange={(e) => setContextNote(e.target.value)}
                      placeholder="Current ARR stage, target geography, or key commercial bottleneck..."
                      className="mt-1.5 w-full rounded-xl border bg-transparent px-3.5 py-2.5 text-sm text-[var(--pf-ink)] placeholder:text-[var(--pf-ink-muted)]/60 focus:outline-2 focus:outline-[var(--pf-accent)]"
                      style={{ borderColor: 'var(--pf-border)' }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pf-accent)]"
                    style={{
                      background:
                        'linear-gradient(135deg, var(--pf-accent) 0%, var(--pf-accent-secondary) 100%)',
                    }}
                  >
                    <CalendarCheck className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                    <span>{booking.submitLabel}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
