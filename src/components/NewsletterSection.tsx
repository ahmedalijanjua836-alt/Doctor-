import { useState, FormEvent } from 'react';
import { Check } from 'lucide-react';
import { DEPARTMENTS, Department } from '../data/hospitalJournalData';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [selectedDepts, setSelectedDepts] = useState<Department[]>([
    'Cardiology',
    'Preventive Care',
  ]);
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const toggleDept = (dept: Department) => {
    setSelectedDepts((prev) =>
      prev.includes(dept) ? prev.filter((d) => d !== dept) : [...prev, dept]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="bg-slate-50 border-b border-slate-200 py-12 lg:py-16"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#0F2D4A] mb-2">
              The Weekly Rounds Briefing
            </p>
            <h2
              id="newsletter-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight text-balance mb-3"
            >
              Evidence-Based Health Guidance, Delivered Every Sunday
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Receive one concise clinical briefing authored by Alderbrook physicians—covering preventive screenings, seasonal care, and clear research summaries without noise.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div
                role="status"
                className="border border-slate-200 bg-slate-50 p-6"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0F2D4A] mb-1.5">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Subscription Confirmed</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Weekly Rounds briefings for{' '}
                  <span className="font-medium text-slate-900">{email}</span>{' '}
                  ({selectedDepts.length > 0 ? selectedDepts.join(', ') : 'All Specialties'}) will arrive Sunday morning.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubscribed(false);
                    setEmail('');
                  }}
                  className="text-xs font-medium text-[#0F2D4A] hover:underline underline-offset-4 cursor-pointer"
                >
                  Update subscription preferences
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-2">
                    Select Topics of Interest
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {DEPARTMENTS.map((dept) => {
                      const active = selectedDepts.includes(dept);
                      return (
                        <button
                          key={dept}
                          type="button"
                          onClick={() => toggleDept(dept)}
                          aria-pressed={active}
                          className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-[#0F2D4A] text-white border-[#0F2D4A]'
                              : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          {dept}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="flex-1 px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F2D4A]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-medium text-white bg-[#0F2D4A] rounded-md hover:bg-[#17416B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </div>

                {error && (
                  <p className="text-xs text-red-700" role="alert">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
