import { Link } from "@tanstack/react-router";
import { SITE_NAME, sitePages } from "@/lib/pages";

export function SiteHeader() {
  return (
    <header className="theme-site-header">
      <div className="theme-site-header-inner">
        <Link to="/" className="theme-site-logo" aria-label={SITE_NAME}>
          <span aria-hidden>赫和府</span>
        </Link>
        <nav aria-label="Điều hướng chính" className="theme-site-nav">
          <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "is-active" }}>
            Trang chủ
          </Link>
          {sitePages.map((page) => (
            <Link key={page.to} to={page.to} activeProps={{ className: "is-active" }}>
              {page.label}
            </Link>
          ))}
          {/* The temple is an activity area, not a chapter, so it sits after the reading order. */}
          <Link to="/chinh-giac-cung" activeProps={{ className: "is-active" }}>
            Chính Giác Cung
          </Link>
          <Link to="/mat-vong" activeProps={{ className: "is-active" }}>
            Mật Vọng
          </Link>
        </nav>
      </div>
    </header>
  );
}
