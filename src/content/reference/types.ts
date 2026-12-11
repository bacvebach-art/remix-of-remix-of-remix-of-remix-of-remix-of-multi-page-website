// Reference documents keep the source structure: headings, paragraphs, lists and tables.
export type RefRun = string | { b: string };
export type RefCell = { p: RefRun[][]; rs?: number; cs?: number };
export type RefBlock =
  | { t: "h"; l: number; x: string }
  | { t: "p"; r: RefRun[] }
  | { t: "l"; i: RefRun[][]; o?: string; s?: number; d?: number }
  | { t: "tb"; rows: RefCell[][]; h?: boolean };
export type RefDoc = { slug: string; title: string; group: string; blocks: RefBlock[] };
