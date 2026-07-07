"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart";

const LINKS = [
  { href: "/product", label: "Shop" },
  { href: "/science", label: "Science" },
  { href: "/#ingredients", label: "Ingredients" },
  { href: "/#faq", label: "FAQ" },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { qty, setOpen } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-bone/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-baseline gap-2 focus-visible:outline-2 focus-visible:outline-pine"
        >
          <span className="font-mono text-lg font-semibold tracking-[0.22em] text-pine">
            THYRA
          </span>
          <span className="eyebrow hidden text-clay sm:inline">Medical food</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-ink/80 transition-colors duration-200 hover:text-pine focus-visible:outline-2 focus-visible:outline-pine"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/product"
            className="hidden rounded-md bg-amber px-4 py-2 text-sm font-medium text-ink transition-colors duration-200 hover:bg-amber-dark focus-visible:outline-2 focus-visible:outline-pine sm:inline-block"
          >
            Get started
          </Link>
          <button
            onClick={() => setOpen(true)}
            aria-label={`Open cart${qty > 0 ? ` (${qty} items)` : ""}`}
            className="relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-md text-ink/80 transition-colors duration-200 hover:text-pine focus-visible:outline-2 focus-visible:outline-pine"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 7h12l-1.2 12.2a1.5 1.5 0 0 1-1.5 1.3H8.7a1.5 1.5 0 0 1-1.5-1.3L6 7Z" />
              <path d="M9 9V6a3 3 0 0 1 6 0v3" strokeLinecap="round" />
            </svg>
            {qty > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-pine font-mono text-[10px] font-semibold text-bone">
                {qty}
              </span>
            )}
          </button>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-md text-ink/80 transition-colors duration-200 hover:text-pine focus-visible:outline-2 focus-visible:outline-pine md:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-ink/10 bg-bone px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="py-2.5 text-ink/80 transition-colors duration-200 hover:text-pine"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/product"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-md bg-pine px-4 py-2.5 text-center font-medium text-bone transition-colors duration-200 hover:bg-pine-deep"
            >
              Get started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
