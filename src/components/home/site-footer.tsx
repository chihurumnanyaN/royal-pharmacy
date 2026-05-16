import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-ink px-3 pt-16">
      <div className="mx-auto max-w-[1160px]">
        {/* Top grid */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/[0.08] pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="mb-[14px] flex items-center gap-2 text-[17px] font-semibold text-white">
              <span className="flex h-[26px] w-[26px] items-center justify-center rounded-[6px] bg-red">
                <svg viewBox="0 0 14 14" className="h-[14px] w-[14px] fill-white">
                  <path d="M7 1v12M1 7h12" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </span>
              Royal <span className="text-red">Pharmacy</span>
            </Link>
            <p className="max-w-[220px] text-[13px] font-light leading-[1.7] text-white/45">
              A trusted neighborhood pharmacy serving the community with expert care and a personal touch since 2002.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-white/40">Services</h4>
            <ul className="space-y-[10px]">
              {[
                { href: "/refill",   label: "Refill Prescription" },
                { href: "/services", label: "Medication Counseling" },
                { href: "/services", label: "Vaccinations" },
                { href: "/services", label: "Compounding" },
                { href: "/services", label: "Medication Sync" },
              ].map(({ href, label }) => (
                <li key={label}>
                  <Link href={href} className="text-[13px] font-light !text-white/55 transition-colors hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-white/40">Company</h4>
            <ul className="space-y-[10px]">
              {[
                { href: "/",            label: "About Us" },
                { href: "/health-tips", label: "Health Tips" },
                { href: "/contact",     label: "Contact" },
                { href: "/products",    label: "Products" },
              ].map(({ href, label }) => (
                <li key={label}>
                  <Link href={href} className="text-[13px] font-light !text-white/55 transition-colors hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-white/40">Hours</h4>
            <ul className="space-y-[10px]">
              {["Mon–Fri: 8am – 8pm", "Saturday: 9am – 6pm", "Sunday: 10am – 4pm"].map((h) => (
                <li key={h} className="text-[13px] font-light text-white/55">{h}</li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] font-light leading-[1.6] text-white/55">
              1420B Meriden Rd.<br />
              Waterbury, CT 06705<br />
              (203) 725-3972
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-5">
          <p className="text-[12px] font-light text-white/30">
            © 2025 Royal Pharmacy. All rights reserved. | Privacy Policy | Terms of Use
          </p>
          <div className="flex gap-3">
            {["NABP Accredited", "HIPAA Compliant"].map((label) => (
              <span key={label} className="rounded-full border border-white/[0.12] px-3 py-[5px] text-[11px] text-white/35">
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
