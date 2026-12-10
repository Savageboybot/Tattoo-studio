import React, { useState } from 'react';
import { X, Mail, CheckCircle, Send } from 'lucide-react';
import { Appointment, EmailReminder } from '../types';
import { sendSimulatedEmailReminder } from '../utils/storage';

interface EmailReminderModalProps {
  appointment: Appointment | null;
  isOpen: boolean;
  onClose: () => void;
  onReminderSent?: () => void;
}

export const EmailReminderModal: React.FC<EmailReminderModalProps> = ({
  appointment,
  isOpen,
  onClose,
  onReminderSent
}) => {
  const [selectedType, setSelectedType] = useState<EmailReminder['type']>('prep_guide_48h');
  const [isSending, setIsSending] = useState(false);
  const [sendSuccessMessage, setSendSuccessMessage] = useState<string | null>(null);

  if (!isOpen || !appointment) return null;

  const handleSendTestEmail = () => {
    setIsSending(true);
    setTimeout(() => {
      sendSimulatedEmailReminder(appointment.id, selectedType);
      setIsSending(false);
      setSendSuccessMessage(`Automated email dispatched to ${appointment.client.email}.`);
      if (onReminderSent) onReminderSent();
      setTimeout(() => setSendSuccessMessage(null), 4000);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0d1118] border border-slate-800 rounded-xl shadow-2xl text-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col">

        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-[#07090d] shrink-0">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-sky-400">
              <Mail className="w-3.5 h-3.5" />
              <span>Automated Email Reminders</span>
            </div>
            <h2 className="text-lg font-display font-bold text-white">
              Communications Log [{appointment.bookingCode}]
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          <div className="p-4 rounded-lg bg-[#07090d] border border-slate-800 space-y-3">
            <label className="block text-xs font-mono uppercase tracking-wider text-slate-400">
              Select Email Template to Preview & Test
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { type: 'prep_guide_48h', label: '48h Prep Guide' },
                { type: 'sketch_ready', label: 'Stencil Draft Ready' },
                { type: 'booking_confirmation', label: 'Deposit Receipt' },
                { type: 'reminder_24h', label: '24h Reminder' },
                { type: 'aftercare_review', label: 'Aftercare & Review' }
              ].map(item => (
                <button
                  key={item.type}
                  type="button"
                  onClick={() => setSelectedType(item.type as any)}
                  className={`px-3 py-2 rounded-md text-xs font-medium border text-left transition-all ${
                    selectedType === item.type
                      ? 'border-sky-400 bg-sky-400/10 text-white font-semibold'
                      : 'border-slate-800 bg-[#0d1118] text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {sendSuccessMessage && (
              <div className="p-3 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-400 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>{sendSuccessMessage}</span>
              </div>
            )}
          </div>

          <div className="rounded-lg border border-slate-700 bg-[#07090d] overflow-hidden font-sans">
            <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-xs text-slate-400 flex items-center justify-between font-mono">
              <div className="truncate">
                <span className="text-slate-500">To:</span> {appointment.client.name} &lt;{appointment.client.email}&gt;
              </div>
              <span className="text-emerald-400 text-[11px]">Delivered</span>
            </div>

            <div className="p-6 space-y-5 text-sm text-slate-200 leading-relaxed">
              <div className="border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-wider mb-1">
                  <span>ATELIER NOIR</span>
                  <span>/</span>
                  <span>442 MERCER ST, SUITE 3B</span>
                </div>
                <h3 className="text-base font-display font-bold text-white">
                  {selectedType === 'prep_guide_48h' && `48-Hour Prep Guide: Session with ${appointment.artistName}`}
                  {selectedType === 'sketch_ready' && `Digital Stencil Proof Ready [${appointment.bookingCode}]`}
                  {selectedType === 'booking_confirmation' && `Deposit Receipt Confirmed [${appointment.bookingCode}]`}
                  {selectedType === 'reminder_24h' && `Session Tomorrow at Atelier Noir [${appointment.bookingCode}]`}
                  {selectedType === 'aftercare_review' && `Healing & Review Invitation [${appointment.bookingCode}]`}
                </h3>
              </div>

              {selectedType === 'prep_guide_48h' && (
                <div className="space-y-4 text-xs text-slate-300">
                  <p>Hello {appointment.client.name},</p>
                  <p>
                    Your custom session for your <strong>{appointment.tattooDetails.placement}</strong> piece with <strong>{appointment.artistName}</strong> is scheduled for <strong>{appointment.date} at {appointment.timeSlot}</strong>.
                  </p>
                  <div className="p-3.5 rounded-md bg-[#0d1118] border border-slate-800 space-y-2">
                    <p className="font-bold uppercase text-[11px] font-mono text-sky-400">
                      48-Hour Preparation Checklist:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-slate-300">
                      <li><strong>Hydration:</strong> Drink 2.5–3 liters of water daily.</li>
                      <li><strong>No Alcohol:</strong> Avoid alcohol and aspirin 24 hours prior.</li>
                      <li><strong>Nutrition:</strong> Eat a full protein-rich meal 1–2 hours prior.</li>
                      <li><strong>Apparel:</strong> Wear loose clothing with access to your {appointment.tattooDetails.placement}.</li>
                      <li><strong>Photo ID:</strong> Bring a valid government ID for studio consent.</li>
                    </ul>
                  </div>
                </div>
              )}

              {selectedType === 'sketch_ready' && (
                <div className="space-y-3 text-xs text-slate-300">
                  <p>Hello {appointment.client.name},</p>
                  <p>
                    {appointment.artistName} has uploaded the draft stencil for your <strong>{appointment.tattooDetails.style}</strong> design.
                  </p>
                  <p>
                    Open your client dashboard to inspect line weights and confirm approval for thermal stencil transfer.
                  </p>
                </div>
              )}

              {selectedType === 'booking_confirmation' && (
                <div className="space-y-3 text-xs text-slate-300">
                  <p>Hello {appointment.client.name},</p>
                  <p>
                    Your <strong>${appointment.payment.totalPaid}.00</strong> upfront deposit (Receipt #{appointment.payment.receiptNumber}) is confirmed.
                  </p>
                  <p>
                    Your reference images are queued in {appointment.artistName}'s drafting schedule.
                  </p>
                </div>
              )}

              {selectedType === 'reminder_24h' && (
                <div className="space-y-3 text-xs text-slate-300">
                  <p>Hello {appointment.client.name},</p>
                  <p>
                    Reminder that your session is tomorrow, <strong>{appointment.date}</strong> at <strong>{appointment.timeSlot.split('-')[0].trim()}</strong>.
                  </p>
                  <p>
                    Atelier Noir, 442 Mercer Street, Suite 3B.
                  </p>
                </div>
              )}

              {selectedType === 'aftercare_review' && (
                <div className="space-y-3 text-xs text-slate-300">
                  <p>Hello {appointment.client.name},</p>
                  <p>
                    We hope your new piece from {appointment.artistName} is healing cleanly. Leave a review in your client portal when ready.
                  </p>
                </div>
              )}

              <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-500 font-mono">
                Atelier Noir · 442 Mercer St · studio@ateliernoir.art
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-slate-800 bg-[#07090d] flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-400 font-mono">
            Recipient: {appointment.client.email}
          </span>

          <button
            type="button"
            onClick={handleSendTestEmail}
            disabled={isSending}
            className="px-5 py-2 text-xs font-semibold uppercase tracking-wider text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-md transition-colors flex items-center gap-1.5 disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{isSending ? 'Dispatching...' : 'Send Test Email'}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
