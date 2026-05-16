"use client";

import Link from "next/link";
import { useCart } from "@/context/cart-context";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, remove, updateQty, total, clear } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-[120] bg-black/30 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 z-[130] flex h-full w-full max-w-[420px] flex-col bg-white shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
          <h2 className="text-[17px] font-semibold text-ink">
            Your Cart
            {items.length > 0 && (
              <span className="ml-2 rounded-full bg-red px-2 py-0.5 text-[12px] font-medium text-white">
                {items.reduce((s, i) => s + i.qty, 0)}
              </span>
            )}
          </h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-[6px] text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-ink"
            aria-label="Close cart"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-none stroke-current"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <svg
                viewBox="0 0 24 24"
                className="h-12 w-12 fill-none stroke-neutral-300"
                strokeWidth="1.5"
              >
                <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              <p className="text-[15px] font-medium text-neutral-400">
                Your cart is empty
              </p>
              <p className="text-[13px] font-light text-neutral-400 mb-2">
                Add some products to get started
              </p>
              <Link
                href="/products"
                onClick={onClose}
                className="rounded-[6px] bg-red px-6 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-red-dark"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-4 rounded-[10px] border border-neutral-200 p-4"
                >
                  {/* Color swatch */}
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[8px]"
                    style={{ background: item.bg }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6 fill-none"
                      style={{ stroke: item.color }}
                      strokeWidth="1.5"
                    >
                      <circle cx="12" cy="12" r="8" />
                      <path d="M12 8v4l3 3" />
                    </svg>
                  </div>

                  <div className="flex flex-1 flex-col gap-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-red">
                      {item.cat}
                    </p>
                    <p className="text-[14px] font-medium leading-[1.3] text-ink">
                      {item.name}
                    </p>
                    <p className="text-[14px] font-semibold text-ink">
                      {item.price}
                    </p>

                    {/* Qty controls */}
                    <div className="mt-1 flex items-center gap-2">
                      <button
                        onClick={() => updateQty(item.id, item.qty - 1)}
                        className="flex h-6 w-6 items-center justify-center rounded border border-neutral-200 text-[14px] text-neutral-600 hover:border-neutral-400"
                      >
                        −
                      </button>
                      <span className="w-5 text-center text-[14px] font-medium text-ink">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, item.qty + 1)}
                        className="flex h-6 w-6 items-center justify-center rounded border border-neutral-200 text-[14px] text-neutral-600 hover:border-neutral-400"
                      >
                        +
                      </button>
                      <button
                        onClick={() => remove(item.id)}
                        className="ml-auto text-[12px] font-light text-neutral-400 hover:text-red"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-neutral-200 px-6 py-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[15px] text-neutral-600">Subtotal</span>
              <span className="text-[17px] font-semibold text-ink">
                ${total.toFixed(2)}
              </span>
            </div>
            <button className="mb-2 w-full rounded-[6px] bg-red py-3 text-[15px] font-medium text-white transition-colors hover:bg-red-dark">
              Checkout
            </button>
            <button
              onClick={clear}
              className="w-full rounded-[6px] py-2 text-[13px] font-light text-neutral-400 hover:text-red"
            >
              Clear cart
            </button>
          </div>
        )}
      </div>
    </>,
    document.body,
  );
}
