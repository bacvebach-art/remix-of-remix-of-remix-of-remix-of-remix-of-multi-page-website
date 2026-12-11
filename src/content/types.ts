export type DocSection = {
  roman: string;
  title: string;
  note?: string;
  paragraphs: string[];
  audience: "web" | "both";
  links?: { label: string; url: string; group?: string }[];
  images?: { src: string; alt: string; caption: string }[];
};
