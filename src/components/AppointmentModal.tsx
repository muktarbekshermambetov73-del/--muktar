import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { Language, TRANSLATIONS } from '../i18n/translations';

interface AppointmentModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
}

const TIME_SLOTS = ['10:30', '12:00', '14:30', '16:00', '18:00'];

export function AppointmentModal({
  lang,
  isOpen,
  onClose,
}: AppointmentModalProps) {
  const t = TRANSLATIONS[lang].appointment;
  const [serviceIndex, setServiceIndex] = useState(0);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[1]);
  const [selectedDate, setSelectedDate] = useState('2026-12-03');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedService = t.services[serviceIndex] || t.services[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 7) {
      setErrorMsg(t.errorRequired);
      return;
    }
    setErrorMsg('');
    setConfirmed(true);
  };

  const handleResetAndClose = () => {
    setConfirmed(false);
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/55 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-title"
      onClick={handleResetAndClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#FAF9F6] border border-[#DFDDD6] shadow-xl p-6 sm:p-8 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label={t.closeAria}
          className="absolute right-4 top-4 w-10 h-10 flex items-center justify-center text-[#141413] hover:bg-[#ECEAE4] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {confirmed ? (
          <div className="py-6 space-y-5">
            <CheckCircle2 className="w-9 h-9 text-[#1F3A2E] stroke-[1.5]" />
            <div>
              <p className="text-[12px] uppercase tracking-[0.12em] text-[#5C5A55]">
                {t.confirmedEyebrow}
              </p>
              <h3
                id="appointment-title"
                className="font-display text-3xl text-[#141413] mt-1"
              >
                {t.confirmedTitle(name)}
              </h3>
            </div>
            <div className="p-4 bg-[#F6F5F2] border border-[#DFDDD6] space-y-2 text-[13px]">
              <p className="text-[#141413] font-medium">{selectedService}</p>
              <p className="text-[#5C5A55] tabular-nums">
                {t.dateTimeLabel} {selectedDate} · {selectedTime}
              </p>
              <p className="text-[#5C5A55]">{t.addressLine}</p>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full py-3 bg-[#141413] text-[#FAF9F6] text-[14px] font-medium hover:bg-[#2C2B29] transition-colors cursor-pointer"
            >
              {t.done}
            </button>
          </div>
        ) : (
          <div>
            <p className="text-[12px] uppercase tracking-[0.14em] text-[#5C5A55]">
              {t.eyebrow}
            </p>
            <h3
              id="appointment-title"
              className="font-display text-3xl font-normal text-[#141413] mt-1 mb-6"
            >
              {t.title}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[12px] font-medium text-[#5C5A55] mb-2">
                  {t.serviceLabel}
                </label>
                <div className="space-y-2">
                  {t.services.map((service, idx) => (
                    <button
                      key={service}
                      type="button"
                      onClick={() => setServiceIndex(idx)}
                      className={`w-full text-left px-3.5 py-2.5 text-[13px] border transition-colors cursor-pointer ${
                        serviceIndex === idx
                          ? 'border-[#141413] bg-[#ECEAE4] text-[#141413] font-medium'
                          : 'border-[#DFDDD6] text-[#4A4945] hover:border-[#8C6D46]'
                      }`}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-medium text-[#5C5A55] mb-1.5">
                    {t.dateLabel}
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[13px] bg-[#F6F5F2] border border-[#DFDDD6] text-[#141413] focus:outline-none focus:border-[#141413] tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#5C5A55] mb-1.5">
                    {t.timeLabel}
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`px-2.5 py-2 text-[12px] border tabular-nums cursor-pointer transition-colors ${
                          selectedTime === slot
                            ? 'border-[#141413] bg-[#141413] text-[#FAF9F6]'
                            : 'border-[#DFDDD6] text-[#4A4945] hover:border-[#141413]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-medium text-[#5C5A55] mb-1.5">
                    {t.nameLabel}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="w-full px-3.5 py-2.5 text-[13px] bg-[#F6F5F2] border border-[#DFDDD6] text-[#141413] focus:outline-none focus:border-[#141413]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#5C5A55] mb-1.5">
                    {t.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+996 555 000 000"
                    className="w-full px-3.5 py-2.5 text-[13px] bg-[#F6F5F2] border border-[#DFDDD6] text-[#141413] focus:outline-none focus:border-[#141413] tabular-nums"
                  />
                </div>
              </div>

              {errorMsg && (
                <p className="text-[12px] text-[#9A3412]">{errorMsg}</p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 bg-[#141413] text-[#FAF9F6] text-[14px] font-medium hover:bg-[#2C2B29] transition-colors cursor-pointer"
              >
                {t.submit}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
