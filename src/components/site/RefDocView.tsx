import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { RefBlock, RefDoc, RefRun } from "@/content/reference/types";

type Neighbour = { slug: string; title: string } | undefined;

function Runs({ runs }: { runs: readonly RefRun[] }) {
  return (
    <>{runs.map((run, i) => (typeof run === "string" ? run : <strong key={i}>{run.b}</strong>))}</>
  );
}

const plain = (runs: readonly RefRun[]) =>
  runs.map((run) => (typeof run === "string" ? run : run.b)).join("");
const isBoldOnly = (runs: readonly RefRun[]) =>
  runs.length > 0 && runs.every((run) => typeof run !== "string" || run.trim() === "");

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
// The source numbers these one-line list items; the number is part of the heading.
function ordinal(kind: string, n: number) {
  if (kind === "A") return String.fromCharCode(64 + n);
  if (kind === "a") return String.fromCharCode(96 + n);
  if (kind === "I") return ROMAN[n - 1] ?? String(n);
  if (kind === "i") return (ROMAN[n - 1] ?? String(n)).toLowerCase();
  return String(n);
}
const listType = (kind: string) =>
  kind === "A" || kind === "a" || kind === "I" || kind === "i" ? kind : "1";

function Block({ block, id }: { block: RefBlock; id: string }) {
  if (block.t === "h") {
    if (block.l === 1) {
      return (
        <h2 id={id} className="doc-heading-major">
          <span>{block.x}</span>
        </h2>
      );
    }
    return block.l === 2 ? (
      <h3 id={id} className="doc-heading">
        {block.x}
      </h3>
    ) : (
      <h4 id={id} className="ref-subheading">
        {block.x}
      </h4>
    );
  }
  if (block.t === "p") {
    return (
      <p className="text-base leading-[1.9] text-foreground/90">
        <Runs runs={block.r} />
      </p>
    );
  }
  if (block.t === "l") {
    const first = block.i[0];
    if (block.o && block.i.length === 1 && first && isBoldOnly(first)) {
      return (
        <h3 id={id} className="doc-heading">
          {ordinal(block.o, block.s ?? 1)}. {plain(first)}
        </h3>
      );
    }
    const items = block.i.map((item, i) => (
      <li key={i}>
        <Runs runs={item} />
      </li>
    ));
    const indent = block.d ? "ref-list ref-list-deep" : "ref-list";
    return block.o ? (
      <ol className={`${indent} ref-list-ordered`} start={block.s ?? 1} type={listType(block.o)}>
        {items}
      </ol>
    ) : (
      <ul className={indent}>{items}</ul>
    );
  }
  const head = block.h ? block.rows[0] : undefined;
  const body = block.h ? block.rows.slice(1) : block.rows;
  const columns = Math.max(...block.rows.map((row) => row.reduce((n, c) => n + (c.cs ?? 1), 0)));
  return (
    <div className="ref-table-scroll" tabIndex={0} role="region" aria-label="Bảng">
      <table className={columns >= 5 ? "ref-table ref-table-wide" : "ref-table"}>
        {head ? (
          <thead>
            <tr>
              {head.map((cell, i) => (
                <th key={i} scope="col" colSpan={cell.cs} rowSpan={cell.rs}>
                  {cell.p.map((runs, j) => (
                    <p key={j}>{plain(runs)}</p>
                  ))}
                </th>
              ))}
            </tr>
          </thead>
        ) : null}
        <tbody>
          {body.map((row, r) => (
            <tr key={r}>
              {row.map((cell, i) => (
                <td key={i} colSpan={cell.cs} rowSpan={cell.rs}>
                  {cell.p.map((runs, j) => (
                    <p key={j}>
                      <Runs runs={runs} />
                    </p>
                  ))}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function RefDocView({ doc, prev, next }: { doc: RefDoc; prev: Neighbour; next: Neighbour }) {
  const ids = doc.blocks.map((_, i) => `muc-${i + 1}`);
  // Jump list: the document's own major headings, or the next level when it has only one.
  const level = (l: number) =>
    doc.blocks.flatMap((b, i) => (b.t === "h" && b.l === l ? [{ id: ids[i] ?? "", x: b.x }] : []));
  const jumps = level(1).length >= 3 ? level(1) : level(2).length >= 3 ? level(2) : [];

  return (
    <article className="paper-surface">
      <header className="doc-container pt-12 lg:pt-16">
        <Link to="/van-hanh" className="label-caps inline-flex items-center gap-2 hover:underline">
          <ArrowLeft className="size-4" aria-hidden />
          Tài liệu · {doc.group}
        </Link>
        <h1 className="mt-5 font-display text-4xl leading-tight text-balance text-primary sm:text-5xl">
          {doc.title}
        </h1>
      </header>

      <div className="doc-container py-10 lg:py-14">
        <div className="frame-box ref-page">
          {jumps.length > 0 ? (
            <nav aria-label="Các mục trong tài liệu" className="doc-jump">
              {jumps.map((jump) => (
                <a key={jump.id} href={`#${jump.id}`}>
                  {jump.x}
                </a>
              ))}
            </nav>
          ) : null}
          {doc.blocks.map((block, i) => (
            <Block key={i} block={block} id={ids[i] ?? ""} />
          ))}
        </div>
      </div>

      <nav aria-label="Tài liệu trước và tài liệu sau" className="doc-container pb-12 lg:pb-16">
        <div className="grid gap-4 sm:grid-cols-2">
          {prev ? (
            <Link
              to="/tai-lieu/$slug"
              params={{ slug: prev.slug }}
              className="group flex items-center gap-4 frame-box bg-card/40 p-6 transition-colors hover:bg-card"
            >
              <ArrowLeft className="size-5 shrink-0 text-primary" aria-hidden />
              <span className="min-w-0">
                <span className="label-caps block">Tài liệu trước</span>
                <span className="mt-2 block font-display text-2xl text-foreground group-hover:text-primary">
                  {prev.title}
                </span>
              </span>
            </Link>
          ) : (
            <span aria-hidden className="hidden sm:block" />
          )}
          {next ? (
            <Link
              to="/tai-lieu/$slug"
              params={{ slug: next.slug }}
              className="group flex items-center justify-end gap-4 frame-box bg-card/40 p-6 text-right transition-colors hover:bg-card"
            >
              <span className="min-w-0">
                <span className="label-caps block">Tài liệu sau</span>
                <span className="mt-2 block font-display text-2xl text-foreground group-hover:text-primary">
                  {next.title}
                </span>
              </span>
              <ArrowRight className="size-5 shrink-0 text-primary" aria-hidden />
            </Link>
          ) : (
            <Link
              to="/van-hanh"
              className="group flex items-center justify-end gap-4 frame-box bg-card/40 p-6 text-right transition-colors hover:bg-card"
            >
              <span className="min-w-0">
                <span className="label-caps block">Hết</span>
                <span className="mt-2 block font-display text-2xl text-foreground group-hover:text-primary">
                  Về mục Tài liệu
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
