export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#contact", label: "Contact" },
] as const;

export const trustPoints = [
  {
    title: "Licensed pharmacists",
    description: "Counseling that is clear, calm, and personal.",
    icon: "shield",
  },
  {
    title: "Fast refill turnaround",
    description: "Most refill requests are confirmed within the hour.",
    icon: "bolt",
  },
  {
    title: "Delivery support",
    description: "Convenient drop-offs for families and older adults.",
    icon: "van",
  },
  {
    title: "Insurance guidance",
    description: "We help reduce confusion at the counter.",
    icon: "wallet",
  },
] as const;

export const serviceCards = [
  {
    title: "Prescription refills",
    description:
      "Quick refill requests, medication synchronization, and pickup reminders that keep treatment on track.",
    image: "/image-2.jpg",
  },
  {
    title: "Medication counseling",
    description:
      "One-on-one support for new prescriptions, dosage questions, side effects, and everyday adherence.",
    image: "/image-5.jpg",
  },
  {
    title: "Wellness essentials",
    description:
      "From blood pressure basics to family health staples, we stock practical products you actually use.",
    image: "/image-6.jpg",
  },
] as const;

export const highlights = [
  { value: "20+", label: "Years serving neighborhood families" },
  { value: "1 hr", label: "Average weekday reply window" },
  { value: "98%", label: "Patients who rate care as excellent" },
] as const;

export const testimonials = [
  {
    quote:
      "They remember my prescriptions, explain changes clearly, and never make me feel rushed.",
    name: "Amara J.",
    detail: "Parent of two",
  },
  {
    quote:
      "Royal Pharmacy helped me sort out an insurance issue in one visit after weeks of confusion elsewhere.",
    name: "Daniel T.",
    detail: "Long-term patient",
  },
  {
    quote:
      "The refill process is simple, and their delivery option has been a huge help for my mother.",
    name: "Miriam O.",
    detail: "Family caregiver",
  },
] as const;
