import type { Metadata } from "next";
import { AboutSection } from "@/components/home/about-section";
import { FeatureGrid } from "@/components/home/feature-grid";
import { HeroSection } from "@/components/home/hero-section";
import { ServicesGrid } from "@/components/home/services-grid";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";
import { TestimonialGrid } from "@/components/home/testimonial-grid";
import { WellnessBand } from "@/components/home/wellness-band";

export const metadata: Metadata = {
  title: "Royal Pharmacy - Your Health, Our Commitment",
  description:
    "Expert pharmacists, fast prescription refills, and trusted community care from Royal Pharmacy.",
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <FeatureGrid />
        <ServicesGrid />
        <AboutSection />
        <TestimonialGrid />
        <WellnessBand />
      </main>
      <SiteFooter />
    </>
  );
}
