import React, { useState, useEffect } from 'react';
import {
  User, Calendar as CalendarIcon, Clock, Shield,
  ExternalLink, Download, CheckCircle, Save, FileText,
  Mail
} from 'lucide-react';
import { Appointment, ClientProfile } from '../types';
import {
  getStoredAppointments,
  getStoredClientProfile,
  saveClientProfile
} from '../utils/storage';
import { generateGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';

interface ClientDashboardProps {
  onSelectAppointment: (bookingCode: string) => void;
  onOpenBooking: () => void;
  onOpenEmailPreview: (appointment: Appointment) => void;
  onOpenReviewModal: (appointment: Appointment) => void;
}

export const ClientDashboard: React.FC<ClientDashboardProps> = ({
  onSelectAppointment,
  onOpenBooking,
  onOpenEmailPreview,
  onOpenReviewModal
}) => {
  const [activeTab, setActiveTab] = useState<'appointments' | 'history' | 'profile' | 'schedule'>('appointments');
  const [appointments, setAppointments] = useState<Appointment[]>(getStoredAppointments());
  const [profile, setProfile] = useState<ClientProfile>(getStoredClientProfile());
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    const handleUpdate = () => {
      setAppointments(getStoredAppointments());
      setProfile(getStoredClientProfile());
    };
    window.addEventListener('atelier_data_updated', handleUpdate);
    window.addEventListener('atelier_profile_updated', handleUpdate);
    return () => {
      window.removeEventListener('atelier_data_updated', handleUpdate);
      window.removeEventListener('atelier_profile_updated', handleUpdate);
    };
  }, []);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveClientProfile(profile);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3500);
  };

  const activeAppointments = appointments.filter(a => a.status !== 'completed');
  const totalDepositsPaid = appointments.reduce((sum, a) => sum + (a.payment?.totalPaid || 0), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

      {/* Header Banner */}
      <div className="relative bg-[#0d1118] border border-slate-800 rounded-xl p-6 sm:p-8">
        <span className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-sky-400/60" />
        <span className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-sky-400/60" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-lg bg-sky-400/10 border border-sky-400/30 flex items-center justify-center text-sky-400 font-display font-bold text-xl">
              {profile.name.split(' ').map(n => n[0]).join('') || 'AR'}
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-sky-400">
                <span>Client Portal</span>
                <span aria-hidden="true">/</span>
                <span>Verified Profile</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-white mt-0.5">
                {profile.name}
              </h2>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                {profile.email} · {profile.phone}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenBooking}
              className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-md transition-colors whitespace-nowrap"
            >
              Book New Tattoo Session
            </button>
          </div>
        </div>

        {/* Summary stats in tabular-nums */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-800/80">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">Active Bookings</span>
            <span className="text-2xl font-display font-bold text-white tabular-nums mt-0.5 block">{activeAppointments.length}</span>
          </div>
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">Total Upfront Paid</span>
            <span className="text-2xl font-display font-bold text-sky-400 tabular-nums mt-0.5 block">${totalDepositsPaid}</span>
          </div>
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">Stencils For Review</span>
            <span className="text-2xl font-display font-bold text-white tabular-nums mt-0.5 block">
              {appointments.filter(a => a.status === 'sketch_ready_for_review').length}
            </span>
          </div>
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">Next Session Date</span>
            <span className="text-sm font-mono font-bold text-slate-200 mt-2 block truncate tabular-nums">
              {activeAppointments[0]?.date ? `${activeAppointments[0].date} · ${activeAppointments[0].timeSlot.split('-')[0].trim()}` : 'None pending'}
            </span>
          </div>
        </div>
      </div>

      {/* Segmented Tab Controls */}
      <div className="flex items-center gap-1.5 p-1 bg-[#0d1118] border border-slate-800 rounded-lg overflow-x-auto">
        <button
          onClick={() => setActiveTab('appointments')}
          className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap flex items-center gap-2 shrink-0 ${
            activeTab === 'appointments'
              ? 'bg-sky-400 text-slate-950'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Active Bookings ({activeAppointments.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap flex items-center gap-2 shrink-0 ${
            activeTab === 'history'
              ? 'bg-sky-400 text-slate-950'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Booking History & Receipts</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap flex items-center gap-2 shrink-0 ${
            activeTab === 'profile'
              ? 'bg-sky-400 text-slate-950'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <User className="w-3.5 h-3.5" />
          <span>Update Client Info</span>
        </button>

        <button
          onClick={() => setActiveTab('schedule')}
          className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap flex items-center gap-2 shrink-0 ${
            activeTab === 'schedule'
              ? 'bg-sky-400 text-slate-950'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <CalendarIcon className="w-3.5 h-3.5" />
          <span>Calendar Sync & Reminders</span>
        </button>
      </div>

      {/* TAB 1: ACTIVE APPOINTMENTS */}
      {activeTab === 'appointments' && (
        <div className="space-y-6">
          {activeAppointments.length === 0 ? (
            <div className="bg-[#0d1118] border border-slate-800 rounded-xl p-10 text-center space-y-3">
              <Clock className="w-10 h-10 text-slate-600 mx-auto" />
              <h3 className="text-base font-display font-bold text-white">No Active Appointments</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                You do not have any pending appointments. Book your next tattoo drawing session with one of our resident artists.
              </p>
              <button
                onClick={onOpenBooking}
                className="mt-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-950 bg-sky-400 rounded-md hover:bg-sky-300"
              >
                Book a Session
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeAppointments.map(apt => {
                const latestSketch = apt.tattooDetails.artistSketches[0];
                return (
                  <div
                    key={apt.id}
                    className="bg-[#0d1118] border border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-5 group hover:border-slate-700 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3 mb-4 font-mono text-xs">
                        <span className="text-sky-400 font-bold">
                          {apt.bookingCode}
                        </span>
                        <span className="text-slate-300 uppercase tracking-wider text-[11px]">
                          {apt.status.replace(/_/g, ' ')}
                        </span>
                      </div>

                      <div className="flex items-start gap-4">
                        <img
                          src={apt.artistAvatar}
                          alt={apt.artistName}
                          referrerPolicy="no-referrer"
                          className="w-14 h-14 rounded-lg object-cover border border-slate-700 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-display font-bold text-white">{apt.artistName}</p>
                          <p className="text-xs text-slate-400 font-mono mt-0.5">{apt.tattooDetails.style}</p>
                          <p className="text-xs text-slate-300 mt-1 font-medium">
                            {apt.tattooDetails.placement} · {apt.tattooDetails.size}
                          </p>
                        </div>
                      </div>

                      {latestSketch && (
                        <div className="mt-4 p-3 rounded-lg bg-[#07090d] border border-slate-800 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={latestSketch.url}
                              alt="Stencil proof thumbnail"
                              referrerPolicy="no-referrer"
                              className="w-10 h-10 rounded-md object-cover border border-slate-700 shrink-0"
                            />
                            <div className="min-w-0">
                              <span className="text-[11px] font-mono text-sky-400 uppercase block">Stencil Proof</span>
                              <p className="text-xs text-slate-200 truncate">{latestSketch.title}</p>
                            </div>
                          </div>
                          <span className={`text-[11px] font-mono ${latestSketch.isApproved ? 'text-emerald-400' : 'text-sky-300'}`}>
                            {latestSketch.isApproved ? 'Approved' : 'Needs Review'}
                          </span>
                        </div>
                      )}

                      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-mono tabular-nums">
                        <span className="flex items-center gap-1.5 text-white">
                          <CalendarIcon className="w-3.5 h-3.5 text-sky-400" />
                          <span>{apt.date}</span>
                        </span>
                        <span>{apt.timeSlot}</span>
                      </div>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-slate-800">
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectAppointment(apt.bookingCode)}
                          className="w-full py-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-md transition-colors text-center"
                        >
                          Track & Review
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenEmailPreview(apt)}
                          className="w-full py-2 px-3 text-xs font-medium text-slate-200 bg-slate-900 hover:bg-slate-800 rounded-md border border-slate-800 transition-colors flex items-center justify-center gap-1.5"
                        >
                          <Mail className="w-3.5 h-3.5 text-sky-400" />
                          <span>Reminders</span>
                        </button>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 pt-1 font-mono">
                        <a
                          href={generateGoogleCalendarUrl(apt)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-sky-300 flex items-center gap-1 transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Google Cal</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => downloadIcsFile(apt)}
                          className="hover:text-sky-300 flex items-center gap-1 transition-colors"
                        >
                          <Download className="w-3 h-3" />
                          <span>Apple / .ICS</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: BOOKING HISTORY & RECEIPTS */}
      {activeTab === 'history' && (
        <div className="bg-[#0d1118] border border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-lg font-display font-bold text-white">
              Booking History & Upfront Deposit Receipts
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Chronological ledger of tattoo requests, drawing fees, and deposit transactions.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="text-[11px] uppercase font-mono tracking-wider text-slate-400 border-b border-slate-800 bg-[#07090d]">
                <tr>
                  <th className="py-3 px-4">Booking Ref</th>
                  <th className="py-3 px-4">Artist & Placement</th>
                  <th className="py-3 px-4">Session Date</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Upfront Paid</th>
                  <th className="py-3 px-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {appointments.map(apt => (
                  <tr key={apt.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-sky-400">
                      {apt.bookingCode}
                    </td>
                    <td className="py-3.5 px-4 font-sans">
                      <p className="font-semibold text-white">{apt.artistName}</p>
                      <p className="text-[11px] text-slate-400">{apt.tattooDetails.placement}</p>
                    </td>
                    <td className="py-3.5 px-4 text-slate-300 tabular-nums">
                      {apt.date}
                    </td>
                    <td className="py-3.5 px-4 text-slate-300 uppercase text-[11px]">
                      {apt.status.replace(/_/g, ' ')}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-white tabular-nums">
                      ${apt.payment.totalPaid}.00
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectAppointment(apt.bookingCode)}
                          className="px-2.5 py-1 text-[11px] font-sans font-semibold rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                        >
                          View
                        </button>
                        {apt.status === 'completed' && !apt.reviewSubmitted && (
                          <button
                            type="button"
                            onClick={() => onOpenReviewModal(apt)}
                            className="px-2.5 py-1 text-[11px] font-sans font-semibold rounded-md bg-sky-400 text-slate-950 hover:bg-sky-300 transition-colors"
                          >
                            Review
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: UPDATE CLIENT INFO & HEALTH PROFILE */}
      {activeTab === 'profile' && (
        <div className="bg-[#0d1118] border border-slate-800 rounded-xl p-6 sm:p-8">
          <form onSubmit={handleProfileSubmit} className="space-y-6 max-w-3xl">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-sky-400">
                Profile Settings
              </span>
              <h3 className="text-lg font-display font-bold text-white mt-0.5">
                Update Contact Details & Medical Pre-Screening
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Updates saved here synchronize across all your active and upcoming tattoo sessions.
              </p>
            </div>

            {saveSuccess && (
              <div className="p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-400 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>Client information and health sensitivities updated successfully.</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={e => setProfile({ ...profile, name: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#07090d] border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Email (Receives Stencils & Reminders)
                </label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={e => setProfile({ ...profile, email: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#07090d] border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Mobile Phone Number
                </label>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={e => setProfile({ ...profile, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#07090d] border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Emergency Contact (Name & Phone)
                </label>
                <input
                  type="text"
                  value={profile.emergencyContactName ? `${profile.emergencyContactName} - ${profile.emergencyContactPhone}` : ''}
                  onChange={e => {
                    const parts = e.target.value.split('-');
                    setProfile({
                      ...profile,
                      emergencyContactName: parts[0]?.trim() || '',
                      emergencyContactPhone: parts[1]?.trim() || ''
                    });
                  }}
                  placeholder="Taylor Rivera - (555) 902-1847"
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#07090d] border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                Allergies, Skin Sensitivities & Medical Notes
              </label>
              <textarea
                rows={3}
                value={profile.allergiesOrSensitivities}
                onChange={e => setProfile({ ...profile, allergiesOrSensitivities: e.target.value })}
                placeholder="Mention any sensitivities to latex, lidocaine, medical tape, or skin conditions..."
                className="w-full px-3.5 py-2.5 rounded-md bg-[#07090d] border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-400"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                Past Tattoo Healing Experience
              </label>
              <input
                type="text"
                value={profile.healingHistory}
                onChange={e => setProfile({ ...profile, healingHistory: e.target.value })}
                placeholder="e.g. Heals well with SecondSkin; minimal redness..."
                className="w-full px-3.5 py-2.5 rounded-md bg-[#07090d] border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-400"
              />
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-3">
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-400">
                Notification Preferences
              </label>
              <div className="space-y-2">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.notificationPreferences.emailReminders}
                    onChange={e => setProfile({
                      ...profile,
                      notificationPreferences: { ...profile.notificationPreferences, emailReminders: e.target.checked }
                    })}
                    className="rounded bg-[#07090d] border-slate-700 text-sky-400 focus:ring-0"
                  />
                  <span className="text-xs text-slate-300">
                    Send 48-hour pre-session preparation guide & hydration protocol via email
                  </span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.notificationPreferences.sketchAlerts}
                    onChange={e => setProfile({
                      ...profile,
                      notificationPreferences: { ...profile.notificationPreferences, sketchAlerts: e.target.checked }
                    })}
                    className="rounded bg-[#07090d] border-slate-700 text-sky-400 focus:ring-0"
                  />
                  <span className="text-xs text-slate-300">
                    Send instant alerts when artist uploads a new digital tattoo drawing draft
                  </span>
                </label>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-md transition-colors flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Profile Information</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB 4: STUDIO SCHEDULE & CALENDAR SYNC */}
      {activeTab === 'schedule' && (
        <div className="bg-[#0d1118] border border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-lg font-display font-bold text-white">
              Studio Scheduling & Integrated Calendar Sync
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Synchronize booked sessions directly with Google Calendar, Apple Calendar, or Outlook.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 p-5 rounded-lg bg-[#07090d] border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-sky-400">
                  Upcoming Booked Time Blocks
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  Atelier Noir Suite 3B
                </span>
              </div>

              <div className="space-y-3">
                {activeAppointments.map(apt => (
                  <div
                    key={apt.id}
                    className="p-4 rounded-lg bg-[#0d1118] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2 font-mono tabular-nums">
                        <span className="text-sm font-bold text-white">{apt.date}</span>
                        <span className="text-xs text-sky-400">· {apt.timeSlot}</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Artist: {apt.artistName} · Placement: {apt.tattooDetails.placement}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={generateGoogleCalendarUrl(apt)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-medium border border-slate-700 flex items-center gap-1.5"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
                        <span>Google Cal</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => downloadIcsFile(apt)}
                        className="px-3 py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-medium border border-slate-700 flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5 text-sky-400" />
                        <span>.ICS File</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-lg bg-[#07090d] border border-slate-800 space-y-3 text-xs">
              <h4 className="font-display font-bold text-white flex items-center gap-2">
                <Shield className="w-4 h-4 text-sky-400" />
                <span>Session Prep Protocol</span>
              </h4>
              <p className="text-slate-400 leading-relaxed">
                Before your in-chair session:
              </p>
              <ul className="space-y-2 text-slate-300 list-disc list-inside">
                <li>Drink 2.5L water daily starting 48 hours prior.</li>
                <li>No alcohol or blood-thinners 24 hours prior.</li>
                <li>Eat a balanced meal 1–2 hours before arriving.</li>
                <li>Wear loose clothing allowing easy access.</li>
                <li>Bring a valid photo ID for studio consent.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
