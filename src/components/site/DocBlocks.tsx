import type { ReactNode } from "react";
import type { Block, Clause, Entry, Leaf, Rule } from "@/lib/docBlocks";

type Run =
  | { type: "clauses"; items: Clause[] }
  | { type: "rules"; items: Rule[] }
  | { type: "places"; items: (Clause | Entry)[] }
  | { type: "times"; items: Extract<Leaf, { kind: "time" }>[] }
  | { type: "terms"; items: Extract<Leaf, { kind: "term" | "tail" }>[] }
  | { type: "single"; block: Leaf };

const isPlace = (b: Block): boolean =>
  b.kind === "entry" || (b.kind === "clause" && b.lead !== undefined);

// Neighbouring blocks of one family share a list, so rules read as one ruled column.
function toRuns(blocks: readonly Block[]): Run[] {
  const runs: Run[] = [];
  for (const block of blocks) {
    const last = runs[runs.length - 1];
    if (isPlace(block)) {
      const place = block as Clause | Entry;
      if (last?.type === "places") last.items.push(place);
      else runs.push({ type: "places", items: [place] });
    } else if (block.kind === "clause") {
      if (last?.type === "clauses") last.items.push(block);
      else runs.push({ type: "clauses", items: [block] });
    } else if (block.kind === "rule") {
      if (last?.type === "rules") last.items.push(block);
      else runs.push({ type: "rules", items: [block] });
    } else if (block.kind === "time") {
      if (last?.type === "times") last.items.push(block);
      else runs.push({ type: "times", items: [block] });
    } else if (block.kind === "term" || block.kind === "tail") {
      if (last?.type === "terms") last.items.push(block);
      else runs.push({ type: "terms", items: [block] });
    } else if (block.kind !== "entry") {
      runs.push({ type: "single", block });
    }
  }
  return runs;
}

// Post tags such as #chinhtuyen stand out as small labels inside the sentence.
function Rich({ text }: { text: string }) {
  const parts = text.split(/(#[a-z0-9_]+)/gi);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("#") ? (
          <span key={i} className="doc-tag">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

const bodyText = "text-base leading-[1.9] text-foreground/90";

function Marker({ children }: { children: ReactNode }) {
  return (
    <span aria-hidden className="doc-marker">
      {children}
    </span>
  );
}

function ClauseItem({ clause, nested }: { clause: Clause; nested: boolean }) {
  const dotted = clause.marker.includes(".");
  return (
    <li className={dotted ? "doc-row doc-row-sub" : "doc-row"}>
      <Marker>{clause.marker}</Marker>
      <div className="min-w-0">
        {clause.title ? (
          <h3 className={nested ? "font-semibold text-foreground" : "doc-row-title"}>
            {clause.title}
          </h3>
        ) : null}
        {clause.body ? (
          <p className={`${bodyText} ${clause.title ? "mt-2" : ""}`}>
            <Rich text={clause.body} />
          </p>
        ) : null}
      </div>
    </li>
  );
}

function Runs({ blocks, nested = false }: { blocks: readonly Block[]; nested?: boolean }) {
  return (
    <>
      {toRuns(blocks).map((run, i) => {
        if (run.type === "clauses") {
          return (
            <ol key={i} className={nested ? "doc-list doc-list-nested" : "doc-list"}>
              {run.items.map((clause) => (
                <ClauseItem key={clause.raw} clause={clause} nested={nested} />
              ))}
            </ol>
          );
        }
        if (run.type === "rules") {
          return (
            <ul key={i} className="doc-list">
              {run.items.map((rule) => (
                <li key={rule.raw} className={rule.sub ? "doc-row doc-row-sub" : "doc-row"}>
                  <Marker>{rule.sub ? "+" : "◆"}</Marker>
                  <div className="min-w-0">
                    {rule.title ? <h3 className="doc-row-title">{rule.title}</h3> : null}
                    {rule.body ? (
                      <p className={`${bodyText} mt-2`}>
                        <Rich text={rule.body} />
                      </p>
                    ) : null}
                    {rule.children.length > 0 ? (
                      <div className="frame-box mt-5 space-y-4 bg-card p-5 sm:p-7">
                        <Runs blocks={rule.children} nested />
                      </div>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          );
        }
        if (run.type === "times") {
          return (
            <dl key={i} className="doc-times">
              {run.items.map((time) => (
                <div key={time.raw}>
                  <dt className="font-display text-2xl text-primary">{time.name}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-foreground/85">{time.body}</dd>
                </div>
              ))}
            </dl>
          );
        }
        if (run.type === "terms") {
          const terms = run.items.filter((t) => t.kind === "term");
          const tails = run.items.filter((t) => t.kind === "tail");
          return (
            <div key={i} className="space-y-4">
              <dl className={`grid gap-4 ${terms.length > 1 ? "sm:grid-cols-2" : ""}`}>
                {terms.map((term) => (
                  <div key={term.raw} className="doc-term">
                    <dt className="font-display text-xl leading-snug text-primary">{term.term}</dt>
                    <dd className="mt-2 text-[0.95rem] leading-[1.8] text-foreground/90">
                      {term.body}
                    </dd>
                  </div>
                ))}
              </dl>
              {tails.map((tail) => (
                <p key={tail.raw} className="doc-tail">
                  {tail.raw}
                </p>
              ))}
            </div>
          );
        }
        if (run.type === "places") {
          return (
            <div key={i} className="space-y-10">
              {run.items.map((place) => (
                <article key={place.raw} className="doc-place">
                  <Marker>{place.kind === "clause" ? place.marker : "◆"}</Marker>
                  <div className="min-w-0 space-y-5">
                    <p className={bodyText}>
                      <strong className="font-display text-[1.35rem] font-normal text-primary">
                        {place.lead}
                      </strong>{" "}
                      {place.kind === "clause" ? place.body : place.rest}
                    </p>
                    <Runs blocks={place.children} nested />
                  </div>
                </article>
              ))}
            </div>
          );
        }
        const block = run.block;
        if (block.kind === "heading") {
          return block.level === 1 ? (
            <h3 key={i} id={block.id} className="doc-heading-major">
              <span>{block.raw}</span>
            </h3>
          ) : (
            <h3 key={i} id={block.id} className="doc-heading">
              {block.raw}
            </h3>
          );
        }
        if (block.kind === "note") {
          return (
            <aside key={i} className="frame-box bg-card p-6 sm:p-7">
              <p className="label-caps">{block.label}</p>
              <p className="mt-2 text-base leading-[1.85] font-medium text-foreground">
                {block.body}
              </p>
            </aside>
          );
        }
        if (block.kind === "example") {
          return (
            <p key={i} className="doc-example">
              {block.raw}
            </p>
          );
        }
        return (
          <p key={i} className={bodyText}>
            <Rich text={block.raw} />
          </p>
        );
      })}
    </>
  );
}

// A section made only of prose reads as a story page: opening line, drop cap, closing question.
function Story({ blocks }: { blocks: readonly Block[] }) {
  const texts = blocks.map((b) => b.raw);
  const first = texts[0] ?? "";
  const last = texts[texts.length - 1] ?? "";
  const hasOpening = texts.length > 2 && first.length <= 130;
  const hasClosing = texts.length > 2 && last.length <= 170 && last.trim().endsWith("?");
  const middle = texts.slice(hasOpening ? 1 : 0, hasClosing ? -1 : undefined);
  return (
    <>
      {hasOpening ? <p className="doc-opening">{first}</p> : null}
      {middle.map((text, i) => (
        <p key={text} className={`${bodyText} ${i === 0 ? "doc-dropcap" : ""}`}>
          {text}
        </p>
      ))}
      {hasClosing ? <p className="doc-closing">{last}</p> : null}
    </>
  );
}

export function DocBlocks({ blocks }: { blocks: readonly Block[] }) {
  if (blocks.length > 0 && blocks.every((b) => b.kind === "para")) return <Story blocks={blocks} />;
  const headings = blocks.filter((b) => b.kind === "heading");
  return (
    <>
      {headings.length >= 4 ? (
        <nav aria-label="Các khu trong mục này" className="doc-jump">
          {headings.map((h) => (
            <a key={h.id} href={`#${h.id}`}>
              {h.raw}
            </a>
          ))}
        </nav>
      ) : null}
      <Runs blocks={blocks} />
    </>
  );
}
