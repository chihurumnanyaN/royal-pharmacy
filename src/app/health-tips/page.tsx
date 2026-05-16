import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/home/site-header";
import { SiteFooter } from "@/components/home/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { tips } from "@/lib/health-tips-data";

export default function HealthTipsPage() {
  return (
    <>
      <SiteHeader />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Health Tips" }]}
        label="Pharmacist-Written"
        title="Health tips from our team"
        subtitle="Practical, trustworthy advice written by our licensed pharmacists to help you live better."
      />

      <section className="px-3 py-20">
        <div className="mx-auto max-w-[1160px]">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tips.map((t) => (
              <Link href={`/health-tips/${t.slug}`} key={t.slug} className="group block h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-[14px] border border-neutral-200 bg-white transition-all hover:border-red/30 hover:shadow-[0_8px_28px_rgba(0,0,0,0.06)]">
                  {t.img ? (
                    <div className="relative h-[180px] w-full shrink-0 overflow-hidden">
                      <Image src={t.img} alt={t.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                  ) : (
                    <div className="flex h-[180px] w-full shrink-0 items-center justify-center bg-red-light transition-colors group-hover:bg-red/10">
                      <svg viewBox="0 0 64 64" className="h-12 w-12 fill-none stroke-red opacity-50 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-70" strokeWidth="1.2">
                        <circle cx="32" cy="32" r="20" />
                        <path d="M32 22v10l6 6" />
                      </svg>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-[22px]">
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-red">
                      {t.category}
                    </p>
                    <h3 className="mb-2 text-[16px] font-semibold leading-[1.35] text-ink transition-colors group-hover:text-red">{t.title}</h3>
                    <p className="mb-4 flex-1 text-[13px] font-light leading-[1.65] text-neutral-600">{t.desc}</p>
                    <div className="flex gap-3 text-[12px] text-neutral-400">
                      <span>By {t.author}</span>
                      <span>{t.readTime}</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
