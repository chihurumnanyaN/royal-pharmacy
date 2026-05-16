import Link from "next/link";
import { SiteHeader } from "@/components/home/site-header";
import { SiteFooter } from "@/components/home/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { services } from "@/lib/services-data";

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        label="What We Offer"
        title="Comprehensive pharmacy services"
        subtitle="Every service is delivered by licensed professionals who take your health personally."
      />

      <section className="px-3 py-20">
        <div className="mx-auto max-w-[1160px]">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="flex gap-[22px] rounded-[14px] border border-neutral-200 bg-white p-8 transition-shadow hover:shadow-[0_6px_24px_rgba(0,0,0,0.07)]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-red-light">
                  <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] fill-none stroke-red" strokeWidth="1.8">
                    {s.icon}
                  </svg>
                </div>
                <div>
                  <h3 className="mb-2 text-[17px] font-semibold text-ink">{s.title}</h3>
                  <p className="text-[14px] font-light leading-[1.65] text-neutral-600">{s.desc}</p>
                </div>
              </Link>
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
