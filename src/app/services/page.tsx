import { SiteHeader } from "@/components/home/site-header";
import { SiteFooter } from "@/components/home/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { CtaBand } from "@/components/ui/cta-band";

const services = [
  {
    title: "Prescription Refills",
    desc: "Refill online, by phone, or in-store. We offer auto-refill programs and 90-day supplies for maintenance medications. Most refills are ready within 2 hours.",
    icon: <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0011.5 2c-1.52 0-2.9.57-3.95 1.5M3 6v4c4 0 7.4 1.5 9.5 4M21 18c0 2.21-1.79 4-4 4a4 4 0 01-4-4c0-2.21 3.58-6 4-6s4 3.79 4 6z" />,
  },
  {
    title: "Medication Counseling",
    desc: "One-on-one consultations with licensed pharmacists. We review your full medication list, identify potential interactions, and answer every question you have.",
    icon: <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" /></>,
  },
  {
    title: "Vaccinations & Immunizations",
    desc: "Walk-in flu, COVID, shingles, pneumonia, Tdap, and travel vaccines. Most covered by insurance with no appointment required.",
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  },
  {
    title: "Medication Synchronization",
    desc: "Align all your prescriptions to a single monthly pickup date. Fewer trips, fewer missed doses, better health outcomes — all coordinated by our team.",
    icon: <><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>,
  },
  {
    title: "Free Same-Day Delivery",
    desc: "Order by 2pm and receive your medication the same day, free of charge. Available within 15 miles of our location.",
    icon: <><rect x="1" y="3" width="15" height="13" rx="2" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></>,
  },
  {
    title: "Compounding Pharmacy",
    desc: "Custom-formulated medications for unique dosing needs, allergies, or pediatric patients. Our compounding pharmacists work directly with your physician.",
    icon: <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />,
  },
  {
    title: "Chronic Disease Management",
    desc: "Structured programs for diabetes, hypertension, asthma, and more. Regular pharmacist check-ins to keep you on track and feeling your best.",
    icon: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
  },
  {
    title: "Medication Therapy Management",
    desc: "Comprehensive medication reviews billed through Medicare Part D. Optimize your drug regimen, reduce costs, and improve outcomes.",
    icon: <><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></>,
  },
];

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <PageHero
        breadcrumb="Services"
        label="What We Offer"
        title="Comprehensive pharmacy services"
        subtitle="Every service is delivered by licensed professionals who take your health personally."
      />

      <section className="px-8 py-20">
        <div className="mx-auto max-w-[1160px]">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {services.map((s) => (
              <div
                key={s.title}
                className="flex gap-[22px] rounded-[14px] border border-neutral-200 bg-white p-8 transition-shadow hover:shadow-[0_6px_24px_rgba(0,0,0,0.07)]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-red-light">
                  <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] stroke-red fill-none" strokeWidth="1.8">
                    {s.icon}
                  </svg>
                </div>
                <div>
                  <h3 className="mb-2 text-[17px] font-semibold text-ink">{s.title}</h3>
                  <p className="text-[14px] font-light leading-[1.65] text-neutral-600">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Have questions about a service?"
        body="Our pharmacists are available 7 days a week to answer questions and guide you."
        cta="Contact Our Team →"
        href="/contact"
      />
      <SiteFooter />
    </>
  );
}
