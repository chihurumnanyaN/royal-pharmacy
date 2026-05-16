import { SiteHeader } from "@/components/home/site-header";
import { SiteFooter } from "@/components/home/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { ProductsClient } from "@/components/products/products-client";

export default function ProductsPage() {
  return (
    <>
      <SiteHeader />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
        label="Over-the-Counter"
        title="Health essentials, all in one place"
        subtitle="Browse our selection of OTC medications, vitamins, and wellness products."
      />

      <section className="px-3 py-20">
        <div className="mx-auto max-w-[1160px]">
          <ProductsClient />
        </div>
      </section>

      <CtaBand
        heading="Can't find what you need?"
        body="Our pharmacists can source specialty items, compounds, or hard-to-find medications."
        cta="Ask Our Pharmacist →"
        href="/contact"
        faqs={[
          { question: "How long does it take to source a medication?", answer: "Most specialty items can be sourced within 1-2 business days." },
          { question: "Do you offer compounding services?", answer: "Yes, our experienced pharmacists can compound custom medications tailored to your specific needs." },
          { question: "Can I transfer an existing prescription here?", answer: "Absolutely. We can handle the transfer process for you—just provide us with your current pharmacy's details." }
        ]}
      />
      <SiteFooter />
    </>
  );
}
