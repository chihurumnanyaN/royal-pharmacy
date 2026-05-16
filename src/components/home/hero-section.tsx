"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { tips } from "@/lib/health-tips-data";

/* Minimal product list for search suggestions (mirrors products-client) */
const productHints = [
  { id: "p1", name: "Extra Strength Acetaminophen 500mg", cat: "Pain Relief" },
  { id: "p2", name: "Vitamin D3 5000 IU — 90 Softgels", cat: "Vitamins" },
  { id: "p3", name: "Cetirizine 10mg — 45 Tablets", cat: "Allergy" },
  { id: "p4", name: "Antiseptic Wound Wash + Bandage Kit", cat: "First Aid" },
  { id: "p5", name: "NightTime Cold & Flu Relief Liquid", cat: "Cold & Flu" },
  { id: "p6", name: "Omega-3 Fish Oil 1200mg — 60 Caps", cat: "Vitamins" },
  { id: "p7", name: "Blood Glucose Test Strips — 50ct", cat: "Diabetes Care" },
  {
    id: "p8",
    name: "Probiotic 50 Billion CFU — 30 Caps",
    cat: "Digestive Health",
  },
];

const desktopSearchSuggestions = [
  "Pain relief",
  "Vitamins",
  "Cold & flu",
  "Prescription refill",
  "Health tips",
];

export function HeroSection() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const q = query.trim().toLowerCase();

  const matchedProducts = q
    ? productHints
        .filter(
          (p) =>
            p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q),
        )
        .slice(0, 4)
    : [];

  const matchedTips = q
    ? tips
        .filter(
          (t) =>
            t.title.toLowerCase().includes(q) ||
            t.category.toLowerCase().includes(q) ||
            t.desc.toLowerCase().includes(q),
        )
        .slice(0, 4)
    : [];

  const hasResults = matchedProducts.length > 0 || matchedTips.length > 0;

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setOpen(false);
    const trimmed = query.trim();
    if (trimmed) router.push(`/products?q=${encodeURIComponent(trimmed)}`);
  }

  function handleSuggestionClick(suggestion: string) {
    setQuery(suggestion);
    setOpen(false);
    inputRef.current?.focus();
  }

  function handleProductSuggestionClick(suggestion: string) {
    setQuery(suggestion);
    setOpen(false);
    inputRef.current?.focus();
  }

  function handleSearchFocus() {
    if (q) setOpen(true);

    if (window.innerWidth < 640) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      {/* ── Full-bleed background image ── */}
      <Image
        src="/image-10.jpg"
        alt="Royal Pharmacy — expert pharmacists serving your community"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/20" />

      {/* ── Content ── */}
      <div className="relative z-10 mx-auto pt-auto flex min-h-[100svh] max-w-[1160px] w-full items-end justify-between px-4 py-20">
        <div
          className="flex w-full flex-col gap-10 lg:flex-row lg:items-start
         lg:justify-between lg:gap-16"
        >
          {/* ── Left Column — Copy ── */}
          <div className="flex-1">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
              <span className="h-0.5 w-5 rounded bg-white/60" />
              <span className="text-[12px] font-medium uppercase tracking-[0.08em] text-white/90">
                NABP Accredited · Est. 2002
              </span>
            </div>

            {/* Headline */}
            <h1 className="mb-6 hidden max-w-[560px] text-[clamp(38px,5.5vw,64px)] font-semibold leading-[1.06] tracking-[-0.02em] text-white sm:block">
              Your health,
              <br />
              <span className="text-red-light">our commitment.</span>
            </h1>

            <p className="mb-6 max-w-[240px] text-[34px] font-semibold leading-[0.96] tracking-[-0.03em] text-white sm:hidden">
              Fast refills.
              <br />
              Expert care.
              <br />
              Delivered daily.
            </p>

            {/* Supporting text */}
            <p className="mb-8 hidden max-w-[440px] text-[16px] leading-[1.7] text-white/70 sm:block">
              Expert pharmacists, fast refills, and free same-day delivery —
              from a team your community has trusted for over 20&nbsp;years.
            </p>

            {/* CTAs */}
            <div className="flex flex-nowrap gap-2 sm:flex-wrap sm:gap-3">
              <Link
                href="/refill"
                className="group inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-red px-4 py-3 text-[13px] font-medium text-white shadow-lg shadow-red/20 transition-all hover:bg-red-dark hover:-translate-y-0.5 sm:flex-none sm:px-6 sm:py-3.5 sm:text-[15px]"
              >
                Refill a Prescription
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-none stroke-current transition-transform group-hover:translate-x-0.5"
                  strokeWidth="2.5"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/services"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-[13px] font-medium text-white backdrop-blur-md transition-all hover:bg-white/20 sm:flex-none sm:px-6 sm:py-3.5 sm:text-[15px]"
              >
                Our Services
                <span className="text-white/50">→</span>
              </Link>
            </div>
          </div>

          {/* ── Right Column — Search Bar ── */}
          <div
            className="relative z-20 h-fit w-full max-w-[520px] lg:w-[520px] lg:shrink-0"
            ref={wrapperRef}
          >
            <form onSubmit={handleSearch}>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-white/50">
                Find medications, vitamins &amp; health tips
              </p>

              <div className="relative">
                <div
                  className={`flex items-center border bg-white/95 shadow-xl backdrop-blur-xl transition-all ${
                    open && hasResults
                      ? "rounded-t-2xl border-white/70"
                      : "rounded-2xl border-white/40"
                  }`}
                >
                  <div className="pl-4 pr-2">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 stroke-neutral-400"
                      fill="none"
                      strokeWidth="2"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <path d="M21 21l-4.35-4.35" />
                    </svg>
                  </div>
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setOpen(true);
                    }}
                    onFocus={handleSearchFocus}
                    placeholder="Search products, health tips..."
                    className="flex-1 py-4 text-[14px] text-neutral-900 placeholder:text-neutral-400 outline-none bg-transparent"
                  />
                  <button
                    type="submit"
                    disabled={!query.trim()}
                    className="mr-1.5 shrink-0 rounded-xl bg-red px-5 py-2.5 text-[13px] font-medium text-white shadow-lg shadow-red/20 transition-all hover:bg-red-dark disabled:cursor-not-allowed disabled:bg-red/80 disabled:text-white/90 disabled:shadow-none"
                  >
                    Search
                  </button>
                </div>

                {/* ── Live Search Dropdown ── */}
                {open && q && hasResults && (
                  <div className="absolute left-0 right-0 z-30 max-h-[360px] overflow-y-auto rounded-b-2xl border border-t-0 border-neutral-200 bg-white shadow-2xl">
                    {matchedProducts.length > 0 && (
                      <div>
                        <p className="px-5 pt-4 pb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-400">
                          Products
                        </p>
                        {matchedProducts.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => handleProductSuggestionClick(p.name)}
                            className="flex w-full items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-neutral-50"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              className="h-4 w-4 shrink-0 fill-none stroke-red"
                              strokeWidth="1.8"
                            >
                              <rect x="3" y="3" width="18" height="18" rx="4" />
                              <line x1="12" y1="8" x2="12" y2="16" />
                              <line x1="8" y1="12" x2="16" y2="12" />
                            </svg>
                            <span className="flex-1 truncate text-[14px] text-neutral-800">
                              {p.name}
                            </span>
                            <span className="shrink-0 text-[11px] text-neutral-400">
                              {p.cat}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    {matchedProducts.length > 0 && matchedTips.length > 0 && (
                      <div className="mx-5 border-t border-neutral-100" />
                    )}

                    {matchedTips.length > 0 && (
                      <div>
                        <p className="px-5 pt-4 pb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-400">
                          Health Tips
                        </p>
                        {matchedTips.map((t) => (
                          <Link
                            key={t.slug}
                            href={`/health-tips/${t.slug}`}
                            onClick={() => setOpen(false)}
                            className="flex w-full items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-neutral-50"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              className="h-4 w-4 shrink-0 fill-none stroke-red"
                              strokeWidth="1.8"
                            >
                              <path d="M12 20h9" />
                              <path d="M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
                            </svg>
                            <div className="flex-1 min-w-0">
                              <p className="truncate text-[14px] text-neutral-800">
                                {t.title}
                              </p>
                              <p className="truncate text-[12px] text-neutral-400">
                                {t.category} · {t.readTime}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}

                    <div className="border-t border-neutral-100 px-5 py-3">
                      <button
                        type="submit"
                        className="text-[13px] font-medium text-red hover:text-red-dark transition-colors"
                      >
                        See all results for &ldquo;{query.trim()}&rdquo; →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </form>
            <div className="mt-4 hidden lg:block">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">
                Search Suggestions
              </p>
              <div className="flex flex-wrap gap-1.5">
                {desktopSearchSuggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="rounded-full border border-white/16 bg-white/8 px-3 py-1.5 text-[11px] font-medium text-white/78 backdrop-blur-md transition-all hover:border-white/30 hover:bg-white/15 hover:text-white"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Floating Rating Pill (bottom-right) ── */}
      <div className="absolute top-160 left-3/4 z-[5] h-fit w-fit hidden md:flex items-center gap-3 rounded-full border border-white/30 bg-white/90 px-5 py-3 shadow-xl backdrop-blur-xl md:bottom-12 md:right-12">
        <div className="flex -space-x-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-red-light to-red/40 border-2 border-white" />
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-red/20 to-red/50 border-2 border-white" />
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-red-light to-red/30 border-2 border-white" />
        </div>
        <div>
          <p className="text-[16px] font-bold text-neutral-900">4.9/5</p>
          <p className="text-[11px] text-neutral-500">1M Happy customers</p>
        </div>
      </div>
    </section>
  );
}
