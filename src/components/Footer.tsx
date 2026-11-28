import { Department, DEPARTMENTS } from '../data/hospitalJournalData';

interface FooterProps {
  onSelectDepartment: (dept: Department) => void;
  onNavigateHome: () => void;
  onOpenBooking: () => void;
}

export function Footer({
  onSelectDepartment,
  onNavigateHome,
  onOpenBooking,
}: FooterProps) {
  return (
    <footer className="bg-white text-slate-600 border-t border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-200">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={onNavigateHome}
              className="font-serif text-xl font-semibold text-slate-900 hover:text-[#0F2D4A] transition-colors cursor-pointer"
            >
              Alderbrook Journal
            </button>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-sm">
              The clinical publication of Alderbrook Medical Center. Dedicated to transparent, peer-reviewed medical writing for patients, families, and community clinicians.
            </p>
            <div className="mt-4 text-xs text-slate-500 space-y-1">
              <p>420 Alderbrook Commons · East Wing Pavilion</p>
              <p className="tabular-nums">24/7 Clinical Advice Line: (503) 555-0192</p>
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-slate-900 mb-3">
              Clinical Specialties
            </p>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {DEPARTMENTS.map((dept) => (
                <li key={dept}>
                  <button
                    type="button"
                    onClick={() => onSelectDepartment(dept)}
                    className="text-slate-600 hover:text-[#0F2D4A] hover:underline underline-offset-4 transition-colors cursor-pointer text-left"
                  >
                    {dept}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-slate-900 mb-3">
              Patient Access
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="text-slate-600 hover:text-[#0F2D4A] hover:underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Request Outpatient Visit
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateHome}
                  className="text-slate-600 hover:text-[#0F2D4A] hover:underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Editorial Review Standards
                </button>
              </li>
              <li>
                <span className="text-slate-500">
                  Urgent Pavilion · Open 24 Hours
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © 2026 Alderbrook Medical Center. Educational articles do not substitute for emergency or personal medical care.
          </p>
          <p className="tabular-nums">ISSN 2994-8120 · Patient Health Library</p>
        </div>
      </div>
    </footer>
  );
}
