export type DocSection = {
  roman: string;
  title: string;
  note?: string;
  paragraphs: string[];
  audience: "web" | "both";
  // A link opens its page on this site when `page` is set, otherwise the source document.
  links?: { label: string; group?: string; url?: string; page?: string }[];
  images?: { src: string; alt: string; caption: string }[];
};
