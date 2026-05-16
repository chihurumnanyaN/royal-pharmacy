import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteHeader } from "@/components/home/site-header";
import { SiteFooter } from "@/components/home/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { services, getService } from "@/lib/services-data";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: `${service.title} — Royal Pharmacy`,
    description: service.desc,
  };
}

export default async function ServiceDetailPage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <SiteHeader />

      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        label="Our Services"
        title={service.title}
        subtitle={service.tagline}
      />

      {/* Content */}
      <section className="bg-white px-3 py-20">
        <div className="mx-auto max-w-[1160px]">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1fr]">

            {/* Left */}
            <div>
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-[12px] bg-red-light">
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-red" strokeWidth="1.8">
                  {service.icon}
                </svg>
              </div>
              <h2 className="mb-4 font-serif text-[28px] font-normal leading-[1.2] text-ink">
                About this service
              </h2>
              <p className="text-[16px] font-light leading-[1.75] text-neutral-600">
                {service.desc}
              </p>
            </div>

            {/* Right — details */}
            <div className="rounded-[14px] border border-neutral-200 bg-neutral-50 p-8">
              <h3 className="mb-5 text-[17px] font-semibold text-ink">What&apos;s included</h3>
              <ul className="space-y-3">
                {service.details.map((d) => (
                  <li key={d} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-light">
                      <svg viewBox="0 0 24 24" className="h-3 w-3 fill-none stroke-red" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span className="text-[15px] font-light leading-[1.6] text-neutral-700">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Back link */}
          <div className="mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[14px] font-medium text-red hover:opacity-75"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-red" strokeWidth="2">
                <path d="M19 12H5M12 5l-7 7 7 7" />
              </svg>
              Back to all services
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Ready to get started?"
        body="Our pharmacists are available 7 days a week. Stop in, call, or send us a message."
        cta="Contact Our Team →"
        href="/contact"
      />
      <SiteFooter />
    </>
  );
}
