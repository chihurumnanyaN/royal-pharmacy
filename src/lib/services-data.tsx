import { ReactNode } from "react";

export interface Service {
  slug: string;
  title: string;
  tagline: string;
  desc: string;
  details: string[];
  icon: ReactNode;
}

export const services: Service[] = [
  {
    slug: "prescription-refills",
    title: "Prescription Refills",
    tagline: "Fast, flexible refills — online, by phone, or in-store.",
    desc: "Refill online, by phone, or in-store. We offer auto-refill programs and 90-day supplies for maintenance medications. Most refills are ready within 2 hours.",
    details: [
      "Auto-refill enrollment available for long-term medications",
      "90-day supply options to reduce pharmacy trips",
      "Most refills ready within 2 hours",
      "Home delivery available same day if ordered by 2pm",
      "Transfer from any pharmacy in minutes",
    ],
    icon: <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0011.5 2c-1.52 0-2.9.57-3.95 1.5M3 6v4c4 0 7.4 1.5 9.5 4M21 18c0 2.21-1.79 4-4 4a4 4 0 01-4-4c0-2.21 3.58-6 4-6s4 3.79 4 6z" />,
  },
  {
    slug: "medication-counseling",
    title: "Medication Counseling",
    tagline: "One-on-one time with a licensed pharmacist, no rush.",
    desc: "One-on-one consultations with licensed pharmacists. We review your full medication list, identify potential interactions, and answer every question you have.",
    details: [
      "Full medication list review at every consultation",
      "Drug interaction screening and safety checks",
      "Dosage guidance and administration tips",
      "Side effect management strategies",
      "Available in-store and by phone",
    ],
    icon: <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" /></>,
  },
  {
    slug: "vaccinations",
    title: "Vaccinations & Immunizations",
    tagline: "Walk-in vaccines for the whole family — no appointment needed.",
    desc: "Walk-in flu, COVID, shingles, pneumonia, Tdap, and travel vaccines. Most covered by insurance with no appointment required.",
    details: [
      "Flu, COVID-19, shingles, pneumonia, and Tdap vaccines",
      "Travel immunization packages",
      "Most vaccines covered by insurance",
      "Walk-in welcome — no appointment needed for most vaccines",
      "Private consultation room available",
    ],
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  },
  {
    slug: "medication-synchronization",
    title: "Medication Synchronization",
    tagline: "All your prescriptions aligned to one pickup date.",
    desc: "Align all your prescriptions to a single monthly pickup date. Fewer trips, fewer missed doses, better health outcomes — all coordinated by our team.",
    details: [
      "All prescriptions synced to one monthly pickup",
      "Proactive refill reminders before your pickup date",
      "Reduces missed doses and pharmacy trips",
      "Free enrollment — we handle the coordination",
      "Compatible with most insurance plans",
    ],
    icon: <><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>,
  },
  {
    slug: "same-day-delivery",
    title: "Free Same-Day Delivery",
    tagline: "Order by 2pm, receive your medication today.",
    desc: "Order by 2pm and receive your medication the same day, free of charge. Available within 15 miles of our location.",
    details: [
      "Free delivery on all prescription orders",
      "Order by 2pm for same-day delivery",
      "Available within 15 miles of our location",
      "Real-time delivery tracking",
      "Contactless drop-off available",
    ],
    icon: <><rect x="1" y="3" width="15" height="13" rx="2" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></>,
  },
  {
    slug: "compounding",
    title: "Compounding Pharmacy",
    tagline: "Custom medications formulated for your exact needs.",
    desc: "Custom-formulated medications for unique dosing needs, allergies, or pediatric patients. Our compounding pharmacists work directly with your physician.",
    details: [
      "Custom dosage strengths not available commercially",
      "Allergen-free formulations on request",
      "Pediatric flavored medications",
      "Topical, oral, and other delivery forms",
      "Direct coordination with your prescribing physician",
    ],
    icon: <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />,
  },
  {
    slug: "chronic-disease-management",
    title: "Chronic Disease Management",
    tagline: "Structured support for diabetes, hypertension, asthma, and more.",
    desc: "Structured programs for diabetes, hypertension, asthma, and more. Regular pharmacist check-ins to keep you on track and feeling your best.",
    details: [
      "Dedicated programs for diabetes, hypertension, and asthma",
      "Regular pharmacist check-in appointments",
      "Medication adherence monitoring",
      "Lifestyle and diet guidance alongside medication",
      "Coordination with your care team",
    ],
    icon: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
  },
  {
    slug: "medication-therapy-management",
    title: "Medication Therapy Management",
    tagline: "Comprehensive medication reviews billed through Medicare Part D.",
    desc: "Comprehensive medication reviews billed through Medicare Part D. Optimize your drug regimen, reduce costs, and improve outcomes.",
    details: [
      "Covered under Medicare Part D at no cost to eligible patients",
      "Full medication therapy review with a pharmacist",
      "Personalized medication action plan",
      "Identifies cost-saving generic alternatives",
      "Reduces risk of adverse drug events",
    ],
    icon: <><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></>,
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
