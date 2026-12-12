import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { TempleAccount } from "@/components/temple/TempleAccount";
import { useTempleState } from "@/components/temple/useTemple";
import pine from "@/assets/pine-sprig.png.asset.json";

export const Route = createFileRoute("/chinh-giac-cung")({
  component: TempleLayout,
});

function TempleLayout() {
  const { state } = useTempleState();
  return (
    <div className="temple py-10 lg:py-14">
      <div className="doc-container deco-host">
        <img src={pine.url} alt="" aria-hidden className="deco-corner deco-pine" />
        <p className="theme-han" lang="zh" aria-hidden>
          正覺宮
        </p>
        <p className="font-display text-4xl leading-tight text-primary sm:text-5xl">Chính Giác Cung</p>
        <nav className="ref-tabs temple-tabs" aria-label="Hoạt động Chính Giác Cung">
          <Link to="/chinh-giac-cung" activeOptions={{ exact: true }}>
            Tổng quan
          </Link>
          <Link to="/chinh-giac-cung/vong-quay">Thiên Quan Tứ Phúc</Link>
          <Link to="/chinh-giac-cung/dang-huong">Đảnh lễ dâng hương</Link>
          <Link to="/chinh-giac-cung/xin-xam">Xin xăm</Link>
          {state?.isAdmin ? <Link to="/chinh-giac-cung/qtv">QTV</Link> : null}
        </nav>
        <div className="frame-box paper-surface ref-page temple-sheet">
          <TempleAccount />
          <Outlet />
        </div>
      </div>
    </div>
  );
}
