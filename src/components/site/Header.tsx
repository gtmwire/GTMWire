import { useState } from "react";
import { Menu, X } from "lucide-react";

import { NAV_LINKS } from "@/lib/site";

import { BookButton } from "./BookButton";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-mist-line bg-white">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-6 px-5 md:px-8">
        <a href="#top" className="shrink-0 rounded-sm" aria-label="GTM Wire home">
          <img
            src="/logoGTM.png"
            alt="GTM Wire"
            width={798}
            height={180}
            className="h-10 w-auto"
          />
        </a>

        <nav aria-label="Main" className="ml-auto hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-sm text-sm font-medium text-navy transition-colors hover:text-signal-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <BookButton
          size="sm"
          className="ml-auto hidden hover:bg-navy hover:text-white sm:inline-flex lg:ml-0"
        />

        <button
          type="button"
          className="ml-auto inline-flex size-10 items-center justify-center rounded-md border border-mist-line text-navy sm:ml-0 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-t border-mist-line bg-white px-5 py-4 md:px-8 lg:hidden"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-sm py-3 text-base font-medium text-navy"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <BookButton className="mt-3 w-full hover:bg-navy hover:text-white sm:hidden" />
        </nav>
      ) : null}
    </header>
  );
}
