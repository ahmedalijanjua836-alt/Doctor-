import { useEffect, useState, FormEvent } from 'react';
import { X, Check } from 'lucide-react';
import { DEPARTMENTS, Department, Physician } from '../data/hospitalJournalData';

interface ConsultationModalProps {
  isOpen: boolean;
  initialPhysician?: Physician;
  physicians: Physician[];
  onClose: () => void;
}

export function ConsultationModal({
  isOpen,
  initialPhysician,
  physicians,
  onClose,
}: ConsultationModalProps) {
  const [patientName, setPatientName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [department, setDepartment] = useState<Department>(
    initialPhysician?.department ?? 'Preventive Care'
  );
  const [physicianId, setPhysicianId] = useState<string>(
    initialPhysician?.id ?? ''
  );
  const [visitFormat, setVisitFormat] = useState<'In-Person Clinic' | 'Telehealth Video'>(
    'In-Person Clinic'
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialPhysician) {
      setDepartment(initialPhysician.department);
      setPhysicianId(initialPhysician.id);
    } else {
      setPhysicianId('');
    }
    setConfirmationRef(null);
    setError('');
  }, [initialPhysician, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !contactEmail.trim() || !preferredDate) {
      setError('Please complete your name, email address, and preferred date.');
      return;
    }
    setError('');
    const ref = `AB-${Math.floor(10000 + Math.random() * 89999)}`;
    setConfirmationRef(ref);
  };

  const selectedDoc = physicians.find((p) => p.id === physicianId);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-slate-200 w-full max-w-lg p-6 sm:p-8 shadow-xl my-auto">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-[#0F2D4A] mb-1">
              Alderbrook Outpatient Scheduling
            </p>
            <h2
              id="booking-modal-title"
              className="font-serif text-2xl font-semibold text-slate-900"
            >
              Request a Clinical Visit
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close appointment request dialog"
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmationRef ? (
          <div className="pt-6 space-y-4">
            <div className="border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0F2D4A] mb-2">
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Appointment Request Received</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                Thank you, <span className="font-semibold">{patientName}</span>. Our Patient Access team has logged your request for{' '}
                <span className="font-medium">{department}</span>
                {selectedDoc ? ` with ${selectedDoc.name}` : ''} ({visitFormat}) on{' '}
                <span className="font-medium tabular-nums">{preferredDate}</span>.
              </p>
              <p className="text-xs text-slate-500 font-mono">
                Reference ID: {confirmationRef}
              </p>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              A scheduling coordinator will confirm your exact appointment window at {contactEmail} within one business day. For urgent symptoms, please visit our 24-hour Urgent Pavilion directly.
            </p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 text-sm font-medium text-white bg-[#0F2D4A] rounded-md hover:bg-[#17416B] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-medium text-slate-600 mb-1"
                >
                  Patient Full Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Jordan Miller"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F2D4A]"
                />
              </div>
              <div>
                <label
                  htmlFor="booking-email"
                  className="block text-xs font-medium text-slate-600 mb-1"
                >
                  Email Address
                </label>
                <input
                  id="booking-email"
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="jordan@example.com"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F2D4A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-department"
                  className="block text-xs font-medium text-slate-600 mb-1"
                >
                  Department
                </label>
                <select
                  id="booking-department"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value as Department)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F2D4A]"
                >
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="booking-physician"
                  className="block text-xs font-medium text-slate-600 mb-1"
                >
                  Preferred Physician
                </label>
                <select
                  id="booking-physician"
                  value={physicianId}
                  onChange={(e) => setPhysicianId(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F2D4A]"
                >
                  <option value="">First Available Specialist</option>
                  {physicians.map((doc) => (
                    <option key={doc.id} value={doc.id}>
                      {doc.name} ({doc.department})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-xs font-medium text-slate-600 mb-1">
                  Visit Format
                </span>
                <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-md">
                  {(['In-Person Clinic', 'Telehealth Video'] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setVisitFormat(fmt)}
                      className={`px-2 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                        visitFormat === fmt
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {fmt === 'In-Person Clinic' ? 'In-Person' : 'Telehealth'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-xs font-medium text-slate-600 mb-1"
                >
                  Preferred Date
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F2D4A]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-reason"
                className="block text-xs font-medium text-slate-600 mb-1"
              >
                Reason for Visit (optional)
              </label>
              <textarea
                id="booking-reason"
                rows={2}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Brief note for our triage team (e.g., blood pressure review, annual checkup)"
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F2D4A]"
              />
            </div>

            {error && (
              <p className="text-xs text-red-700" role="alert">
                {error}
              </p>
            )}

            <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-sm font-medium text-white bg-[#0F2D4A] rounded-md hover:bg-[#17416B] transition-colors cursor-pointer"
              >
                Submit Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
