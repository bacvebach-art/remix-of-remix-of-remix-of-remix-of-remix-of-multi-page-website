import { Link } from "@tanstack/react-router";
import { sitePages } from "@/lib/pages";
import { WordColumn } from "./WordColumn";

export function ChapterShelf() {
  return (
    <section id="muc-luc" className="theme-shelf-section scroll-mt-24">
      <header className="theme-shelf-heading">
        <p className="label-caps">Phủ Hách Hòa · Thông tin chung</p>
        <h2>
          Mục lục <span>Sáu chương</span>
        </h2>
      </header>
      <div className="theme-shelf" tabIndex={0} role="region" aria-label="Mục lục sáu chương">
        <ol className="theme-shelf-strip">
          {sitePages.map((page, i) => (
            <li key={page.to} className={i % 3 === 2 ? "shelf-rise" : "shelf-hang"}>
              <Link to={page.to} className="theme-shelf-link">
                <div className="theme-shelf-book">
                  <span className="theme-shelf-tag">
                    <WordColumn text={page.label} />
                  </span>
                  <img src={page.image} alt={page.alt} width={180} height={180} loading="lazy" />
                  <span className="theme-shelf-foot">
                    <b>Chương {page.order}</b>
                    {page.label}
                  </span>
                </div>
                <p className="theme-shelf-aside">{page.blurb}</p>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
