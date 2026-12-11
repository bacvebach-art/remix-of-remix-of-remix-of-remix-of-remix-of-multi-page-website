import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { DocSection } from "@/content/types";
import { sitePages, type SitePath } from "@/lib/pages";
import { ReferencePanel } from "./ReferencePanel";
import { DocBlocks } from "./DocBlocks";
import { toBlocks } from "@/lib/docBlocks";

// Links keep the grouping of the source index: one row per master document.
function groupLinks(links: NonNullable<DocSection["links"]>) {
  const groups: { name: string; links: typeof links }[] = [];
  for (const link of links) {
    const name = link.group ?? "";
    const group = groups.find((g) => g.name === name);
    if (group) group.links.push(link);
    else groups.push({ name, links: [link] });
  }
  return groups;
}

export function DocPage({ to, sections }: { to: SitePath; sections: DocSection[] }) {
  const index = sitePages.findIndex((p) => p.to === to);
  const page = sitePages[index];
  if (!page) return null;
  const prev = sitePages[index - 1];
  const next = sitePages[index + 1];

  return (
    <article>
      <header>
        <ReferencePanel
          layout={index % 3 === 0 ? "center" : index % 3 === 1 ? "horizontal" : "vertical"}
          image={page.image}
          alt={page.alt}
          title={page.title}
          label={`Chương ${page.order} · ${page.label}`}
          priority
          heading="h1"
        >
          <p>{page.blurb}</p>
        </ReferencePanel>
      </header>

      {/* Each section is one ruled book page: the numeral in the margin column, the text beside it */}
      <div className="paper-surface space-y-10 py-12 lg:space-y-14 lg:py-20">
        {sections.map((section) => (
          <section key={section.roman} className="doc-container">
            <div className="reference-section frame-box">
              <p aria-hidden className="reference-section-margin">
                {section.roman}
              </p>
              <div className="reference-section-page">
                <h2 className="font-display text-3xl leading-tight font-medium text-balance text-primary sm:text-4xl">
                  {section.title}
                </h2>
                {section.note ? <p className="label-caps mt-4">{section.note}</p> : null}
                <div className="mt-8 space-y-7">
                  <DocBlocks blocks={toBlocks(section.paragraphs)} />
                  {section.links ? (
                    <div className="doc-links">
                      {groupLinks(section.links).map((group) => (
                        <div key={group.name} className="doc-links-row">
                          {group.name ? (
                            <h3 className="font-display text-2xl leading-tight text-primary">
                              {group.name}
                            </h3>
                          ) : null}
                          <ul className="grid gap-x-8 sm:grid-cols-2">
                            {group.links.map((link) => (
                              <li key={link.label}>
                                {link.page ? (
                                  <Link
                                    to="/tai-lieu/$slug"
                                    params={{ slug: link.page }}
                                    className="flex items-start justify-between gap-3 border-b border-border py-3 text-foreground transition-colors hover:text-primary"
                                  >
                                    <span>{link.label}</span>
                                    <ArrowRight
                                      className="mt-1 size-4 shrink-0 text-primary"
                                      aria-hidden
                                    />
                                  </Link>
                                ) : (
                                  <a
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-start justify-between gap-3 border-b border-border py-3 text-foreground transition-colors hover:text-primary"
                                  >
                                    <span>
                                      {link.label}
                                      <span className="ml-2 text-xs text-muted-foreground">
                                        Google Docs
                                      </span>
                                    </span>
                                    <ArrowUpRight
                                      className="mt-1 size-4 shrink-0 text-primary"
                                      aria-hidden
                                    />
                                  </a>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  {section.images?.map((image) => (
                    <figure key={image.src} className="mt-10">
                      <a
                        href={image.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Mở sơ đồ cung thất"
                        className="frame-box block p-2.5"
                      >
                        <img
                          src={image.src}
                          alt={image.alt}
                          width={1418}
                          height={591}
                          loading="lazy"
                          className="h-auto w-full"
                        />
                      </a>
                      <figcaption className="mt-3 text-center text-sm text-muted-foreground">
                        {image.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <nav aria-label="Chương trước và chương sau" className="paper-surface py-12 lg:py-16">
        <div className="doc-container grid gap-4 sm:grid-cols-2">
          {prev ? (
            <Link
              to={prev.to}
              className="group flex items-center gap-4 frame-box bg-card/40 p-6 transition-colors hover:bg-card"
            >
              <ArrowLeft className="size-5 shrink-0 text-primary" aria-hidden />
              <span className="min-w-0">
                <span className="label-caps block">Chương trước</span>
                <span className="mt-2 block font-display text-2xl text-foreground group-hover:text-primary">
                  {prev.label}
                </span>
              </span>
            </Link>
          ) : (
            <Link
              to="/"
              className="group flex items-center gap-4 frame-box bg-card/40 p-6 transition-colors hover:bg-card"
            >
              <ArrowLeft className="size-5 shrink-0 text-primary" aria-hidden />
              <span className="min-w-0">
                <span className="label-caps block">Quay lại</span>
                <span className="mt-2 block font-display text-2xl text-foreground group-hover:text-primary">
                  Trang chủ
                </span>
              </span>
            </Link>
          )}
          {next ? (
            <Link
              to={next.to}
              className="group flex items-center justify-end gap-4 frame-box bg-card/40 p-6 text-right transition-colors hover:bg-card"
            >
              <span className="min-w-0">
                <span className="label-caps block">Chương sau</span>
                <span className="mt-2 block font-display text-2xl text-foreground group-hover:text-primary">
                  {next.label}
                </span>
              </span>
              <ArrowRight className="size-5 shrink-0 text-primary" aria-hidden />
            </Link>
          ) : (
            <Link
              to="/"
              className="group flex items-center justify-end gap-4 frame-box bg-card/40 p-6 text-right transition-colors hover:bg-card"
            >
              <span className="min-w-0">
                <span className="label-caps block">Hết</span>
                <span className="mt-2 block font-display text-2xl text-foreground group-hover:text-primary">
                  Về trang chủ
                </span>
              </span>
              <ArrowRight className="size-5 shrink-0 text-primary" aria-hidden />
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}
