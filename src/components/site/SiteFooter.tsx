import { Link } from "@tanstack/react-router";
import { SITE_NAME, sitePages } from "@/lib/pages";

export function SiteFooter() {
  return (
    <footer className="border-t border-primary/40 bg-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:px-10">
        <div>
          <p className="border-l-2 border-seal pl-4 font-display text-3xl text-gold-soft">
            {SITE_NAME}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Bối cảnh của sảnh đặt tại triều Đại Hòa – một vương triều giả tưởng hoàn toàn do BQT gầy
            dựng.
          </p>
          <p className="label-caps mt-6">Triều Đại Hòa</p>
        </div>
        <ul className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3">
          {sitePages.map((page) => (
            <li key={page.to}>
              <Link to={page.to} className="group block">
                <span className="block text-xs tracking-[0.3em] text-primary/70">{page.order}</span>
                <span className="mt-1 block font-display text-xl text-foreground transition-colors group-hover:text-primary">
                  {page.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
