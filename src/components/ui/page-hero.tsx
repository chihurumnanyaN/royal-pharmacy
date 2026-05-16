import Link from "next/link";

interface Crumb {
  label: string;
  href?: string; // omit for the current (last) crumb
}

interface PageHeroProps {
  crumbs: Crumb[];
  label: string;
  title: string;
  subtitle: string;
}

export function PageHero({ crumbs, label, title, subtitle }: PageHeroProps) {
  return (
    <div className="border-b border-neutral-200 bg-neutral-50 px-3 py-14">
      <div className="mx-auto max-w-[1160px]">

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-[13px]">
          {crumbs.map((crumb, i) => {
            const isLast = i === crumbs.length - 1;
            return (
              <span key={crumb.label} className="flex items-center gap-1.5">
                {i > 0 && <span className="text-neutral-300">›</span>}
                {isLast || !crumb.href ? (
                  <span className="text-neutral-800">{crumb.label}</span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="text-neutral-400 transition-colors hover:text-ink"
                  >
                    {crumb.label}
                  </Link>
                )}
              </span>
            );
          })}
        </nav>

        <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.08em] text-red">{label}</p>
        <h1 className="mb-3 font-serif text-[clamp(30px,3.5vw,44px)] font-normal leading-[1.15] text-ink">
          {title}
        </h1>
        <p className="max-w-[480px] text-[16px] font-light leading-[1.65] text-neutral-600">{subtitle}</p>
      </div>
    </div>
  );
}
