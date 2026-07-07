import Link from "next/link";
import { STATUTORY } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-pine-deep text-bone">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        {/* Statutory statement set prominently, not buried */}
        <div className="rounded-lg border border-bone/20 p-5 sm:p-6">
          <p className="eyebrow text-amber">Medical food · Use under physician supervision</p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-bone/85">{STATUTORY}</p>
        </div>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-lg font-semibold tracking-[0.22em]">THYRA</p>
            <p className="mt-3 text-sm leading-relaxed text-bone/70">
              Precision nutrition for your thyroid. Formulated to the published evidence, managed
              with your physician.
            </p>
          </div>
          <div>
            <p className="eyebrow text-bone/60">Shop</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/product" className="text-bone/85 transition-colors duration-200 hover:text-amber">
                  Thyra Complete
                </Link>
              </li>
              <li>
                <Link href="/product#pricing" className="text-bone/85 transition-colors duration-200 hover:text-amber">
                  Subscribe &amp; save
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-bone/60">Science</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/science" className="text-bone/85 transition-colors duration-200 hover:text-amber">
                  How it works
                </Link>
              </li>
              <li>
                <Link href="/science#data" className="text-bone/85 transition-colors duration-200 hover:text-amber">
                  Data &amp; validation
                </Link>
              </li>
              <li>
                <Link href="/science#team" className="text-bone/85 transition-colors duration-200 hover:text-amber">
                  Our medical team
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-bone/60">Support</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/#faq" className="text-bone/85 transition-colors duration-200 hover:text-amber">
                  FAQ
                </Link>
              </li>
              <li>
                <a href="mailto:care@thyra.example" className="text-bone/85 transition-colors duration-200 hover:text-amber">
                  care@thyra.example
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-bone/15 pt-6">
          <p className="text-xs leading-relaxed text-bone/55">
            © {new Date().getFullYear()} Thyra Health. Demo storefront — not a real product.
            Medical foods are foods formulated for the dietary management of a disease and must be
            used under the supervision of a physician or licensed healthcare practitioner. Thyra
            Complete does not treat, cure, or replace prescribed thyroid hormone therapy. Always
            consult your physician before beginning, changing, or discontinuing any regimen.
          </p>
        </div>
      </div>
    </footer>
  );
}
