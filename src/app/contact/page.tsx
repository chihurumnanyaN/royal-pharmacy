import { SiteHeader } from "@/components/home/site-header";
import { SiteFooter } from "@/components/home/site-footer";
import { PageHero } from "@/components/ui/page-hero";

const field =
    "w-full rounded-md border border-neutral-200 bg-white px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors focus:border-red placeholder:text-neutral-400 placeholder:font-light";
const label = "mb-1.5 block text-[13px] font-medium text-neutral-800";

const contactFaqs = [
    {
        question: "How do I transfer my prescription to Royal Pharmacy?",
        answer: "Transferring is simple! You can fill out our online transfer form, call us at (203) 725-3972, or bring in your current prescription bottle. We'll contact your previous pharmacy and handle the rest. The process usually takes less than 5 minutes of your time."
    },
    {
        question: "Do you offer delivery services?",
        answer: "Yes, we offer free same-day delivery for most prescriptions within a 10-mile radius of our Waterbury location. For deliveries outside this area, nominal shipping fees may apply. Contact our team to verify if your address is within our free delivery zone."
    },
    {
        question: "What insurance plans do you accept?",
        answer: "We accept all major insurance plans, including Medicare Part D, Medicaid, BlueCross BlueShield, Aetna, Cigna, and UnitedHealthcare. If you're unsure about your specific plan, please call us and we'll be happy to verify your coverage."
    },
    {
        question: "Can I get my vaccinations at Royal Pharmacy?",
        answer: "Absolutely. We offer a full range of immunizations including Flu, COVID-19, Shingles, Pneumonia, and Travel vaccines. Walk-ins are welcome for most vaccines, but you can also schedule an appointment to minimize wait times."
    },
    {
        question: "What do I do if I need a refill outside of regular business hours?",
        answer: "We have a pharmacist on-call 24/7 for urgent medication needs. You can call our main line at (203) 725-3972 and follow the prompts to reach the on-call pharmacist. For routine refills, you can use our online portal or automated phone system at any time."
    },
    {
        question: "Do you offer compounding services?",
        answer: "Yes, our specialized compounding lab can prepare custom medications tailored to your unique needs, including liquid formulations for children or pets, specific dosages not commercially available, and allergy-friendly formulations."
    }
];

export default function ContactPage() {
    return (
        <>
            <SiteHeader />

            <PageHero
                crumbs={[
                    { label: "Home", href: "/" },
                    { label: "Contact" }
                ]}
                label="Get In Touch"
                title="We're here to help"
                subtitle="Call, visit, or send us a message. Our team responds within one business hour."
            />

            <section className="bg-white px-3 py-20">
                <div className="mx-auto max-w-[1160px]">
                    <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.4fr]">

                        {/* ── Left: contact info ── */}
                        <div>
                            <h3 className="mb-6 text-[16px] font-semibold text-ink">Visit or call us</h3>

                            {[
                                {
                                    label: "Location",
                                    text: "1420B Meriden Rd., Waterbury, CT 06705\nFree parking available",
                                    icon: (
                                        <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-none stroke-red" strokeWidth="1.8">
                                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                                            <circle cx="12" cy="10" r="3" />
                                        </svg>
                                    ),
                                },
                                {
                                    label: "Phone",
                                    text: "(203) 725-3972\nFax: (203) 527-6784",
                                    icon: (
                                        <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-none stroke-red" strokeWidth="1.8">
                                            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.5 11.74 19.79 19.79 0 01.44 3.1 2 2 0 012.42 1h3a2 2 0 012 1.72c.13 1 .35 1.97.67 2.91a2 2 0 01-.45 2.11L6.09 8.91A16 16 0 0013 15.79l1.17-1.17a2 2 0 012.11-.45c.94.32 1.91.54 2.91.67A2 2 0 0122 16.92z" />
                                        </svg>
                                    ),
                                },
                                {
                                    label: "Email",
                                    text: "info@royalelitehomecare.com\nReplies within 1 business hour",
                                    icon: (
                                        <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-none stroke-red" strokeWidth="1.8">
                                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                            <polyline points="22,6 12,13 2,6" />
                                        </svg>
                                    ),
                                },
                                {
                                    label: "Hours",
                                    text: "Mon–Fri: 8am – 8pm\nSaturday: 9am – 6pm\nSunday: 10am – 4pm",
                                    icon: (
                                        <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-none stroke-red" strokeWidth="1.8">
                                            <rect x="3" y="4" width="18" height="18" rx="2" />
                                            <line x1="16" y1="2" x2="16" y2="6" />
                                            <line x1="8" y1="2" x2="8" y2="6" />
                                            <line x1="3" y1="10" x2="21" y2="10" />
                                        </svg>
                                    ),
                                },
                            ].map((row) => (
                                <div key={row.label} className="mb-5 flex gap-3.5">
                                    <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-lg bg-red-light">
                                        {row.icon}
                                    </div>
                                    <div>
                                        <p className="mb-0.5 text-[14px] font-semibold text-ink">{row.label}</p>
                                        <p className="whitespace-pre-line text-[13px] font-light leading-[1.6] text-neutral-600">
                                            {row.text}
                                        </p>
                                    </div>
                                </div>
                            ))}

                            {/* Map */}
                            <div className="mt-7 h-[200px] overflow-hidden rounded-[10px] border border-neutral-200">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3463.2!2d-95.3698!3d29.7604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDQ1JzM3LjQiTiA5NcKwMjInMTEuMyJX!5e0!3m2!1sen!2sus!4v1234567890"
                                    className="h-full w-full border-0"
                                    allowFullScreen
                                    loading="lazy"
                                    title="Royal Pharmacy location"
                                />
                            </div>
                        </div>

                        {/* ── Right: message form ── */}
                        <div className="rounded-[14px] border border-neutral-200 bg-white p-9">
                            <h3 className="mb-1.5 text-[19px] font-semibold text-ink">Send us a message</h3>
                            <p className="mb-7 text-[14px] font-light text-neutral-600">
                                We&apos;ll respond within one business hour during open hours.
                            </p>

                            <div className="mb-5 grid grid-cols-2 gap-4">
                                <div>
                                    <label className={label}>First name</label>
                                    <input className={field} type="text" placeholder="Margaret" />
                                </div>
                                <div>
                                    <label className={label}>Last name</label>
                                    <input className={field} type="text" placeholder="Reynolds" />
                                </div>
                            </div>

                            <div className="mb-5">
                                <label className={label}>Email address</label>
                                <input className={field} type="email" placeholder="you@email.com" />
                            </div>

                            <div className="mb-5">
                                <label className={label}>Phone (optional)</label>
                                <input className={field} type="tel" placeholder="(203) 725-3972" />
                            </div>

                            <div className="mb-5">
                                <label className={label}>Subject</label>
                                <select className={field}>
                                    <option>General inquiry</option>
                                    <option>Prescription question</option>
                                    <option>Insurance issue</option>
                                    <option>Medication counseling</option>
                                    <option>Delivery question</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div className="mb-5">
                                <label className={label}>Message</label>
                                <textarea
                                    className={`${field} min-h-[120px] resize-y`}
                                    placeholder="How can we help you today?"
                                />
                            </div>

                            <button className="w-full rounded-md bg-red py-3 text-[15px] font-medium text-white transition-colors hover:bg-red-dark">
                                Send Message
                            </button>
                        </div>

                    </div>
                </div>
            </section>

            {/* ── FAQ Section ── */}
            <section className="bg-red px-3 py-24 text-white">
                <div className="mx-auto max-w-[800px]">
                    <div className="mb-12 text-center">
                        <h2 className="mb-3 font-serif text-[32px] font-normal leading-[1.2] text-white">Frequently Asked Questions</h2>
                        <p className="text-[15px] font-light text-white/75">Find quick answers to common questions about our services.</p>
                    </div>

                    <div className="space-y-4">
                        {contactFaqs.map((faq, i) => (
                            <details key={i} className="group border-b border-white/20 pb-4 [&_summary::-webkit-details-marker]:hidden">
                                <summary className="flex cursor-pointer items-center justify-between text-[15px] font-medium text-white hover:text-white/90 transition-colors">
                                    {faq.question}
                                    <span className="ml-4 transition-transform group-open:rotate-45 text-white/70">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14" /></svg>
                                    </span>
                                </summary>
                                <p className="mt-3 text-[14px] font-light leading-relaxed text-white/75 pr-6">
                                    {faq.answer}
                                </p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <SiteFooter />
        </>
    );
}
