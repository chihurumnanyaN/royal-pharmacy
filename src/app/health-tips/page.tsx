import Image from "next/image";
import { SiteHeader } from "@/components/home/site-header";
import { SiteFooter } from "@/components/home/site-footer";
import { PageHero } from "@/components/ui/page-hero";

const tips = [
  {
    category: "Medication Safety",
    title: "5 Common Medication Mistakes (and How to Avoid Them)",
    desc: "From skipping doses to mixing the wrong supplements, our pharmacists break down the most common errors patients make — and easy fixes.",
    author: "Dr. A. Williams, PharmD",
    readTime: "5 min read",
    img: "/image-3.webp",
  },
  {
    category: "Vitamins",
    title: "What to Look for When Buying Supplements",
    desc: "Not all supplements are created equal. Learn how to read labels, spot red flags, and choose products that are actually third-party tested.",
    author: "Sarah Chen, PharmD",
    readTime: "4 min read",
    img: null,
  },
  {
    category: "Diabetes",
    title: "Managing Blood Sugar: What Your Pharmacist Wants You to Know",
    desc: "Diet, exercise, and medication work together. Our pharmacists outline an evidence-based daily routine for better glucose control.",
    author: "Sarah Chen, PharmD",
    readTime: "7 min read",
    img: null,
  },
  {
    category: "Seasonal Health",
    title: "Your Flu Season Prep Guide: Vaccines, Vitamins & What Actually Works",
    desc: "Flu season preparation goes beyond the shot. Learn which supplements are evidence-backed and which are just hype.",
    author: "Marcus L., PharmD",
    readTime: "6 min read",
    img: null,
  },
  {
    category: "Heart Health",
    title: "Understanding Your Blood Pressure Medications",
    desc: "ACE inhibitors, beta-blockers, diuretics — your pharmacist explains what each class does, side effects to watch for, and tips for consistency.",
    author: "Dr. A. Williams, PharmD",
    readTime: "8 min read",
    img: null,
  },
  {
    category: "Sleep",
    title: "Sleep Aids: OTC vs. Prescription — Which Is Right for You?",
    desc: "Melatonin, diphenhydramine, trazodone — our pharmacists compare options and give honest guidance on what works for insomnia.",
    author: "Sarah Chen, PharmD",
    readTime: "5 min read",
    img: null,
  },
  {
    category: "Nutrition",
    title: "The Only 4 Supplements Most Adults Actually Need",
    desc: "The supplement aisle is overwhelming. Our pharmacist cuts through the noise and identifies the four with the strongest evidence.",
    author: "Marcus L., PharmD",
    readTime: "4 min read",
    img: null,
  },
];

export default function HealthTipsPage() {
  return (
    <>
      <SiteHeader />
      <PageHero
        breadcrumb="Health Tips"
        label="Pharmacist-Written"
        title="Health tips from our team"
        subtitle="Practical, trustworthy advice written by our licensed pharmacists to help you live better."
      />

      <section className="px-8 py-20">
        <div className="mx-auto max-w-[1160px]">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tips.map((t) => (
              <article
                key={t.title}
                className="overflow-hidden rounded-[14px] border border-neutral-200 bg-white transition-shadow hover:shadow-[0_8px_28px_rgba(0,0,0,0.09)]"
              >
                {t.img ? (
                  <div className="relative h-[180px] w-full">
                    <Image src={t.img} alt={t.title} fill className="object-cover" />
                  </div>
                ) : (
                  <div className="flex h-[180px] items-center justify-center bg-red-light">
                    <svg viewBox="0 0 64 64" className="h-12 w-12 fill-none stroke-red opacity-50" strokeWidth="1.2">
                      <circle cx="32" cy="32" r="20" />
                      <path d="M32 22v10l6 6" />
                    </svg>
                  </div>
                )}
                <div className="p-[22px]">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-red">
                    {t.category}
                  </p>
                  <h3 className="mb-2 text-[16px] font-semibold leading-[1.35] text-ink">{t.title}</h3>
                  <p className="mb-4 text-[13px] font-light leading-[1.65] text-neutral-600">{t.desc}</p>
                  <div className="flex gap-3 text-[12px] text-neutral-400">
                    <span>By {t.author}</span>
                    <span>{t.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
