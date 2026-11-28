export function InstitutionalUtilityStrip() {
  const items = [
    {
      label: 'Clinical Publishing',
      value: '48 Physicians',
      detail: 'Peer-reviewed medical editorial board',
    },
    {
      label: 'Patient Library',
      value: '120+ Guides',
      detail: 'Updated quarterly with clinic protocols',
    },
    {
      label: 'Urgent Pavilion',
      value: 'Open 24 Hours',
      detail: 'Alderbrook Main Campus · East Wing',
    },
    {
      label: 'Outpatient Visits',
      value: 'Same-Week Access',
      detail: 'In-person & telehealth consultations',
    },
  ];

  return (
    <section
      aria-label="Hospital publication and clinical access overview"
      className="bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          {items.map((item) => (
            <div key={item.label} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <p className="text-xs font-medium text-slate-500">{item.label}</p>
              <p className="mt-1 font-serif text-lg font-semibold text-slate-900 tabular-nums">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
