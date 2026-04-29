import Link from "next/link";

interface CtaBandProps {
  heading: string;
  body: string;
  cta: string;
  href: string;
}

export function CtaBand({ heading, body, cta, href }: CtaBandProps) {
  return (
    <div className="bg-red px-8 py-16">
      <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-10 sm:flex-row">
        <div>
          <h2 className="font-serif text-[32px] font-normal leading-[1.2] text-white">{heading}</h2>
          <p className="mt-2.5 max-w-[440px] text-[15px] font-light text-white/75">{body}</p>
        </div>
        <Link
          href={href}
          className="shrink-0 rounded-[6px] bg-white px-6 py-3 text-[15px] font-semibold text-red transition-colors hover:bg-white/90"
        >
          {cta}
        </Link>
      </div>
    </div>
  );
}
