"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { CartButton } from "@/components/cart/cart-button";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/health-tips", label: "Health Tips" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    if (isHome) {
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, [isHome]);

  const isTransparent = isHome && !scrolled && !open;

  return (
    <nav
      className={`${isHome ? "fixed" : "sticky"} top-0 z-[110] w-full transition-all duration-300 ${
        isTransparent
          ? "bg-transparent border-b-1  bg-white/10 backdrop-blur-md border-white/20"
          : "bg-white border-b border-neutral-200 shadow-sm"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1160px] items-center gap-10 px-6 lg:gap-6 lg:px-3">
        <div className="flex items-center justify-between lg:flex-1 lg:justify-center lg:gap-16">
          {" "}
          {/* Logo */}
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className={`flex shrink-0 items-center gap-2 text-[17px] font-semibold ${isTransparent ? "text-white" : "text-ink"}`}
          >
            <span className="flex h-[26px] w-[26px] items-center justify-center rounded-[6px] bg-red">
              <svg viewBox="0 0 14 14" className="h-[14px] w-[14px] fill-white">
                <path
                  d="M7 1v12M1 7h12"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            Royal{" "}
            <span className={isTransparent ? "text-white" : "text-red"}>
              Pharmacy
            </span>
          </Link>
          {/* Desktop links */}
          <ul className="hidden list-none items-center gap-1 lg:flex">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`rounded-[6px] px-[14px] py-2 text-sm transition-colors ${
                    isTransparent
                      ? "text-white/80 hover:bg-white/10 hover:text-white"
                      : "text-neutral-600 hover:bg-neutral-100 hover:text-ink"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>{" "}
        {/* Desktop right */}
        <div className="ml-auto pl-10 hidden h-full lg:flex">
          {/* Glass background that extends to the right edge of screen */}
          <div className="relative flex items-center">
            {/* Glass background layer that extends to screen edge with full nav height */}
            {isTransparent && (
              <div className="absolute inset-y-0 left-0 right-[-50vw]">
                {/* Left edge border for glass effect - full height */}
                <div className="absolute inset-y-0 left-0 w-px bg-white/20" />
              </div>
            )}
            <div
              className={`relative flex items-center gap-3 ${isTransparent ? "pl-4 pr-6" : ""}`}
            >
              <a
                href="tel:2037253972"
                className={`flex items-center gap-[7px] text-sm ${isTransparent ? "text-white/80 hover:text-white" : "text-neutral-600 hover:text-ink"}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-[15px] w-[15px] shrink-0 fill-none stroke-red"
                  strokeWidth="2"
                >
                  <path
                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.5 11.74 19.79 19.79 0 0 1 .44 3.1 2 2 0 0 1 2.42 1h3a2 2 0 0 1 2 1.72c.13 1 .35 1.97.67 2.91a2 2 0 0 1-.45 2.11L6.09 8.91A16 16 0 0 0 13 15.79l1.17-1.17a2 2 0 0 1 2.11-.45c.94.32 1.91.54 2.91.67A2 2 0 0 1 22 16.92z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                (203) 725-3972
              </a>
              <CartButton isTransparent={isTransparent} />
              <Link
                href="/refill"
                className={`rounded-[6px] px-[18px] py-[9px] text-sm font-medium transition-colors ${
                  isTransparent
                    ? "bg-white text-ink hover:bg-neutral-100"
                    : "bg-red text-white hover:bg-red-dark"
                }`}
              >
                Refill Prescription
              </Link>
            </div>
          </div>
        </div>
        {/* Mobile: cart + refill + hamburger */}
        <div
          className={`ml-auto flex items-center gap-2 lg:hidden transition-all ${
            isTransparent ? "" : ""
          }`}
        >
          <CartButton isTransparent={isTransparent} />
          <Link
            href="/refill"
            onClick={() => setOpen(false)}
            className={`rounded-[6px] px-3 py-2 text-[13px] font-medium transition-colors ${
              isTransparent
                ? "bg-white text-ink hover:bg-neutral-100"
                : "bg-red text-white hover:bg-red-dark"
            }`}
          >
            Refill
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            className={`flex h-9 w-9 items-center justify-center rounded-[6px] transition-colors ${
              isTransparent
                ? "text-white hover:bg-white/10"
                : "text-neutral-600 hover:bg-neutral-100"
            }`}
          >
            {open ? (
              /* X icon */
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-none stroke-current"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              /* Hamburger */
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-none stroke-current"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="border-t border-neutral-200 bg-white px-6 pb-5 pt-3 lg:hidden">
          <ul className="mb-4 space-y-1">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block rounded-[6px] px-3 py-2.5 text-[15px] text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-ink"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href="tel:2037253972"
            className="flex items-center gap-2 px-3 py-2 text-[14px] text-neutral-600"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 shrink-0 fill-none stroke-red"
              strokeWidth="2"
            >
              <path
                d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.5 11.74 19.79 19.79 0 0 1 .44 3.1 2 2 0 0 1 2.42 1h3a2 2 0 0 1 2 1.72c.13 1 .35 1.97.67 2.91a2 2 0 0 1-.45 2.11L6.09 8.91A16 16 0 0 0 13 15.79l1.17-1.17a2 2 0 0 1 2.11-.45c.94.32 1.91.54 2.91.67A2 2 0 0 1 22 16.92z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            (203) 725-3972
          </a>
        </div>
      )}
    </nav>
  );
}
