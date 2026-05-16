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
    { id: "p8", name: "Probiotic 50 Billion CFU — 30 Caps", cat: "Digestive Health" },
];

export function HeroSection() {
    const [query, setQuery] = useState("");
    const [open, setOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    /* Close dropdown on outside click */
    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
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
                    p.name.toLowerCase().includes(q) ||
                    p.cat.toLowerCase().includes(q)
            )
            .slice(0, 4)
        : [];

    const matchedTips = q
        ? tips
            .filter(
                (t) =>
                    t.title.toLowerCase().includes(q) ||
                    t.category.toLowerCase().includes(q) ||
                    t.desc.toLowerCase().includes(q)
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

    return (
        <section className="relative min-h-screen overflow-hidden bg-neutral-50">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-white via-neutral-50 to-blue-50/40" />

            {/* Decorative blurred circles */}
            <div className="absolute top-20 -left-32 h-96 w-96 rounded-full bg-red-light/80 blur-[120px]" />
            <div className="absolute bottom-32 right-0 h-80 w-80 rounded-full bg-red-light/40 blur-[100px]" />

            <div className="relative mx-auto flex min-h-screen max-w-[1160px] flex-col px-3">

                {/* Top 40% Section */}
                <div className="flex min-h-[40vh] items-center">
                    <div className="w-full">

                        {/* Full-width Search Bar */}
                        <div className="w-full py-10" ref={wrapperRef}>
                            <form onSubmit={handleSearch}>

                                {/* Heading */}
                                <div className="mb-6">
                                    <p className="text-xs font-semibold tracking-[0.2em] text-neutral-500 uppercase">
                                        Find medications, vitamins &amp; health tips
                                    </p>
                                </div>

                                {/* Search Bar + Dropdown wrapper */}
                                <div className="relative">
                                    <div
                                        className={`flex items-center w-full border bg-white shadow-sm transition-all ${open && hasResults
                                                ? "rounded-t-2xl border-neutral-300 shadow-md"
                                                : "rounded-2xl border-neutral-200 focus-within:shadow-md focus-within:border-neutral-300"
                                            }`}
                                    >
                                        {/* Icon */}
                                        <div className="pl-5 pr-2">
                                            <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-neutral-400" fill="none" strokeWidth="2">
                                                <circle cx="11" cy="11" r="8" />
                                                <path d="M21 21l-4.35-4.35" />
                                            </svg>
                                        </div>

                                        {/* Input */}
                                        <input
                                            type="text"
                                            value={query}
                                            onChange={(e) => {
                                                setQuery(e.target.value);
                                                setOpen(true);
                                            }}
                                            onFocus={() => {
                                                if (q) setOpen(true);
                                            }}
                                            placeholder="Search medications, vitamins, health topics..."
                                            className="flex-1 py-5 text-[15px] text-neutral-900 placeholder:text-neutral-400 outline-none bg-transparent"
                                        />

                                        {/* Button */}
                                        <button
                                            type="submit"
                                            disabled={!query.trim()}
                                            className="mr-2 shrink-0 rounded-xl bg-neutral-900 px-5 py-3 text-sm font-medium text-white transition-all hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed md:px-6"
                                        >
                                            Search
                                        </button>
                                    </div>

                                    {/* ── Live Search Dropdown ── */}
                                    {open && q && hasResults && (
                                        <div className="absolute left-0 right-0 z-50 rounded-b-2xl border border-t-0 border-neutral-200 bg-white shadow-lg overflow-hidden">

                                            {/* Products section */}
                                            {matchedProducts.length > 0 && (
                                                <div>
                                                    <p className="px-5 pt-4 pb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-400">
                                                        Products
                                                    </p>
                                                    {matchedProducts.map((p) => (
                                                        <button
                                                            key={p.id}
                                                            type="button"
                                                            onClick={() => {
                                                                setOpen(false);
                                                                setQuery(p.name);
                                                                router.push(`/products?q=${encodeURIComponent(p.name)}`);
                                                            }}
                                                            className="flex w-full items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-neutral-50"
                                                        >
                                                            <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-none stroke-red" strokeWidth="1.8">
                                                                <rect x="3" y="3" width="18" height="18" rx="4" />
                                                                <line x1="12" y1="8" x2="12" y2="16" />
                                                                <line x1="8" y1="12" x2="16" y2="12" />
                                                            </svg>
                                                            <span className="flex-1 truncate text-[14px] text-neutral-800">{p.name}</span>
                                                            <span className="shrink-0 text-[11px] text-neutral-400">{p.cat}</span>
                                                        </button>
                                                    ))}
                                                </div>
                                            )}

                                            {/* Divider */}
                                            {matchedProducts.length > 0 && matchedTips.length > 0 && (
                                                <div className="mx-5 border-t border-neutral-100" />
                                            )}

                                            {/* Health Tips section */}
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
                                                            <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-none stroke-red" strokeWidth="1.8">
                                                                <path d="M12 20h9" />
                                                                <path d="M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
                                                            </svg>
                                                            <div className="flex-1 min-w-0">
                                                                <p className="truncate text-[14px] text-neutral-800">{t.title}</p>
                                                                <p className="truncate text-[12px] text-neutral-400">
                                                                    {t.category} · {t.readTime}
                                                                </p>
                                                            </div>
                                                        </Link>
                                                    ))}
                                                </div>
                                            )}

                                            {/* Footer */}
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
                        </div>

                        {/* Content Grid Below Search */}
                        <div className="flex w-full flex-col item-start justify-between gap-8 md:flex-row">

                            {/* Left Column - Badge, Headline, CTAs */}
                            <div className="flex flex-1 flex-col">
                                {/* Glass badge */}
                                <div className="mb-5 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.08em] text-red before:block before:h-0.5 before:w-5 before:rounded before:bg-red">
                                    NABP Accredited · Est. 2002
                                </div>

                                <h1 className="mb-6 text-[clamp(42px,5vw,68px)] font-semibold leading-[1.06] tracking-[-0.02em] text-neutral-900">
                                    Your health,<br />
                                    <span className="bg-gradient-to-r from-red to-red-dark bg-clip-text text-transparent">
                                        our commitment.
                                    </span>
                                </h1>

                                {/* CTAs under headline */}
                                <div className="flex flex-wrap gap-3">
                                    <Link
                                        href="/refill"
                                        className="group inline-flex items-center gap-2 rounded-xl bg-red px-6 py-3.5 text-[15px] font-medium text-white shadow-lg shadow-red/20 backdrop-blur-sm transition-all hover:bg-red-dark hover:shadow-red/30 hover:-translate-y-0.5"
                                    >
                                        Refill a Prescription
                                        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current transition-transform group-hover:translate-x-0.5" strokeWidth="2.5">
                                            <path d="M5 12h14M12 5l7 7-7 7" />
                                        </svg>
                                    </Link>
                                    <Link
                                        href="/services"
                                        className="inline-flex items-center gap-2 rounded-xl border border-black/40 bg-white/50 px-6 py-3.5 text-[15px] font-medium text-neutral-700 backdrop-blur-md transition-all hover:bg-white/80 hover:shadow-md"
                                    >
                                        Our Services
                                        <span className="text-neutral-400 transition-transform group-hover:translate-x-0.5">→</span>
                                    </Link>
                                </div>
                            </div>

                            {/* Right Column - Supporting Text, Ratings */}
                            <div className="flex flex-1 flex-col justify-end">
                                <p className="max-w-[440px] text-[17px] leading-[1.7] text-neutral-500 font-normal">
                                    Expert pharmacists, fast refills, and free same-day delivery — from a team your community has trusted for over 20 years.
                                </p>

                                {/* Ratings under supporting text */}
                                <div className="mt-8 flex flex-wrap items-center gap-6 rounded-xl border border-white/50 bg-white/30 px-3 py-3 backdrop-blur-md">
                                    <div className="flex items-center gap-2">
                                        <div className="flex">
                                            {[...Array(5)].map((_, i) => (
                                                <svg key={i} viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-red">
                                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                                </svg>
                                            ))}
                                        </div>
                                        <span className="text-[12px] font-medium text-neutral-600">4.9 (2,000+ reviews)</span>
                                    </div>
                                    <div className="h-4 w-px bg-neutral-200" />
                                    <div className="flex items-center gap-1.5">
                                        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-red" strokeWidth="2">
                                            <rect x="3" y="11" width="18" height="11" rx="2" />
                                            <path d="M7 11V7a5 5 0 0110 0v4" />
                                        </svg>
                                        <span className="text-[12px] font-medium text-neutral-600">HIPAA Compliant</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom 60% - Image Section */}
                <div className="relative mt-8 flex-1 pb-8">
                    <div className="relative h-full min-h-[45vh] overflow-hidden rounded-3xl border border-white/60 bg-white/30 shadow-2xl shadow-neutral-300/20 backdrop-blur-sm">
                        <Image
                            src="/image-1.jpg"
                            alt="Royal Pharmacy — expert pharmacists serving your community"
                            fill
                            priority
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 1160px"
                        />

                        {/* Floating glass cards on image */}
                        <div className="absolute left-4 top-4 rounded-2xl border border-white/50 bg-white/30 px-5 py-3 shadow-lg backdrop-blur-xl md:left-8 md:top-8 md:px-6 md:py-4">
                            <p className="text-[11px] font-medium uppercase tracking-wider text-neutral-500">Today&apos;s Hours</p>
                            <p className="text-[26px] font-semibold text-neutral-900">8AM – 9PM</p>
                            <div className="mt-1 flex items-center gap-1.5">
                                <span className="h-2 w-2 rounded-full bg-red ring-2 ring-red-light" />
                                <span className="text-[13px] font-medium text-red-dark">Open now</span>
                            </div>
                        </div>

                        <div className="absolute bottom-4 right-4 rounded-2xl border border-white/50 bg-white/30 px-4 py-3 shadow-lg backdrop-blur-xl md:bottom-8 md:right-8 md:px-5 md:py-4">
                            <div className="flex items-center gap-3">
                                <div className="flex -space-x-2">
                                    <div className="h-9 w-9 rounded-full bg-gradient-to-br from-red-light to-red/30 border-2 border-white/80" />
                                    <div className="h-9 w-9 rounded-full bg-gradient-to-br from-red/20 to-red/40 border-2 border-white/80" />
                                    <div className="h-9 w-9 rounded-full bg-gradient-to-br from-red-light to-red/20 border-2 border-white/80 flex items-center justify-center">
                                        <span className="text-[11px] font-bold text-red-dark">2K+</span>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-[13px] font-semibold text-neutral-900">Trusted Patients</p>
                                    <p className="text-[11px] text-neutral-500">In your community</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}