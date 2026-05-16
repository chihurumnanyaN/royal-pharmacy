import Image from "next/image";
import Link from "next/link";

const services = [
  {
    image: "/image-3.webp",
    alt: "Prescription Refills",
    tag: "Prescriptions",
    title: "Prescription Refills",
    text: "Refill your prescriptions online, by phone, or in-store. Auto-refills and home delivery available for long-term medications.",
    cta: "Refill now",
    href: "/refill",
  },
  {
    image: "/image-4.jpg",
    alt: "Medication Counseling",
    tag: "Counseling",
    title: "Medication Counseling",
    text: "Speak directly with a licensed pharmacist about drug interactions, dosage questions, and managing your medications safely.",
    cta: "Book a consultation",
    href: "/contact",
  },
  {
    image: "/image-5.jpg",
    alt: "Vaccinations",
    tag: "Immunizations",
    title: "Vaccinations & Immunizations",
    text: "Walk-in flu shots, COVID boosters, shingles, pneumonia, and travel vaccines — no appointment needed for most vaccines.",
    cta: "See all vaccines",
    href: "/services",
  },
] as const;

export function ServicesGrid() {
  return (
    <section id="services" className="bg-white px-3 py-20">
      <div className="mx-auto max-w-[1160px]">
        {/* Header */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.08em] text-red">What We Offer</p>
            <h2 className="mb-3 font-serif text-[clamp(28px,3vw,38px)] font-normal leading-[1.2] text-ink">Services built around you</h2>
            <p className="max-w-[520px] text-[16px] font-light leading-[1.65] text-neutral-600">
              From prescription refills to immunizations, we make quality healthcare accessible.
            </p>
          </div>
          <Link href="/services" className="shrink-0 rounded-[6px] border border-neutral-200 px-[18px] py-[9px] text-[14px] font-medium text-neutral-800 transition-colors hover:border-neutral-400 hover:bg-neutral-50">
            View All Services
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="overflow-hidden rounded-[14px] border border-neutral-200 bg-white transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(0,0,0,0.09)]">
              <Image src={s.image} alt={s.alt} width={360} height={190} className="h-[190px] w-full object-cover" />
              <div className="p-6">
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-red">{s.tag}</p>
                <h3 className="mb-2 text-[17px] font-semibold text-ink">{s.title}</h3>
                <p className="mb-4 text-[14px] font-light leading-[1.6] text-neutral-600">{s.text}</p>
                <Link href={s.href} className="inline-flex items-center gap-1.5 text-[14px] font-medium text-red">
                  {s.cta}
                  <svg viewBox="0 0 24 24" className="h-[15px] w-[15px] fill-none stroke-red transition-transform group-hover:translate-x-1" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
