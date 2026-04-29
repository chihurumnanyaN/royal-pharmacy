"use client";

import { useState } from "react";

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
  { cat: "Pain Relief",     name: "Extra Strength Acetaminophen 500mg",  price: "$8.99",  oldPrice: "$11.49", bg: "#fafafa",  color: "#c8102e" },
  { cat: "Vitamins",        name: "Vitamin D3 5000 IU — 90 Softgels",    price: "$12.49", oldPrice: null,     bg: "#fff0f2",  color: "#c8102e" },
  { cat: "Allergy",         name: "Cetirizine 10mg — 45 Tablets",        price: "$14.99", oldPrice: "$18.00", bg: "#EFF6FF",  color: "#3B82F6" },
  { cat: "First Aid",       name: "Antiseptic Wound Wash + Bandage Kit", price: "$9.99",  oldPrice: null,     bg: "#F0FDF4",  color: "#16A34A" },
  { cat: "Cold & Flu",      name: "NightTime Cold & Flu Relief Liquid",  price: "$10.49", oldPrice: "$13.00", bg: "#FFF7ED",  color: "#EA580C" },
  { cat: "Vitamins",        name: "Omega-3 Fish Oil 1200mg — 60 Caps",   price: "$16.99", oldPrice: null,     bg: "#F5F3FF",  color: "#7C3AED" },
  { cat: "Diabetes Care",   name: "Blood Glucose Test Strips — 50ct",    price: "$22.99", oldPrice: "$28.50", bg: "#ECFDF5",  color: "#059669" },
  { cat: "Digestive Health",name: "Probiotic 50 Billion CFU — 30 Caps",  price: "$24.99", oldPrice: null,     bg: "#FFF1F2",  color: "#E11D48" },
];

const catMap: Record<string, string> = {
  "Vitamins & Supplements": "Vitamins",
};

export function ProductsClient() {
  const [active, setActive] = useState("All Products");

  const filtered =
    active === "All Products"
      ? products
      : products.filter((p) => p.cat === (catMap[active] ?? active));

  return (
    <>
      {/* Category pills */}
      <div className="mb-10 flex flex-wrap gap-2.5">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full border px-[18px] py-2 text-[13px] transition-colors ${
              active === c
                ? "border-red bg-red text-white"
                : "border-neutral-200 bg-white text-neutral-600 hover:border-red hover:bg-red hover:text-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((p) => (
          <div
            key={p.name}
            className="overflow-hidden rounded-[12px] border border-neutral-200 bg-white transition-shadow hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)]"
          >
            {/* Icon area */}
            <div
              className="flex h-[140px] items-center justify-center p-5"
              style={{ background: p.bg }}
            >
              <svg
                viewBox="0 0 64 64"
                className="h-[60px] w-[60px]"
                style={{ stroke: p.color, fill: "none", strokeWidth: 1.5 }}
              >
                <circle cx="32" cy="32" r="20" />
                <path d="M32 22v10l6 6" />
              </svg>
            </div>
            {/* Body */}
            <div className="p-4">
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-red">
                {p.cat}
              </p>
              <p className="mb-1 text-[14px] font-medium leading-[1.35] text-ink">{p.name}</p>
              <p className="text-[15px] font-semibold text-ink">
                {p.price}
                {p.oldPrice && (
                  <span className="ml-1 text-[12px] font-light text-neutral-400 line-through">
                    {p.oldPrice}
                  </span>
                )}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
