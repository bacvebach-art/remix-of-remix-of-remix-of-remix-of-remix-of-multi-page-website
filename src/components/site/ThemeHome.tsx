import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { sitePages } from "@/lib/pages";

const ROMAN = ["I", "II", "III", "IV", "V", "VI"] as const;
const front = sitePages.slice(0, 3);
const back = sitePages.slice(3);

export function ThemeHome() {
  return (
    <section className="theme-home">
      <span className="theme-han" aria-hidden>
        赫和府
      </span>
      <div className="theme-home-title">
        <div className="theme-home-head">
          <h1 aria-label="Phủ Hách Hòa">
            <span>Phủ</span>
            <span>Hách</span>
            <span>Hòa</span>
          </h1>
          <p className="theme-home-kicker">
            Triều Đại Hòa
            <br />
            Giới thiệu
            <br />
            sân chơi
          </p>
        </div>
        <p className="theme-home-sub">Sáu chương · Plot công khai · Cung thất · Tài liệu</p>
        <Link to="/dinh-huong" className="theme-home-enter">
          <span className="theme-seal" aria-hidden>
            赫和府印
          </span>
          Bắt đầu đọc
          <span className="theme-arrow theme-arrow-solid">
            <ArrowRight className="size-4" aria-hidden />
          </span>
        </Link>
      </div>

      <div className="theme-home-books">
        <Link to="/" hash="muc-luc" className="theme-home-label">
          <span className="theme-home-label-han" aria-hidden>
            秘錄
          </span>
          <span>
            Mục lục
            <br />
            Sáu chương
            <br />I – VI
          </span>
          <span className="theme-arrow">
            <ArrowRight className="size-4" aria-hidden />
          </span>
        </Link>
        <div className="theme-stack">
          {front.map((page, i) => (
            <Link key={page.to} to={page.to} className={`theme-card theme-card-${i + 1}`}>
              <img src={page.image} alt={page.alt} width={300} height={240} />
              <b>{page.label}</b>
              <small>Chương {ROMAN[i]}</small>
              <p className="line-clamp-5">{page.blurb}</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="theme-home-side">
        <Link to="/cot-truyen" className="theme-home-label">
          <span>
            {back.map((page) => (
              <span key={page.to} className="block">
                {page.label}
              </span>
            ))}
          </span>
          <span className="theme-arrow">
            <ArrowRight className="size-4" aria-hidden />
          </span>
        </Link>
        <div className="theme-minis">
          {back.map((page, i) => (
            <Link key={page.to} to={page.to} className={`theme-mini theme-mini-${i + 1}`}>
              <img src={page.image} alt={page.alt} width={300} height={240} loading="lazy" />
              <span>{page.label}</span>
              <small>Chương {ROMAN[i + 3]}</small>
            </Link>
          ))}
        </div>
      </div>

      <nav className="theme-home-foot" aria-label="Lối tắt">
        <Link to="/" hash="muc-luc">
          Mục lục
        </Link>
        <Link to="/cot-truyen">Cốt truyện</Link>
        <Link to="/van-hanh">Tài liệu</Link>
      </nav>
    </section>
  );
}
