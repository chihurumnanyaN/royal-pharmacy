import Link from "next/link";

interface FaqItem {
  question: string;
  answer: string;
}

interface CtaBandProps {
  heading: string;
  body: string;
  cta: string;
  href: string;
  faqs?: FaqItem[];
}

export function CtaBand({ heading, body, cta, href, faqs }: CtaBandProps) {
  return (
    <div className="bg-red px-3 py-16">
      <div className={`mx-auto flex max-w-[1160px] flex-col gap-10 ${faqs && faqs.length > 0 ? 'md:flex-row md:items-start' : 'sm:flex-row items-center justify-between'}`}>
        <div className={faqs && faqs.length > 0 ? "flex-1" : ""}>
          <h2 className="font-serif text-[32px] font-normal leading-[1.2] text-white">{heading}</h2>
          <p className="mt-2.5 max-w-[440px] text-[15px] font-light text-white/75">{body}</p>
          {faqs && faqs.length > 0 && (
            <Link
              href={href}
              className="mt-8 inline-block shrink-0 rounded-[6px] bg-white px-6 py-3 text-[15px] font-semibold text-red transition-colors hover:bg-white/90"
            >
              {cta}
            </Link>
          )}
        </div>

        {(!faqs || faqs.length === 0) && (
          <Link
            href={href}
            className="shrink-0 rounded-[6px] bg-white px-6 py-3 text-[15px] font-semibold text-red transition-colors hover:bg-white/90"
          >
            {cta}
          </Link>
        )}

        {faqs && faqs.length > 0 && (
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
        )}
      </div>
    </div>
  );
}
