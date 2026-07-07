"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { PRICES, STATUTORY } from "@/lib/data";

type Plan = "subscription" | "oneTime";

type CartState = {
  open: boolean;
  plan: Plan;
  qty: number;
  hasItem: boolean;
  addItem: (plan: Plan) => void;
  setPlan: (plan: Plan) => void;
  setQty: (qty: number) => void;
  removeItem: () => void;
  setOpen: (open: boolean) => void;
};

const CartContext = createContext<CartState | null>(null);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [plan, setPlan] = useState<Plan>("subscription");
  const [qty, setQtyState] = useState(0);

  const addItem = useCallback((p: Plan) => {
    setPlan(p);
    setQtyState((q) => Math.max(1, q + 1));
    setOpen(true);
  }, []);

  const setQty = useCallback((q: number) => setQtyState(Math.max(0, q)), []);
  const removeItem = useCallback(() => setQtyState(0), []);

  const value = useMemo(
    () => ({ open, plan, qty, hasItem: qty > 0, addItem, setPlan, setQty, removeItem, setOpen }),
    [open, plan, qty, addItem, setQty, removeItem]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
    </CartContext.Provider>
  );
}

function CartDrawer() {
  const { open, setOpen, plan, qty, setQty, removeItem, hasItem } = useCart();
  const unit = plan === "subscription" ? PRICES.subscription : PRICES.oneTime;

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-50 overflow-hidden transition-[visibility] ${open ? "visible" : "invisible delay-300"}`}
    >
      {/* Backdrop */}
      <button
        aria-label="Close cart"
        onClick={() => setOpen(false)}
        className={`absolute inset-0 w-full bg-ink/40 transition-opacity duration-300 cursor-pointer ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />
      {/* Panel */}
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 h-full w-full max-w-md bg-bone-light shadow-2xl transition-transform duration-300 ease-out flex flex-col ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <p className="eyebrow text-pine">Your cart</p>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close cart"
            className="cursor-pointer rounded-md p-1 text-ink/60 transition-colors duration-200 hover:text-ink focus-visible:outline-2 focus-visible:outline-pine"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {hasItem ? (
          <div className="flex flex-1 flex-col overflow-y-auto px-6 py-6">
            <div className="flex gap-4 rounded-lg border border-ink/10 bg-white p-4">
              <div className="flex h-20 w-16 shrink-0 items-center justify-center rounded-md bg-pine">
                <span className="font-mono text-[10px] tracking-[0.2em] text-bone">THYRA</span>
              </div>
              <div className="flex-1">
                <p className="font-medium">Thyra Complete</p>
                <p className="eyebrow mt-0.5 text-clay">Medical food · 30-day supply</p>
                <p className="mt-1 text-sm text-clay">
                  {plan === "subscription"
                    ? `Subscription — $${PRICES.subscription}/mo`
                    : `One-time — $${PRICES.oneTime}`}
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex items-center rounded-md border border-ink/15">
                    <button
                      onClick={() => setQty(qty - 1)}
                      aria-label="Decrease quantity"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center text-ink/70 transition-colors duration-200 hover:text-ink"
                    >
                      −
                    </button>
                    <span className="min-w-8 text-center text-sm">{qty}</span>
                    <button
                      onClick={() => setQty(qty + 1)}
                      aria-label="Increase quantity"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center text-ink/70 transition-colors duration-200 hover:text-ink"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={removeItem}
                    className="cursor-pointer text-sm text-clay underline underline-offset-2 transition-colors duration-200 hover:text-ink"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-6">
              <div className="flex items-center justify-between border-t border-ink/10 pt-4">
                <span className="text-sm text-clay">Subtotal</span>
                <span className="font-medium">${unit * qty}</span>
              </div>
              <p className="mt-2 text-xs text-clay">
                {plan === "subscription"
                  ? "Free shipping · pause or cancel anytime · 90-day guarantee"
                  : "90-day money-back guarantee"}
              </p>
              <button
                onClick={() => window.alert("Demo storefront — checkout is not wired up yet.")}
                className="mt-4 w-full cursor-pointer rounded-md bg-amber px-6 py-3.5 font-medium text-ink transition-colors duration-200 hover:bg-amber-dark focus-visible:outline-2 focus-visible:outline-pine"
              >
                Continue to checkout
              </button>
              <p className="mt-4 text-[11px] leading-relaxed text-clay">{STATUTORY}</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <p className="display text-2xl text-pine">Your cart is empty</p>
            <p className="mt-2 text-sm text-clay">One formula. Six nutrients. Add it when you&apos;re ready.</p>
          </div>
        )}
      </aside>
    </div>
  );
}
