interface PageHeroProps {
  breadcrumb: string;
  label: string;
  title: string;
  subtitle: string;
}

export function PageHero({ breadcrumb, label, title, subtitle }: PageHeroProps) {
  return (
    <div className="border-b border-neutral-200 bg-neutral-50 px-8 py-14">
      <div className="mx-auto max-w-[1160px]">
        <p className="mb-4 text-[13px] text-neutral-400">
          Home › <span className="text-neutral-800">{breadcrumb}</span>
        </p>
        <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.08em] text-red">{label}</p>
        <h1 className="mb-3 font-serif text-[clamp(30px,3.5vw,44px)] font-normal leading-[1.15] text-ink">
          {title}
        </h1>
        <p className="max-w-[480px] text-[16px] font-light leading-[1.65] text-neutral-600">{subtitle}</p>
      </div>
    </div>
  );
}
