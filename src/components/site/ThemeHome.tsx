import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { sitePages } from "@/lib/pages";

export function ThemeHome() {
  return (
    <section className="theme-home">
      <span className="theme-han" aria-hidden>
        赫和府
      </span>
      <div className="theme-home-title">
        <p className="label-caps">Giới thiệu sân chơi · Triều Đại Hòa</p>
        <h1 aria-label="Phủ Hách Hòa">
          <span>Phủ</span>
          <span>Hách</span>
          <span>Hòa</span>
        </h1>
        <p className="theme-home-intro">
          Tại đây, nhân sĩ có thể trực tiếp tham gia điều tra hoặc bất chợt nhận ra mình đang đứng
          ngay ngã ba của một vụ án lớn.
        </p>
        <div className="reference-actions">
          <Link to="/dinh-huong">
            Bắt đầu đọc <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link to="/" hash="muc-luc">
            Xem mục lục <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
      <div className="theme-home-gallery" aria-label="Các chương trong sách phủ">
        {sitePages.map((page, i) => (
          <Link key={page.to} to={page.to} className={`theme-book theme-book-${i + 1}`}>
            <img
              src={page.image}
              alt={page.alt}
              width={300}
              height={300}
              loading={i < 3 ? "eager" : "lazy"}
            />
            <span className="theme-book-title">{page.label}</span>
            <span className="theme-book-order">Chương {page.order}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
