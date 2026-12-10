import React, { useState } from 'react';
import {
  Search, CheckCircle, Clock, ExternalLink, Download,
  PenTool, ShieldCheck, Sparkles, Mail, RefreshCw
} from 'lucide-react';
import { Appointment, AppointmentStatus } from '../types';
import {
  getStoredAppointments,
  advanceAppointmentStatus,
  approveSketch,
  sendSimulatedEmailReminder
} from '../utils/storage';
import { generateGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';

interface StatusTrackerProps {
  initialBookingCode?: string;
  onOpenBooking: () => void;
  onOpenReviewModal: (appointment: Appointment) => void;
  onOpenEmailPreview: (appointment: Appointment) => void;
}

export const StatusTracker: React.FC<StatusTrackerProps> = ({
  initialBookingCode = 'INK-8492',
  onOpenBooking,
  onOpenReviewModal,
  onOpenEmailPreview
}) => {
  const [searchInput, setSearchInput] = useState<string>(initialBookingCode);
  const [activeCode, setActiveCode] = useState<string>(initialBookingCode);
  const [appointments, setAppointments] = useState<Appointment[]>(getStoredAppointments());
  const [clientFeedback, setClientFeedback] = useState<string>('');
  const [feedbackSuccess, setFeedbackSuccess] = useState<string | null>(null);
  const [inspectImageModal, setInspectImageModal] = useState<string | null>(null);

  const refreshData = () => {
    setAppointments(getStoredAppointments());
  };

  const currentAppointment = appointments.find(
    a => a.bookingCode.trim().toUpperCase() === activeCode.trim().toUpperCase() || a.id === activeCode.trim()
  ) || appointments[0];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setActiveCode(searchInput.trim());
      refreshData();
    }
  };

  const handleSimulateStatus = (status: AppointmentStatus, note?: string) => {
    if (!currentAppointment) return;
    advanceAppointmentStatus(currentAppointment.id, status, note);
    refreshData();
  };

  const handleApproveCurrentSketch = (sketchId: string) => {
    if (!currentAppointment) return;
    approveSketch(currentAppointment.id, sketchId, clientFeedback);
    setFeedbackSuccess('Digital stencil drawing approved. Your artist has been notified to prepare thermal stencils.');
    setClientFeedback('');
    refreshData();
    setTimeout(() => setFeedbackSuccess(null), 5000);
  };

  const handleTriggerSimulatedReminder = (type: 'prep_guide_48h' | 'sketch_ready' | 'reminder_24h') => {
    if (!currentAppointment) return;
    sendSimulatedEmailReminder(currentAppointment.id, type);
    refreshData();
    onOpenEmailPreview(currentAppointment);
  };

  if (!currentAppointment) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center">
        <h3 className="text-xl font-display font-bold text-white mb-2">No Appointment Found</h3>
        <p className="text-sm text-slate-400 mb-6">We could not locate an appointment with code "{activeCode}".</p>
        <button
          onClick={onOpenBooking}
          className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-950 bg-sky-400 rounded-md hover:bg-sky-300"
        >
          Book a Tattoo Session
        </button>
      </div>
    );
  }

  const latestSketch = currentAppointment.tattooDetails.artistSketches[0];
  const primaryInspo = currentAppointment.tattooDetails.referenceImages[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

      {/* Search and Quick Selector Bar */}
      <div className="relative bg-[#0d1118] border border-slate-800 rounded-xl p-6">
        <span className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-sky-400/60" />
        <span className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-sky-400/60" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-sky-400">
              <Clock className="w-3.5 h-3.5" />
              <span>Real-Time Appointment & Drawing Tracker</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-white mt-1">
              Booking Reference: <span className="text-sky-400 font-mono">{currentAppointment.bookingCode}</span>
            </h2>
          </div>

          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
                placeholder="Enter INK-XXXX..."
                className="w-full pl-9 pr-3 py-2 rounded-md bg-[#07090d] border border-slate-700 text-xs text-white uppercase font-mono focus:outline-none focus:border-sky-400"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-md transition-colors whitespace-nowrap"
            >
              Lookup
            </button>
          </form>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span className="font-mono text-[11px] uppercase text-slate-400">Bookings:</span>
          {appointments.map(a => (
            <button
              key={a.id}
              onClick={() => {
                setActiveCode(a.bookingCode);
                setSearchInput(a.bookingCode);
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${
                a.bookingCode === currentAppointment.bookingCode
                  ? 'bg-sky-400/15 text-sky-300 border border-sky-400/40 font-bold'
                  : 'bg-[#07090d] hover:bg-slate-900 text-slate-300 border border-slate-800'
              }`}
            >
              {a.bookingCode} · {a.artistName.split(' ')[0]} ({a.status.replace(/_/g, ' ')})
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* Left Column */}
        <div className="lg:col-span-8 space-y-8">

          {/* DIGITAL STENCIL & DRAWING INSPECTION PANE */}
          <div className="bg-[#0d1118] border border-slate-800 rounded-xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.18em] text-sky-400 flex items-center gap-1.5">
                  <PenTool className="w-3.5 h-3.5" />
                  <span>Digital Stencil Inspection</span>
                </span>
                <h3 className="text-lg font-display font-bold text-white mt-0.5">
                  {latestSketch?.title || 'Linework Composition'}
                </h3>
              </div>

              <div className="text-left sm:text-right">
                <span className={`text-xs font-mono px-2.5 py-1 rounded-md border ${
                  latestSketch?.isApproved || currentAppointment.status === 'design_approved' || currentAppointment.status === 'session_confirmed'
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 font-bold'
                    : 'bg-sky-400/10 text-sky-300 border-sky-400/30'
                }`}>
                  {latestSketch?.isApproved || currentAppointment.status === 'design_approved' || currentAppointment.status === 'session_confirmed'
                    ? 'APPROVED BY CLIENT'
                    : 'AWAITING APPROVAL'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3 rounded-lg bg-[#07090d] border border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2 font-mono">
                  <span>Reference Inspo</span>
                  <span className="truncate max-w-[140px]">{primaryInspo?.name}</span>
                </div>
                <div
                  onClick={() => primaryInspo && setInspectImageModal(primaryInspo.url)}
                  className="relative rounded-md overflow-hidden border border-slate-800 bg-slate-950 aspect-[4/3] cursor-pointer group"
                >
                  {primaryInspo ? (
                    <img
                      src={primaryInspo.url}
                      alt="Client tattoo reference inspiration"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-slate-500">
                      No reference attached
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <span className="text-xs bg-black/80 px-2.5 py-1 rounded text-white font-mono">Inspect Fullscreen</span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 mt-2 italic">
                  "{primaryInspo?.notes || 'Customer inspiration reference'}"
                </p>
              </div>

              <div className="p-3 rounded-lg bg-[#07090d] border border-sky-400/30">
                <div className="flex items-center justify-between text-xs text-sky-400 mb-2 font-mono">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>Artist Stencil Proof</span>
                  </span>
                  <span>v{latestSketch?.version || 1}.0</span>
                </div>
                <div
                  onClick={() => latestSketch && setInspectImageModal(latestSketch.url)}
                  className="relative rounded-md overflow-hidden border border-slate-700 bg-slate-950 aspect-[4/3] cursor-pointer group"
                >
                  {latestSketch ? (
                    <img
                      src={latestSketch.url}
                      alt="Artist custom tattoo drawing stencil proof"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-slate-500">
                      Draft in queue
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <span className="text-xs bg-black/80 px-2.5 py-1 rounded text-white font-mono">Inspect Stencil</span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-300 mt-2">
                  {latestSketch?.notes || `${currentAppointment.artistName} is finalizing fine-line stencils.`}
                </p>
              </div>
            </div>

            {feedbackSuccess && (
              <div className="p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-400 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>{feedbackSuccess}</span>
              </div>
            )}

            {!(latestSketch?.isApproved || currentAppointment.status === 'design_approved' || currentAppointment.status === 'session_confirmed' || currentAppointment.status === 'completed') ? (
              <div className="p-4 rounded-lg bg-[#07090d] border border-slate-800 space-y-3">
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-300">
                  Stencil Feedback & Approval
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={clientFeedback}
                    onChange={e => setClientFeedback(e.target.value)}
                    placeholder="e.g. 'Curve the lower arc slightly' or 'Approved as drawn'"
                    className="flex-1 px-3.5 py-2 rounded-md bg-[#0d1118] border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-400"
                  />
                  <button
                    type="button"
                    onClick={() => latestSketch && handleApproveCurrentSketch(latestSketch.id)}
                    className="px-5 py-2 text-xs font-semibold uppercase tracking-wider text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-md transition-colors whitespace-nowrap flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Approve Stencil</span>
                  </button>
                </div>
                <p className="text-[11px] text-slate-400">
                  Approving locks your stencil design so the artist can prepare thermal transfers for session day.
                </p>
              </div>
            ) : (
              <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-slate-300 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-emerald-400 font-medium">
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                  <span>Digital drawing approved and locked for session day.</span>
                </div>
                <button
                  onClick={() => handleSimulateStatus('sketch_ready_for_review', 'Reopened sketch for revisions')}
                  className="text-xs text-slate-400 hover:text-white underline font-mono shrink-0"
                >
                  Request Changes
                </button>
              </div>
            )}
          </div>

          {/* TATTOO SPECS & UPFRONT DEPOSIT RECEIPT CARD */}
          <div className="bg-[#0d1118] border border-slate-800 rounded-xl p-6 space-y-6">
            <h3 className="text-lg font-display font-bold text-white flex items-center justify-between gap-2">
              <span>Specifications & Upfront Fee Receipt</span>
              <span className="text-xs font-mono text-slate-400 font-normal">
                {currentAppointment.payment.receiptNumber}
              </span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="p-3 rounded-lg bg-[#07090d] border border-slate-800">
                <span className="text-slate-500 uppercase font-mono text-[10px] block">Placement</span>
                <span className="font-semibold text-white mt-0.5 block">{currentAppointment.tattooDetails.placement}</span>
              </div>
              <div className="p-3 rounded-lg bg-[#07090d] border border-slate-800">
                <span className="text-slate-500 uppercase font-mono text-[10px] block">Size</span>
                <span className="font-semibold text-white mt-0.5 block">{currentAppointment.tattooDetails.size}</span>
              </div>
              <div className="p-3 rounded-lg bg-[#07090d] border border-slate-800">
                <span className="text-slate-500 uppercase font-mono text-[10px] block">Style</span>
                <span className="font-semibold text-white mt-0.5 block">{currentAppointment.tattooDetails.style}</span>
              </div>
              <div className="p-3 rounded-lg bg-[#07090d] border border-slate-800">
                <span className="text-slate-500 uppercase font-mono text-[10px] block">Palette</span>
                <span className="font-semibold text-white mt-0.5 block">{currentAppointment.tattooDetails.colorPreference}</span>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-[#07090d] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
              <div>
                <span className="text-slate-400 block font-mono">
                  Paid via {currentAppointment.payment.paymentMethod.replace('_', ' ').toUpperCase()}
                </span>
                <span className="text-white font-mono text-sm font-bold tabular-nums">
                  ${currentAppointment.payment.totalPaid}.00 ($50 Drawing + ${currentAppointment.payment.depositAmount} Deposit)
                </span>
                <span className="text-slate-500 block text-[11px] mt-0.5 font-mono">
                  {currentAppointment.payment.transactionId} · {new Date(currentAppointment.payment.paidAt).toLocaleDateString()}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={generateGoogleCalendarUrl(currentAppointment)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
                  <span>Google Cal</span>
                </a>
                <button
                  type="button"
                  onClick={() => downloadIcsFile(currentAppointment)}
                  className="px-3 py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5 text-sky-400" />
                  <span>.ICS File</span>
                </button>
              </div>
            </div>
          </div>

          {/* LIVE PROGRESSION SIMULATOR */}
          <div className="p-5 rounded-xl bg-[#07090d] border border-sky-400/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Status Progression Controls</span>
              </span>
              <span className="text-[11px] text-slate-400 font-mono">Simulate real-time stage updates</span>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleSimulateStatus('sketch_in_progress', `${currentAppointment.artistName} began drafting stencils`)}
                className={`px-3 py-1.5 rounded-md text-xs font-mono border transition-colors ${
                  currentAppointment.status === 'sketch_in_progress'
                    ? 'bg-sky-400 text-slate-950 border-sky-400 font-bold'
                    : 'bg-[#0d1118] text-slate-300 border-slate-800 hover:bg-slate-900'
                }`}
              >
                1. Sketch In Progress
              </button>

              <button
                type="button"
                onClick={() => handleSimulateStatus('sketch_ready_for_review', 'Artist uploaded draft stencil proof')}
                className={`px-3 py-1.5 rounded-md text-xs font-mono border transition-colors ${
                  currentAppointment.status === 'sketch_ready_for_review'
                    ? 'bg-sky-400 text-slate-950 border-sky-400 font-bold'
                    : 'bg-[#0d1118] text-slate-300 border-slate-800 hover:bg-slate-900'
                }`}
              >
                2. Sketch Ready
              </button>

              <button
                type="button"
                onClick={() => handleSimulateStatus('design_approved', 'Client approved stencil drawing')}
                className={`px-3 py-1.5 rounded-md text-xs font-mono border transition-colors ${
                  currentAppointment.status === 'design_approved'
                    ? 'bg-sky-400 text-slate-950 border-sky-400 font-bold'
                    : 'bg-[#0d1118] text-slate-300 border-slate-800 hover:bg-slate-900'
                }`}
              >
                3. Design Approved
              </button>

              <button
                type="button"
                onClick={() => handleSimulateStatus('session_confirmed', 'Studio chair and equipment prepared')}
                className={`px-3 py-1.5 rounded-md text-xs font-mono border transition-colors ${
                  currentAppointment.status === 'session_confirmed'
                    ? 'bg-sky-400 text-slate-950 border-sky-400 font-bold'
                    : 'bg-[#0d1118] text-slate-300 border-slate-800 hover:bg-slate-900'
                }`}
              >
                4. Session Confirmed
              </button>

              <button
                type="button"
                onClick={() => handleSimulateStatus('completed', 'Tattoo completed and SecondSkin applied')}
                className={`px-3 py-1.5 rounded-md text-xs font-mono border transition-colors ${
                  currentAppointment.status === 'completed'
                    ? 'bg-emerald-400 text-slate-950 border-emerald-400 font-bold'
                    : 'bg-[#0d1118] text-slate-300 border-slate-800 hover:bg-slate-900'
                }`}
              >
                5. Completed
              </button>
            </div>

            <div className="pt-2 border-t border-slate-900 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] text-slate-400 font-mono">
                Automated Email Reminders:
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleTriggerSimulatedReminder('prep_guide_48h')}
                  className="px-2.5 py-1 text-[11px] rounded-md bg-slate-900 hover:bg-slate-800 text-sky-300 border border-slate-700 flex items-center gap-1 font-mono"
                >
                  <Mail className="w-3 h-3" />
                  <span>Send Test 48h Prep Email</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenEmailPreview(currentAppointment)}
                  className="px-2.5 py-1 text-[11px] rounded-md bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 font-mono"
                >
                  Reminders Log ({currentAppointment.reminders.length})
                </button>
              </div>
            </div>
          </div>

          {currentAppointment.status === 'completed' && !currentAppointment.reviewSubmitted && (
            <div className="p-5 rounded-xl bg-sky-400/10 border border-sky-400/30 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-display font-bold text-white">Your tattoo session is completed.</p>
                <p className="text-xs text-slate-300 mt-0.5">
                  Share your experience with {currentAppointment.artistName} and post your healed piece.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenReviewModal(currentAppointment)}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-md transition-colors whitespace-nowrap"
              >
                Leave a Review
              </button>
            </div>
          )}
        </div>

        {/* Right Column: Real-Time Status Timeline */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#0d1118] border border-slate-800 rounded-xl p-6 space-y-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-sky-400">
                Live Timeline
              </span>
              <h3 className="text-lg font-display font-bold text-white mt-0.5">
                Appointment Lifecycle
              </h3>
            </div>

            <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
              {currentAppointment.timeline.map((item, idx) => {
                const isCurrent = item.status === currentAppointment.status;
                return (
                  <div key={idx} className="relative">
                    <div
                      className={`absolute -left-6 top-1 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                        item.completed
                          ? 'bg-sky-400 border-sky-400 text-slate-950'
                          : isCurrent
                          ? 'bg-[#07090d] border-sky-400 text-sky-400'
                          : 'bg-slate-900 border-slate-700 text-slate-600'
                      }`}
                    >
                      {item.completed ? (
                        <CheckCircle className="w-3 h-3 stroke-[3]" />
                      ) : (
                        <div className="w-1.5 h-1.5 rounded-full bg-current" />
                      )}
                    </div>

                    <div>
                      <p className={`text-xs font-bold leading-tight ${isCurrent ? 'text-sky-400' : item.completed ? 'text-white' : 'text-slate-500'}`}>
                        {item.title}
                      </p>
                      <span className="text-[10px] font-mono text-slate-400 block mt-0.5">
                        {item.timestamp}
                      </span>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-4 rounded-lg bg-[#07090d] border border-slate-800 flex items-center gap-3">
              <img
                src={currentAppointment.artistAvatar}
                alt={currentAppointment.artistName}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-lg object-cover border border-slate-700 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-mono uppercase tracking-wider text-sky-400">Assigned Artist</p>
                <p className="text-sm font-display font-bold text-white truncate">{currentAppointment.artistName}</p>
                <p className="text-xs text-slate-400 font-mono tabular-nums">
                  {currentAppointment.date} · {currentAppointment.timeSlot.split('-')[0].trim()}
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {inspectImageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="relative max-w-4xl max-h-[90vh] bg-[#07090d] p-2 rounded-xl border border-slate-800 overflow-hidden flex flex-col">
            <button
              onClick={() => setInspectImageModal(null)}
              className="absolute top-4 right-4 z-10 px-3 py-1.5 rounded-md bg-black/80 text-white text-xs font-mono border border-slate-700 hover:bg-slate-800"
            >
              Close (✕)
            </button>
            <img
              src={inspectImageModal}
              alt="High resolution tattoo drawing inspection"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[82vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
};
