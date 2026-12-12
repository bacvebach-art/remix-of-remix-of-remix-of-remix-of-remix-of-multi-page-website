import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { TempleAccount } from "@/components/temple/TempleAccount";
import { useTempleState } from "@/components/temple/useTemple";
import { useMv } from "@/components/mat-vong/useMv";
import lantern from "@/assets/paper-lantern.png.asset.json";

export const Route = createFileRoute("/mat-vong")({ component: MvLayout });
function MvLayout() {
  const { state: temple } = useTempleState();
  const { user, state } = useMv();
  return <div className="temple py-10 lg:py-14"><div className="doc-container deco-host"><img src={lantern.url} alt="" aria-hidden className="deco-corner deco-lantern" />
    <p className="theme-han" lang="zh" aria-hidden>密望</p><p className="font-display text-4xl leading-tight text-primary sm:text-5xl">Mật Vọng</p>
    <nav className="ref-tabs temple-tabs" aria-label="Hoạt động Mật Vọng"><Link to="/mat-vong" activeOptions={{exact:true}}>Tổng quan</Link><Link to="/mat-vong/dieu-tra">Phát lệnh điều tra</Link><Link to="/mat-vong/tin-don">Tin đồn</Link><Link to="/mat-vong/suy-luan">Suy luận</Link>{temple?.isAdmin ? <Link to="/mat-vong/qtv">QTV Mật Vọng</Link> : null}</nav>
    <div className="frame-box paper-surface ref-page temple-sheet"><TempleAccount area="mat-vong" />{user ? <div className="mv-account"><strong>{state?.tokens ?? "–"} Mật Vọng lệnh</strong><span>{state?.mainline ? "Chính tuyến · QTV đã xác nhận" : "Chưa có quyền chính tuyến"}</span><Link to="/chinh-giac-cung/vong-quay" className="temple-link">Thiên Quan Tứ Phúc</Link></div> : null}<Outlet /></div>
  </div></div>;
}