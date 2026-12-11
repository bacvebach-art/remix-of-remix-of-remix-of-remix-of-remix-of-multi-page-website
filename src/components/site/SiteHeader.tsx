import { Link } from "@tanstack/react-router";
import { SITE_NAME, sitePages } from "@/lib/pages";

export function SiteHeader() {
  return (
    <header className="theme-site-header sticky top-0 z-40 border-b border-primary/30">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-3 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <Link
          to="/"
          className="border-l-2 border-seal pl-3 font-display text-2xl text-primary"
        >
          {SITE_NAME}
        </Link>
        <nav
          aria-label="Điều hướng chính"
          className="-mx-5 flex gap-6 overflow-x-auto px-5 pb-1 lg:mx-0 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {sitePages.map((page) => (
            <Link
              key={page.to}
              to={page.to}
              className="shrink-0 border-b border-transparent pb-1 text-xs tracking-[0.18em] whitespace-nowrap text-muted-foreground uppercase transition-colors hover:text-primary"
              activeProps={{ className: "border-primary! text-primary!" }}
            >
              {page.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
