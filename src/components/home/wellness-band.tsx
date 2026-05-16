import Link from "next/link";

const faqs = [
  { question: "Do you accept my insurance?", answer: "We accept most major insurance plans including Medicare and Medicaid." },
  { question: "How long does a transfer take?", answer: "Usually under 5 minutes. We handle the coordination with your current pharmacy." },
  { question: "Do you offer delivery?", answer: "Yes, we offer free same-day delivery for most prescriptions within our service area." }
];

export function WellnessBand() {
  return (
    <div id="refill" className="bg-red px-3 py-16">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-10 md:flex-row md:items-start">
        <div className="flex-1">
          <h2 className="font-serif text-[32px] font-normal leading-[1.2] text-white">
            Ready to make the switch?
          </h2>
          <p className="mt-2.5 max-w-[440px] text-[15px] font-light text-white/75">
            Transferring your prescriptions to Royal Pharmacy takes less than 5 minutes. We handle everything — you just feel better.
          </p>
          <Link
            href="/refill"
            className="mt-8 inline-block shrink-0 rounded-[6px] bg-white px-6 py-3 text-[15px] font-semibold text-red transition-colors hover:bg-white/90"
          >
            Transfer My Prescriptions →
          </Link>
        </div>

        <div className="flex-1 w-full max-w-[500px]">
          <h3 className="text-white/80 font-medium text-[13px] mb-5 uppercase tracking-wider">Frequently Asked Questions</h3>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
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
      </div>
    </div>
  );
}
