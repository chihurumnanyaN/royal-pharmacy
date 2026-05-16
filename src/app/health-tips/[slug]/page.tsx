import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { tips } from "@/lib/health-tips-data";
import { SiteHeader } from "@/components/home/site-header";
import { SiteFooter } from "@/components/home/site-footer";
import { CtaBand } from "@/components/ui/cta-band";

// Generates the static paths at build time
export function generateStaticParams() {
  return tips.map((tip) => ({
    slug: tip.slug,
  }));
}

// Simple markdown parser for our static data
function renderContent(content: string) {
  const html = content
    .replace(/### (.*)/g, '<h3 class="text-[22px] font-serif font-medium text-ink mt-8 mb-4">$1</h3>')
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-ink">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em class="italic text-neutral-700">$1</em>')
    .split('\n\n')
    .filter(p => p.trim().length > 0)
    .map(paragraph => `<p class="mb-5 text-[16px] font-light leading-[1.75] text-neutral-600">${paragraph.trim()}</p>`)
    .join('');
    
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

export default async function HealthTipPage({ params }: { params: Promise<{ slug: string }> }) {
  // Await the params (required in Next.js >= 15)
  const resolvedParams = await params;
  const tip = tips.find((t) => t.slug === resolvedParams.slug);

  if (!tip) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      
      <article className="min-h-screen bg-neutral-50 pb-20 pt-10">
        <div className="mx-auto max-w-[800px] px-3">
          
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap items-center gap-1.5 text-[13px]">
            <Link href="/" className="text-neutral-400 transition-colors hover:text-ink">Home</Link>
            <span className="text-neutral-300">›</span>
            <Link href="/health-tips" className="text-neutral-400 transition-colors hover:text-ink">Health Tips</Link>
            <span className="text-neutral-300">›</span>
            <span className="text-neutral-800">{tip.title}</span>
          </nav>

          {/* Header */}
          <header className="mb-12">
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-red">{tip.category}</p>
            <h1 className="mb-6 font-serif text-[clamp(32px,4vw,48px)] font-normal leading-[1.15] text-ink">
              {tip.title}
            </h1>
            <div className="flex items-center gap-4 text-[14px] text-neutral-500">
              <span className="font-medium text-neutral-700">By {tip.author}</span>
              <span className="h-1 w-1 rounded-full bg-neutral-300"></span>
              <span>{tip.readTime}</span>
            </div>
          </header>

          {/* Hero Image */}
          {tip.img ? (
            <div className="relative mb-14 h-[400px] w-full overflow-hidden rounded-[16px] shadow-sm">
              <Image src={tip.img} alt={tip.title} fill className="object-cover" priority />
            </div>
          ) : (
             <div className="relative mb-14 flex h-[300px] w-full items-center justify-center overflow-hidden rounded-[16px] bg-red-light shadow-sm">
                <svg viewBox="0 0 64 64" className="h-20 w-20 fill-none stroke-red opacity-30" strokeWidth="1.2">
                  <circle cx="32" cy="32" r="20" />
                  <path d="M32 22v10l6 6" />
                </svg>
             </div>
          )}

          {/* Content */}
          <div className="mx-auto max-w-[680px]">
             {renderContent(tip.content)}
          </div>

        </div>
      </article>

      <CtaBand
        heading="Have questions about your health?"
        body="Our pharmacists are always available to provide guidance, review your medications, or answer any questions."
        cta="Contact a Pharmacist →"
        href="/contact"
      />

      <SiteFooter />
    </>
  );
}
