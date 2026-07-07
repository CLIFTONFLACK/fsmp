"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/cart";
import { PRICES } from "@/lib/data";

export default function MobileCtaBar() {
  const pathname = usePathname();
  const { plan, addItem, open } = useCart();

  if (open) return null;

  const onProduct = pathname === "/product";
  const price =
    plan === "subscription" ? `$${PRICES.subscription}/mo` : `$${PRICES.oneTime}`;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-bone/95 px-4 pt-3 backdrop-blur md:hidden"
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      {onProduct ? (
        <div className="flex items-center gap-3">
          <div className="shrink-0">
            <p className="font-medium leading-tight">{price}</p>
            <p className="eyebrow text-clay">
              {plan === "subscription" ? "Subscribe & save" : "One-time"}
            </p>
          </div>
          <button
            onClick={() => addItem(plan)}
            className="min-h-12 flex-1 cursor-pointer rounded-md bg-amber px-6 font-medium text-ink transition-colors duration-200 hover:bg-amber-dark focus-visible:outline-2 focus-visible:outline-pine"
          >
            Add to cart
          </button>
        </div>
      ) : (
        <Link
          href="/product"
          className="flex min-h-12 w-full items-center justify-center rounded-md bg-amber px-6 font-medium text-ink transition-colors duration-200 hover:bg-amber-dark focus-visible:outline-2 focus-visible:outline-pine"
        >
          Get your energy back
        </Link>
      )}
    </div>
  );
}
