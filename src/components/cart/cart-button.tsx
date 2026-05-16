"use client";

import { useState } from "react";
import { useCart } from "@/context/cart-context";
import { CartDrawer } from "./cart-drawer";

export function CartButton({ isTransparent }: { isTransparent?: boolean }) {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open cart"
        className={`relative flex h-9 w-9 items-center justify-center rounded-[6px] transition-colors ${
          isTransparent 
            ? "text-white/80 hover:bg-white/10 hover:text-white" 
            : "text-neutral-600 hover:bg-neutral-100 hover:text-ink"
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8">
          <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 01-8 0" />
        </svg>
        {count > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red text-[10px] font-semibold text-white">
            {count > 9 ? "9+" : count}
          </span>
        )}
      </button>

      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}
