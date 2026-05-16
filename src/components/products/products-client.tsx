"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCart } from "@/context/cart-context";

const categories = [
  "All Products",
  "Pain Relief",
  "Vitamins & Supplements",
  "Cold & Flu",
  "Allergy",
  "First Aid",
  "Digestive Health",
  "Diabetes Care",
];

const products = [
  {
    id: "p1", cat: "Pain Relief", name: "Extra Strength Acetaminophen 500mg",
    price: "$8.99", priceNum: 8.99, oldPrice: "$11.49", bg: "#fafafa", color: "#c8102e",
    icon: (
      <svg viewBox="0 0 64 64" className="h-[60px] w-[60px]" style={{ stroke: "#c8102e", fill: "none", strokeWidth: 1.5 }}>
        {/* Pill capsule */}
        <rect x="14" y="26" width="36" height="12" rx="6" />
        <line x1="32" y1="26" x2="32" y2="38" />
      </svg>
    ),
  },
  {
    id: "p2", cat: "Vitamins", name: "Vitamin D3 5000 IU — 90 Softgels",
    price: "$12.49", priceNum: 12.49, oldPrice: null, bg: "#fff0f2", color: "#c8102e",
    icon: (
      <svg viewBox="0 0 64 64" className="h-[60px] w-[60px]" style={{ stroke: "#c8102e", fill: "none", strokeWidth: 1.5 }}>
        {/* Sun / vitamin D */}
        <circle cx="32" cy="32" r="10" />
        <line x1="32" y1="10" x2="32" y2="16" />
        <line x1="32" y1="48" x2="32" y2="54" />
        <line x1="10" y1="32" x2="16" y2="32" />
        <line x1="48" y1="32" x2="54" y2="32" />
        <line x1="17" y1="17" x2="21" y2="21" />
        <line x1="43" y1="43" x2="47" y2="47" />
        <line x1="47" y1="17" x2="43" y2="21" />
        <line x1="21" y1="43" x2="17" y2="47" />
      </svg>
    ),
  },
  {
    id: "p3", cat: "Allergy", name: "Cetirizine 10mg — 45 Tablets",
    price: "$14.99", priceNum: 14.99, oldPrice: "$18.00", bg: "#EFF6FF", color: "#3B82F6",
    icon: (
      <svg viewBox="0 0 64 64" className="h-[60px] w-[60px]" style={{ stroke: "#3B82F6", fill: "none", strokeWidth: 1.5 }}>
        {/* Flower / pollen allergy */}
        <circle cx="32" cy="32" r="7" />
        <ellipse cx="32" cy="18" rx="5" ry="8" />
        <ellipse cx="32" cy="46" rx="5" ry="8" />
        <ellipse cx="18" cy="32" rx="8" ry="5" />
        <ellipse cx="46" cy="32" rx="8" ry="5" />
      </svg>
    ),
  },
  {
    id: "p4", cat: "First Aid", name: "Antiseptic Wound Wash + Bandage Kit",
    price: "$9.99", priceNum: 9.99, oldPrice: null, bg: "#F0FDF4", color: "#16A34A",
    icon: (
      <svg viewBox="0 0 64 64" className="h-[60px] w-[60px]" style={{ stroke: "#16A34A", fill: "none", strokeWidth: 1.5 }}>
        {/* First aid cross */}
        <rect x="14" y="14" width="36" height="36" rx="6" />
        <line x1="32" y1="22" x2="32" y2="42" />
        <line x1="22" y1="32" x2="42" y2="32" />
      </svg>
    ),
  },
  {
    id: "p5", cat: "Cold & Flu", name: "NightTime Cold & Flu Relief Liquid",
    price: "$10.49", priceNum: 10.49, oldPrice: "$13.00", bg: "#FFF7ED", color: "#EA580C",
    icon: (
      <svg viewBox="0 0 64 64" className="h-[60px] w-[60px]" style={{ stroke: "#EA580C", fill: "none", strokeWidth: 1.5 }}>
        {/* Liquid bottle */}
        <path d="M24 14h16v6l4 8v18a4 4 0 01-4 4H24a4 4 0 01-4-4V28l4-8V14z" />
        <line x1="20" y1="34" x2="44" y2="34" />
        <path d="M28 14V10h8v4" />
      </svg>
    ),
  },
  {
    id: "p6", cat: "Vitamins", name: "Omega-3 Fish Oil 1200mg — 60 Caps",
    price: "$16.99", priceNum: 16.99, oldPrice: null, bg: "#F5F3FF", color: "#7C3AED",
    icon: (
      <svg viewBox="0 0 64 64" className="h-[60px] w-[60px]" style={{ stroke: "#7C3AED", fill: "none", strokeWidth: 1.5 }}>
        {/* Fish */}
        <path d="M14 32c0 0 8-14 22-14s22 14 22 14-8 14-22 14S14 32 14 32z" />
        <circle cx="42" cy="28" r="2" />
        <path d="M50 20l6-6M50 44l6 6" />
      </svg>
    ),
  },
  {
    id: "p7", cat: "Diabetes Care", name: "Blood Glucose Test Strips — 50ct",
    price: "$22.99", priceNum: 22.99, oldPrice: "$28.50", bg: "#ECFDF5", color: "#059669",
    icon: (
      <svg viewBox="0 0 64 64" className="h-[60px] w-[60px]" style={{ stroke: "#059669", fill: "none", strokeWidth: 1.5 }}>
        {/* Glucose meter */}
        <rect x="16" y="14" width="32" height="36" rx="6" />
        <rect x="22" y="20" width="20" height="12" rx="2" />
        <circle cx="26" cy="40" r="2" />
        <circle cx="32" cy="40" r="2" />
        <circle cx="38" cy="40" r="2" />
      </svg>
    ),
  },
  {
    id: "p8", cat: "Digestive Health", name: "Probiotic 50 Billion CFU — 30 Caps",
    price: "$24.99", priceNum: 24.99, oldPrice: null, bg: "#FFF1F2", color: "#E11D48",
    icon: (
      <svg viewBox="0 0 64 64" className="h-[60px] w-[60px]" style={{ stroke: "#E11D48", fill: "none", strokeWidth: 1.5 }}>
        {/* Gut / digestive tract */}
        <path d="M22 12c0 0-10 6-10 14s10 10 10 18-10 8-10 8" />
        <path d="M32 12c0 0 10 6 10 14s-10 10-10 18 10 8 10 8" />
        <line x1="22" y1="12" x2="32" y2="12" />
        <line x1="12" y1="52" x2="42" y2="52" />
      </svg>
    ),
  },
];

const catMap: Record<string, string> = { "Vitamins & Supplements": "Vitamins" };

export function ProductsClient() {
  const [active, setActive] = useState("All Products");
  const { add, items } = useCart();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Seed the search query from URL on mount
  const urlQuery = searchParams.get("q") ?? "";
  const [searchInput, setSearchInput] = useState(urlQuery);

  function applySearch(nextSearch: string) {
    const trimmed = nextSearch.trim();
    const params = new URLSearchParams(searchParams.toString());
    setSearchInput(trimmed);

    if (trimmed) {
      params.set("q", trimmed);
    } else {
      params.delete("q");
    }

    const nextUrl = params.toString()
      ? `${pathname}?${params.toString()}`
      : pathname;

    router.push(nextUrl);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    applySearch(searchInput);
  }

  const filtered = products.filter((p) => {
    const matchesCat =
      active === "All Products" || p.cat === (catMap[active] ?? active);
    const matchesSearch =
      urlQuery.trim() === "" ||
      p.name.toLowerCase().includes(urlQuery.toLowerCase()) ||
      p.cat.toLowerCase().includes(urlQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <>
      <div className="sticky top-[72px] z-20 -mx-3 mb-8 bg-[#fcfaf8]/95 px-3 py-3 backdrop-blur-md md:static md:mx-0 md:mb-10 md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none">
      {/* Search bar */}
      <form
        onSubmit={handleSubmit}
        className="mb-4 flex max-w-[560px] items-center gap-2 md:mb-6"
      >
        <div className="flex flex-1 overflow-hidden rounded-[12px] border border-neutral-200 bg-white transition-colors focus-within:border-red focus-within:shadow-[0_0_0_4px_rgba(200,16,46,0.08)]">
        <div className="flex items-center px-3 md:px-4">
          <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] shrink-0 fill-none stroke-neutral-400" strokeWidth="1.8">
            <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
          </svg>
        </div>
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search products…"
          className="flex-1 bg-transparent py-3 text-[14px] text-ink outline-none placeholder:font-light placeholder:text-neutral-400 md:text-[15px]"
        />
        {searchInput && (
          <button
            type="button"
            onClick={() => {
              setSearchInput("");
              applySearch("");
            }}
            className="px-3 text-neutral-400 transition-colors hover:text-ink"
            aria-label="Clear search"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        )}
        </div>
        <button
          type="submit"
          className="shrink-0 rounded-[12px] bg-red px-4 py-3 text-[13px] font-medium text-white shadow-lg shadow-red/10 transition-colors hover:bg-red-dark md:px-5 md:text-[14px]"
        >
          Search
        </button>
      </form>

      {/* Category pills */}
      <div className="flex flex-wrap gap-1.5 md:gap-2.5">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full border px-3 py-1.5 text-[11px] transition-colors md:px-[18px] md:py-2 md:text-[13px] ${
              active === c
                ? "border-red bg-red text-white"
                : "border-neutral-200 bg-white text-neutral-600 hover:border-red hover:bg-red hover:text-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      </div>

      {/* Product grid */}
      {filtered.length === 0 ? (
        <div className="col-span-full flex flex-col items-center justify-center rounded-[12px] border border-neutral-200 bg-white py-16 px-6 text-center shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-50">
            <svg viewBox="0 0 24 24" className="h-8 w-8 fill-none stroke-neutral-400" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
          <h3 className="mb-2 text-[18px] font-semibold text-ink">Product not found</h3>
          <p className="max-w-[420px] text-[15px] leading-relaxed text-neutral-500">
            We could not find any products matching your current search. Try another search term or contact us for help finding a specific product.
          </p>
          <button
            onClick={() => {
              setSearch("");
              setSearchInput("");
              setActive("All Products");
              applySearch("");
            }}
            className="mt-6 rounded-[8px] bg-red px-6 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-red-dark"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => {
          const inCart = items.some((i) => i.id === p.id);
          return (
            <div
              key={p.id}
              className="flex flex-col overflow-hidden rounded-[12px] border border-neutral-200 bg-white transition-shadow hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)]"
            >
              {/* Icon area */}
              <div
                className="flex h-[140px] items-center justify-center p-5"
                style={{ background: p.bg }}
              >
                {p.icon}
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-4">
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-red">
                  {p.cat}
                </p>
                <p className="mb-1 flex-1 text-[14px] font-medium leading-[1.35] text-ink">
                  {p.name}
                </p>
                <p className="mb-3 text-[15px] font-semibold text-ink">
                  {p.price}
                  {p.oldPrice && (
                    <span className="ml-1 text-[12px] font-light text-neutral-400 line-through">
                      {p.oldPrice}
                    </span>
                  )}
                </p>

                {/* Add to cart */}
                <button
                  onClick={() => add({ id: p.id, name: p.name, cat: p.cat, price: p.price, priceNum: p.priceNum, bg: p.bg, color: p.color })}
                  className={`flex w-full items-center justify-center gap-1.5 rounded-[6px] py-2 text-[13px] font-medium transition-colors ${
                    inCart
                      ? "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                      : "bg-red text-white hover:bg-red-dark"
                  }`}
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2">
                    {inCart ? (
                      <polyline points="20 6 9 17 4 12" />
                    ) : (
                      <><path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 01-8 0" /></>
                    )}
                  </svg>
                  {inCart ? "Added" : "Add to Cart"}
                </button>
              </div>
            </div>
          );
        })}
        </div>
      )}
    </>
  );
}
