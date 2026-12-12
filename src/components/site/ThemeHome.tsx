import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { sitePages } from "@/lib/pages";
import swallow from "@/assets/swallow-branch-clean.png.asset.json";

const ROMAN = ["I", "II", "III", "IV", "V", "VI"] as const;

// Opening screen: title block on the left, six equal chapter cards on one grid to the right.
export function ThemeHome() {
  return (
    <section className="theme-home site-container">
      <img src={swallow.url} alt="" aria-hidden className="deco-swallow" />
      <div className="theme-home-title">
        <span className="theme-han" aria-hidden>
          赫和府
        </span>
        <h1>Phủ Hách Hòa</h1>
        <p className="theme-home-kicker">Triều Đại Hòa · Giới thiệu sân chơi</p>
        <p className="theme-home-sub">Sáu chương · Plot công khai · Cung thất · Tài liệu</p>
        <div className="theme-home-actions">
          <Link to="/dinh-huong" className="theme-home-enter">
            <span className="theme-seal" aria-hidden>
              赫和府印
            </span>
            Bắt đầu đọc
            <span className="theme-arrow theme-arrow-solid">
              <ArrowRight className="size-4" aria-hidden />
            </span>
          </Link>
          <Link to="/" hash="muc-luc" className="theme-home-enter theme-home-enter-plain">
            Mục lục
            <span className="theme-arrow">
              <ArrowRight className="size-4" aria-hidden />
            </span>
          </Link>
        </div>
      </div>

      <ul className="theme-cards">
        {sitePages.map((page, i) => (
          <li key={page.to}>
            <Link to={page.to} className="theme-card">
              <img
                src={page.image}
                alt={page.alt}
                width={300}
                height={240}
                {...(i > 2 ? { loading: "lazy" as const } : {})}
              />
              <small>Chương {ROMAN[i]}</small>
              <b>{page.label}</b>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
