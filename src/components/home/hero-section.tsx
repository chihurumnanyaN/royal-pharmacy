import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="border-b border-neutral-200 bg-neutral-50 px-8 py-20">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-16 lg:grid-cols-2">

        {/* Text */}
        <div>
          <div className="mb-5 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.08em] text-red before:block before:h-0.5 before:w-5 before:rounded before:bg-red">
            NABP Accredited · Est. 2002
          </div>

          <h1 className="mb-5 font-serif text-[clamp(38px,4.5vw,56px)] font-normal leading-[1.12] text-ink">
            Your Health,<br />
            <em className="text-red not-italic">Our Commitment.</em>
          </h1>

          <p className="mb-8 max-w-[420px] text-[17px] font-light leading-[1.65] text-neutral-600">
            Expert pharmacists, fast prescription refills, and same-day delivery — all from a pharmacy your community has trusted for over 20 years.
          </p>

          {/* Search */}
          <div className="mb-7 flex max-w-[520px] overflow-hidden rounded-[10px] border border-neutral-200 bg-white transition-colors focus-within:border-red">
            <div className="flex items-center px-4">
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 fill-none stroke-neutral-400" strokeWidth="1.8">
                <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search medications, vitamins, health topics…"
              className="flex-1 bg-transparent py-3 text-[15px] text-ink outline-none placeholder:font-light placeholder:text-neutral-400"
            />
            <button className="m-1.5 rounded-[6px] bg-red px-4 py-2 text-[14px] font-medium text-white transition-colors hover:bg-red-dark">
              Search
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/refill" className="inline-flex items-center gap-2 rounded-[6px] bg-red px-[18px] py-[9px] text-[14px] font-medium text-white transition-colors hover:bg-red-dark">
              Refill a Prescription
            </Link>
            <Link href="/services" className="inline-flex items-center gap-2 rounded-[6px] border border-neutral-200 bg-transparent px-[18px] py-[9px] text-[14px] font-medium text-neutral-800 transition-colors hover:border-neutral-400 hover:bg-neutral-50">
              Our Services
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="relative hidden lg:block">
          <Image
            src="/image-1.jpg"
            alt="Royal Pharmacy — trusted pharmacists serving your community"
            width={640}
            height={420}
            priority
            className="h-[420px] w-full rounded-[16px] object-cover"
          />
          <div className="absolute -left-5 bottom-6 flex items-center gap-3 rounded-[10px] border border-neutral-200/10 bg-white/5 backdrop-blur-2xl px-[18px] py-[14px] shadow-[0_4px_24px_rgba(0,0,0,0.08)]">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-red-light">
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-none stroke-red" strokeWidth="1.8">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="">
              <p className="text-[14px] font-semibold  text-ink">HIPAA Compliant</p>
              <p className="text-[13px] font-light text-neutral-600">Your data is always protected</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
