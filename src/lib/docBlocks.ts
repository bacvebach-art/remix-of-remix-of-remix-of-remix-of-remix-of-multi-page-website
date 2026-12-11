// Turns a section's source paragraphs into layout blocks without changing a word:
// every leaf keeps its original string in `raw`.

export type Leaf =
  | { kind: "heading"; raw: string; level: 1 | 2; id: string }
  | { kind: "para"; raw: string; lead?: string }
  | { kind: "note"; raw: string; label: string; body: string }
  | { kind: "example"; raw: string }
  | { kind: "time"; raw: string; name: string; body: string }
  | { kind: "term"; raw: string; term: string; body: string }
  | { kind: "tail"; raw: string };

export type Clause = {
  kind: "clause";
  raw: string;
  marker: string;
  title?: string;
  body?: string;
  lead?: string;
  children: Block[];
};
export type Rule = {
  kind: "rule";
  raw: string;
  sub: boolean;
  title?: string;
  body?: string;
  children: Block[];
};
export type Entry = { kind: "entry"; raw: string; lead: string; rest: string; children: Block[] };
export type Block = Leaf | Clause | Rule | Entry;

const slug = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// "Title: body" when the part before the first colon is short enough to be a title.
const splitTitle = (text: string, max: number): [string, string] | undefined => {
  const at = text.indexOf(":");
  if (at < 2 || at > max) return undefined;
  return [text.slice(0, at).trim(), text.slice(at + 1).trim()];
};

const PLACE = /^(.+? (?:tiểu viên|[Đđ]ại cung|cung))\s+(?=\S)/;

function classify(raw: string): Block {
  if (/^\*?LƯU Ý:/.test(raw)) {
    const text = raw.replace(/^\*/, "");
    return { kind: "note", raw, label: "Lưu ý", body: text.slice(text.indexOf(":") + 1).trim() };
  }
  if (/^(Ví dụ|Chẳng hạn)/.test(raw)) return { kind: "example", raw };

  const rule = raw.match(/^([-+]) (.*)$/);
  if (rule) {
    const text = rule[2] ?? "";
    const parts = splitTitle(text, 90);
    const base = { kind: "rule" as const, raw, sub: rule[1] === "+", children: [] };
    if (parts && parts[1]) return { ...base, title: parts[0], body: parts[1] };
    return { ...base, title: text.replace(/:\s*$/, "") };
  }

  const clause = raw.match(/^(\d+(?:\.\d+)*)[.,] (.*)$/);
  if (clause) {
    const marker = clause[1] ?? "";
    const text = clause[2] ?? "";
    const base = { kind: "clause" as const, raw, marker, children: [] };
    const parts = splitTitle(text, 90);
    if (parts) return { ...base, title: parts[0], body: parts[1] };
    if (text.length <= 45) return { ...base, title: text };
    const place = text.match(PLACE);
    if (place?.[1]) return { ...base, lead: place[1], body: text.slice(place[1].length).trim() };
    return { ...base, body: text };
  }

  const time = raw.match(/^(Tảo|Ngọ|Vãn|Dạ):\s*(.*)$/);
  if (time) return { kind: "time", raw, name: time[1] ?? "", body: time[2] ?? "" };

  if (raw.length <= 45 && !/[.?!:;,]/.test(raw)) {
    return { kind: "heading", raw, level: raw === raw.toUpperCase() ? 1 : 2, id: slug(raw) };
  }

  const term = raw.match(/^([^:.,]{2,32}):\s*(.+)$/);
  if (term) return { kind: "term", raw, term: term[1] ?? "", body: term[2] ?? "" };

  const palace = raw.match(/^(.+? [Đđ]ại cung)\s+(?=\S)/);
  if (palace?.[1]) {
    return {
      kind: "entry",
      raw,
      lead: palace[1],
      rest: raw.slice(palace[1].length).trim(),
      children: [],
    };
  }
  return { kind: "para", raw };
}

const isPlaceEntry = (b: Block) => b.kind === "entry" || (b.kind === "clause" && !!b.lead);

export function toBlocks(paragraphs: readonly string[]): Block[] {
  const flat = paragraphs.map(classify);
  // A short line right after a list of named halls closes that list.
  flat.forEach((block, i) => {
    const before = flat[i - 1];
    if (
      block.kind === "para" &&
      block.raw.length <= 170 &&
      (before?.kind === "term" || before?.kind === "tail")
    ) {
      flat[i] = { kind: "tail", raw: block.raw };
    }
  });

  const out: Block[] = [];
  let open: Clause | Rule | Entry | undefined;
  for (const block of flat) {
    if (open) {
      const nests =
        open.kind === "rule"
          ? block.kind === "clause" || block.kind === "time"
          : block.kind !== "heading" && !isPlaceEntry(block);
      if (nests) {
        open.children.push(block);
        continue;
      }
      open = undefined;
    }
    out.push(block);
    if (isPlaceEntry(block) && block.kind !== "para") open = block as Clause | Entry;
    else if (block.kind === "rule" && /:\s*$/.test(block.raw)) open = block;
  }
  return out;
}

// Source strings in reading order; used to prove the layout drops nothing.
export function flattenRaw(blocks: readonly Block[]): string[] {
  return blocks.flatMap((b) => ("children" in b ? [b.raw, ...flattenRaw(b.children)] : [b.raw]));
}
