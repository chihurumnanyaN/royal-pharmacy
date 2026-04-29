import Link from "next/link";

export function SiteHeader() {
  return (
    <nav className="sticky top-0 z-50 h-[68px] border-b border-neutral-200 bg-white">
      <div className="mx-auto flex h-full max-w-[1160px] items-center gap-10 px-8">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2 text-[17px] font-semibold text-ink">
          <span className="flex h-[26px] w-[26px] items-center justify-center rounded-[6px] bg-red">
            <svg viewBox="0 0 14 14" className="h-[14px] w-[14px] fill-white">
              <path d="M7 1v12M1 7h12" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </span>
          Royal <span className="text-red">Pharmacy</span>
        </Link>

        {/* Nav links */}
        <ul className="flex flex-1 list-none items-center gap-1">
          {[
            { href: "/",            label: "Home" },
            { href: "/services",    label: "Services" },
            { href: "/products",    label: "Products" },
            { href: "/health-tips", label: "Health Tips" },
            { href: "/contact",     label: "Contact" },
          ].map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="rounded-[6px] px-[14px] py-2 text-sm text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-ink"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="ml-auto flex items-center gap-3">
          <a
            href="tel:+18005550199"
            className="hidden items-center gap-[7px] text-sm text-neutral-600 sm:flex"
          >
            <svg viewBox="0 0 24 24" className="h-[15px] w-[15px] shrink-0 stroke-red fill-none" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.5 11.74 19.79 19.79 0 0 1 .44 3.1 2 2 0 0 1 2.42 1h3a2 2 0 0 1 2 1.72c.13 1 .35 1.97.67 2.91a2 2 0 0 1-.45 2.11L6.09 8.91A16 16 0 0 0 13 15.79l1.17-1.17a2 2 0 0 1 2.11-.45c.94.32 1.91.54 2.91.67A2 2 0 0 1 22 16.92z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            (800) 555-0199
          </a>
          <Link
            href="/refill"
            className="rounded-[6px] bg-red px-[18px] py-[9px] text-sm font-medium text-white transition-colors hover:bg-red-dark"
          >
            Refill Prescription
          </Link>
        </div>
      </div>
    </nav>
  );
}
