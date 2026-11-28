import { Calendar } from 'lucide-react';
import { Physician } from '../data/hospitalJournalData';

interface PhysicianBoardProps {
  physicians: Physician[];
  articleCounts: Record<string, number>;
  onFilterByPhysician: (physicianId: string) => void;
  onBookWithPhysician: (physician: Physician) => void;
}

export function PhysicianBoard({
  physicians,
  articleCounts,
  onFilterByPhysician,
  onBookWithPhysician,
}: PhysicianBoardProps) {
  return (
    <section
      id="editorial-board"
      className="bg-white border-b border-slate-200 py-12 lg:py-16"
      aria-labelledby="editorial-board-heading"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1.5">
              Medical Editorial Board
            </p>
            <h2
              id="editorial-board-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight"
            >
              Written &amp; Reviewed by Practicing Physicians
            </h2>
          </div>
          <p className="text-sm text-slate-500 max-w-md">
            Every guide published in Alderbrook Journal is authored by a board-certified clinician and peer-reviewed by a second department specialist.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {physicians.map((doc) => {
            const count = articleCounts[doc.id] || 0;

            return (
              <div
                key={doc.id}
                className="border border-slate-200 bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-4 mb-4">
                    {doc.portrait ? (
                      <img
                        src={doc.portrait}
                        alt={`${doc.name}, ${doc.credentials}`}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-md object-cover border border-slate-200 shrink-0"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-md bg-slate-100 border border-slate-200 flex items-center justify-center font-serif text-lg font-semibold text-[#0F2D4A] shrink-0">
                        {doc.initials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#0F2D4A] mb-0.5">
                        {doc.department}
                      </p>
                      <h3 className="font-serif text-lg font-semibold text-slate-900 leading-snug">
                        {doc.name}, {doc.credentials}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                        {doc.role}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {doc.bio}
                  </p>

                  <dl className="space-y-1.5 text-xs border-t border-slate-100 pt-3 mb-5">
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-400">Training</dt>
                      <dd className="text-slate-700 text-right truncate">{doc.education}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-400">Clinic</dt>
                      <dd className="text-slate-700 text-right">{doc.clinicLocation}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-400">Hours</dt>
                      <dd className="text-slate-700 text-right tabular-nums">{doc.officeHours}</dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onFilterByPhysician(doc.id)}
                    className="text-xs font-semibold text-[#0F2D4A] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
                  >
                    {count} {count === 1 ? 'Article' : 'Articles'}
                  </button>

                  <button
                    type="button"
                    onClick={() => onBookWithPhysician(doc)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-md hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Request Visit</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
