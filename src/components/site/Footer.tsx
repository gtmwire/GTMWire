import { NAV_LINKS } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <img
          src="/logoGTM.png"
          alt="GTM Wire"
          width={798}
          height={180}
          loading="lazy"
          className="h-10 w-auto self-start"
        />
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-7 gap-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-sm text-sm font-medium text-navy transition-colors hover:text-signal-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
