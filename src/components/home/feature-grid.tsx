const items = [
  {
    title: "Same-Day Delivery",
    text: "Order by 2pm for same-day delivery",
    icon: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>,
  },
  {
    title: "Licensed Pharmacists",
    text: "Expert guidance, always available",
    icon: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  },
  {
    title: "All Insurance Accepted",
    text: "Including Medicare & Medicaid",
    icon: <><polyline points="20 12 20 22 4 22 4 12" /><rect x="2" y="7" width="20" height="5" /><path d="M12 22V7M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z" /></>,
  },
  {
    title: "NABP Accredited",
    text: "Verified safe. Verified trusted.",
    icon: <><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></>,
  },
] as const;

export function FeatureGrid() {
  return (
    <div className="border-y border-neutral-200 bg-white">
      {/* Mobile: vertical stack */}
      <div className="divide-y divide-neutral-200 sm:hidden">
        {items.map((item) => (
          <div key={item.title} className="flex items-center gap-3.5 px-6 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-red-light">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-red" strokeWidth="1.8">
                {item.icon}
              </svg>
            </div>
            <div>
              <p className="text-[14px] font-semibold text-ink">{item.title}</p>
              <p className="text-[13px] font-light text-neutral-600">{item.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* sm: 2-col grid */}
      <div className="mx-auto hidden max-w-[1160px] grid-cols-2 sm:grid lg:hidden">
        {items.map((item, i) => (
          <div
            key={item.title}
            className={`flex items-center gap-3.5 px-6 py-5
              ${i % 2 === 0 ? "border-r border-neutral-200" : ""}
              ${i < 2 ? "border-b border-neutral-200" : ""}
            `}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-red-light">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-red" strokeWidth="1.8">
                {item.icon}
              </svg>
            </div>
            <div>
              <p className="text-[14px] font-semibold text-ink">{item.title}</p>
              <p className="text-[13px] font-light text-neutral-600">{item.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* lg: 4-col row */}
      <div className="mx-auto hidden max-w-[1160px] grid-cols-4 lg:grid">
        {items.map((item, i) => (
          <div
            key={item.title}
            className={`flex items-center gap-3.5 px-3 py-6 ${i < items.length - 1 ? "border-r border-neutral-200" : ""}`}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-red-light">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-red" strokeWidth="1.8">
                {item.icon}
              </svg>
            </div>
            <div>
              <p className="text-[14px] font-semibold text-ink">{item.title}</p>
              <p className="text-[13px] font-light text-neutral-600">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
