const testimonials = [
  {
    quote: '"The pharmacist spent 15 minutes explaining my new medication to me. That kind of personal attention is impossible to find at a big chain. I won\'t go anywhere else."',
    initials: "MR",
    name: "Margaret R.",
    city: "Waterbury, CT",
  },
  {
    quote: '"Same-day delivery is a game changer for my elderly mother. The app is simple, the team is friendly, and her medication arrives right on time every single time."',
    initials: "JK",
    name: "James K.",
    city: "Austin, TX",
  },
  {
    quote: '"I transferred my prescriptions from a big-box pharmacy three years ago. The savings with their discount program paid for my groceries for a month. Highly recommend."',
    initials: "TP",
    name: "Tasha P.",
    city: "San Antonio, TX",
  },
] as const;

export function TestimonialGrid() {
  return (
    <section id="reviews" className="bg-white px-3 py-20">
      <div className="mx-auto max-w-[1160px]">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.08em] text-red">Patient Stories</p>
          <h2 className="mx-auto font-serif text-[clamp(28px,3vw,38px)] font-normal leading-[1.2] text-ink">
            What our community says
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-[14px] border border-neutral-200 bg-white p-7">
              {/* Stars */}
              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} viewBox="0 0 24 24" className="h-[14px] w-[14px] fill-red">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <p className="mb-5 text-[14px] font-light leading-[1.7] text-neutral-600">{t.quote}</p>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-light text-[12px] font-semibold text-red">
                  {t.initials}
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-ink">{t.name}</p>
                  <p className="text-[12px] font-light text-neutral-400">{t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
