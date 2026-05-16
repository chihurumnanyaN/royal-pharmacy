import { SiteHeader } from "@/components/home/site-header";
import { SiteFooter } from "@/components/home/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { FaEnvelope, FaFax, FaLock, FaPhoneAlt } from "react-icons/fa";

const inputCls =
  "w-full rounded-[6px] border border-neutral-200 bg-white px-[14px] py-[11px] text-[15px] text-ink outline-none transition-colors focus:border-red placeholder:text-neutral-400 placeholder:font-light";
const labelCls = "mb-[7px] block text-[13px] font-medium text-neutral-800";

const steps = [
  { n: 1, label: "Prescription Info", active: true },
  { n: 2, label: "Delivery or Pickup", active: false },
  { n: 3, label: "Review & Submit", active: false },
];

export default function RefillPage() {
  return (
    <>
      <SiteHeader />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Refill Prescription" }]}
        label="Quick & Secure"
        title="Refill your prescription"
        subtitle="Takes under 2 minutes. HIPAA-secure. Ready for pickup or delivery."
      />

      <section className="bg-neutral-50 px-3 py-20">
        <div className="mx-auto max-w-[1160px]">
          <div className="mx-auto max-w-[640px]">

            {/* Step indicator */}
            <div className="mb-12 flex items-center">
              {steps.map((s, i) => (
                <div key={s.n} className="flex flex-1 items-center">
                  <div className="flex items-center gap-2.5">
                    <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold ${s.active
                      ? "border-2 border-red bg-red-light text-red"
                      : "bg-neutral-200 text-neutral-600"
                      }`}>
                      {s.n}
                    </div>
                    <span className={`text-[13px] font-medium ${s.active ? "text-ink" : "text-neutral-600"}`}>
                      {s.label}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="mx-3 h-px flex-1 bg-neutral-200" />
                  )}
                </div>
              ))}
            </div>

            {/* Form card */}
            <div className="rounded-[14px] border border-neutral-200 bg-white p-4 py-6 md:p-9">
              <h3 className="mb-1.5 text-[19px] font-semibold text-ink">Prescription information</h3>
              <p className="mb-7 text-[14px] font-light text-neutral-600">
                Enter your Rx number from the label on your medication bottle, or fill in the details below.
              </p>

              <div className="mb-5">
                <label className={labelCls}>Rx Number (from bottle label)</label>
                <input className={inputCls} type="text" placeholder="e.g. RX-1234567" />
              </div>

              {/* Divider */}
              <div className="relative my-5 text-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-neutral-200" />
                </div>
                <span className="relative bg-white px-3 text-[13px] text-neutral-400">or enter manually</span>
              </div>

              <div className="mb-5">
                <label className={labelCls}>Patient full name</label>
                <input className={inputCls} type="text" placeholder="As it appears on the prescription" />
              </div>
              <div className="mb-5 grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Date of birth</label>
                  <input className={inputCls} type="date" />
                </div>
                <div>
                  <label className={labelCls}>Phone number</label>
                  <input className={inputCls} type="tel" placeholder="(203) 725-3972" />
                </div>
              </div>
              <div className="mb-5">
                <label className={labelCls}>Medication name</label>
                <input className={inputCls} type="text" placeholder="e.g. Lisinopril 10mg" />
              </div>
              <div className="mb-5 grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Prescribing doctor</label>
                  <input className={inputCls} type="text" placeholder="Dr. Smith" />
                </div>
                <div>
                  <label className={labelCls}>Insurance provider</label>
                  <input className={inputCls} type="text" placeholder="Blue Cross, Medicare…" />
                </div>
              </div>
              <div className="mb-5">
                <label className={labelCls}>Special instructions (optional)</label>
                <input className={inputCls} type="text" placeholder="e.g. generic preferred, urgent refill" />
              </div>

              <div className="flex justify-end">
                <button className="rounded-[6px] bg-red px-3 py-3 text-[15px] font-medium text-white transition-colors hover:bg-red-dark">
                  Continue →
                </button>
              </div>

              <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[12px] font-light leading-[1.6] text-neutral-400">
                <FaLock className="md:text-[10px] text-lg text-green-500 w-5" /> Your information is encrypted and HIPAA-protected. We will never share your health data.
              </p>
            </div>

            {/* Alternate methods */}
            <div className="mt-7 rounded-[10px] border border-neutral-200 bg-white p-6">
              <p className="mb-3 text-[13px] font-semibold text-ink">Prefer another method?</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: FaPhoneAlt, title: "Call Us", sub: "(203) 725-3972" },
                  { icon: FaEnvelope, title: "Email", sub: "info@royalelitehomecare.com" },
                  { icon: FaFax, title: "Doctor Fax", sub: "(203) 527-6784" },
                ].map((m) => (
                  <div key={m.title} className="flex flex-col items-center rounded-[8px] border border-neutral-200 p-4 text-center">
                    <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-neutral-50 text-neutral-600">
                      <m.icon className="md:text-lg  text-red-700" />
                    </div>
                    <p className="mb-0.5 text-[12px] font-semibold text-ink">{m.title}</p>
                    <p className="text-[11px] font-light text-neutral-600">{m.sub}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
