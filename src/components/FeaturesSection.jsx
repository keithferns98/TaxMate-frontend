const FEATURES = [
  {
    icon: "🧾",
    title: "GST Calculator",
    desc: "Instant CGST & SGST split across all four slabs — 5%, 12%, 18%, and 28%.",
    tag: "Most used",
    tagColor: "bg-emerald-100 text-emerald-700",
    border: "border-l-4 border-l-emerald-500",
  },
  {
    icon: "📊",
    title: "ITR Calculator",
    desc: "New regime FY 2024-25. Slab breakdown, 87A rebate, cess, and monthly in-hand.",
    tag: "New",
    tagColor: "bg-blue-100 text-blue-700",
    border: "border-l-4 border-l-blue-500",
  },
  {
    icon: "🔒",
    title: "Secure & Private",
    desc: "Google OAuth login. No passwords stored. Your data stays yours.",
    tag: "OIDC",
    tagColor: "bg-gray-100 text-gray-600",
    border: "border-l-4 border-l-gray-400",
  },
];

export default function FeaturesSection() {
  return (
    <section className="max-w-6xl mx-auto px-8 pb-28">
      {/* Header */}
      <div className="flex flex-col items-center mb-16">
        <span className="uppercase text-xs font-bold tracking-widest text-emerald-600 mb-3">
          What's inside
        </span>
        <h2 className="text-4xl font-bold text-gray-900 text-center">
          One platform, every tax need
        </h2>
        <div className="w-16 h-1 bg-emerald-500 rounded-full mt-5" />
      </div>

      {/* Feature rows */}
      <div className="space-y-5">
        {FEATURES.map((f, i) => (
          <div
            key={f.title}
            className={`flex items-center gap-6 bg-white rounded-2xl p-6 shadow-sm border border-gray-100 ${f.border} hover:shadow-md transition-shadow duration-200`}
          >
            <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-3xl shrink-0">
              {f.icon}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="text-base font-bold text-gray-900">{f.title}</h3>
                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${f.tagColor}`}>
                  {f.tag}
                </span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
            <div className="text-gray-300 text-2xl shrink-0">→</div>
          </div>
        ))}
      </div>

      {/* Stats bar */}
      <div className="mt-12 bg-emerald-700 rounded-3xl p-8 grid grid-cols-3 divide-x divide-emerald-600">
        {[
          { num: "4", label: "GST slabs" },
          { num: "87A", label: "Rebate applied" },
          { num: "2000+", label: "Users trust TaxMate" },
        ].map((s) => (
          <div key={s.label} className="text-center px-6">
            <p className="text-3xl font-bold text-white mb-1">{s.num}</p>
            <p className="text-sm text-emerald-200">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}