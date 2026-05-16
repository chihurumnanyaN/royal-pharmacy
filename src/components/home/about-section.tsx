import Image from "next/image";

const badges = ["NABP Accredited", "HIPAA Compliant", "Open 7 Days"];
const stats = [
  { value: "20+", label: "Years in your community" },
  { value: "50k", label: "Patients served" },
  { value: "4.9★", label: "Average rating" },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-neutral-50 px-3 py-20">
      <div className="mx-auto max-w-[1160px]">
        <div className="grid grid-cols-1 items-center gap-20 lg:grid-cols-2">

          {/* Image */}
          <div className="relative hidden lg:block">
            <div className="absolute -right-3 -top-3 h-[120px] w-[120px] rounded-[14px] bg-red-light" style={{ zIndex: 0 }} />
            <Image
              src="/image-2.jpg"
              alt="Our pharmacist team"
              width={540}
              height={480}
              className="relative h-[480px] w-full rounded-[14px] object-cover"
              style={{ zIndex: 1 }}
            />
          </div>

          {/* Text */}
          <div>
            <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.08em] text-red">About Royal Pharmacy</p>
            <h2 className="mb-4 font-serif text-[clamp(28px,3vw,38px)] font-normal leading-[1.2] text-ink">
              More than a pharmacy — a community partner
            </h2>
            <p className="mb-4 text-[15px] font-light leading-[1.75] text-neutral-600">
              Since 2002, Royal Pharmacy has served thousands of families across the region with personalized care, competitive pricing, and a team that genuinely knows your name.
            </p>
            <p className="mb-6 text-[15px] font-light leading-[1.75] text-neutral-600">
              Our board-certified pharmacists take time to understand your full health picture — not just your prescription — so every interaction moves you toward better health.
            </p>

            {/* Badges */}
            <div className="mb-8 flex flex-wrap gap-3">
              {badges.map((b) => (
                <span key={b} className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-[14px] py-2 text-[12px] font-medium text-neutral-800">
                  <svg viewBox="0 0 24 24" className="h-[14px] w-[14px] fill-none stroke-red" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  {b}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 overflow-hidden rounded-[10px] border border-neutral-200">
              {stats.map((s, i) => (
                <div key={s.value} className={`bg-white px-3 md:px-3 py-7 ${i < stats.length - 1 ? "border-r border-neutral-200" : ""}`}>
                  <p className="font-serif text-[42px] leading-none text-red">{s.value}</p>
                  <p className="mt-1.5 text-[14px] font-light text-neutral-600">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
