import { Link } from "@tanstack/react-router";
import { sitePages } from "@/lib/pages";
import { WordColumn } from "./WordColumn";

const ROMAN = ["I", "II", "III", "IV", "V", "VI"] as const;

export function ChapterShelf() {
  return (
    <section id="muc-luc" className="theme-shelf-section scroll-mt-6">
      <header className="theme-shelf-heading">
        <h2 aria-label="Mục lục sáu chương">
          <span className="theme-shelf-han" aria-hidden>
            目錄
          </span>
          Sáu chương
        </h2>
        <p className="theme-shelf-hint">Kéo ngang để xem tiếp →</p>
      </header>
      <div className="theme-shelf" tabIndex={0} role="region" aria-label="Mục lục sáu chương">
        <ol className="theme-shelf-strip">
          {sitePages.map((page, i) => (
            <li key={page.to} className={Math.floor(i / 2) % 2 === 1 ? "shelf-rise" : "shelf-hang"}>
              <Link to={page.to} className="theme-shelf-link">
                <div className="theme-shelf-book">
                  <span className="theme-shelf-tag">
                    <WordColumn text={page.label} />
                  </span>
                  <img src={page.image} alt={page.alt} width={176} height={206} loading="lazy" />
                  <span className="theme-shelf-foot">
                    <b>Chương {ROMAN[i]}</b>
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
