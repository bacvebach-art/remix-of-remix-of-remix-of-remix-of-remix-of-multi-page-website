import type { ReactNode } from "react";
import { WordColumn } from "./WordColumn";

// The reference's horizontal hand scroll on a light page, with a dark title margin.
export function EdictScroll({
  image,
  alt,
  width,
  height,
  slip,
  seal,
  children,
}: {
  image: string;
  alt: string;
  width: number;
  height: number;
  slip: string;
  seal: [string, string];
  children: ReactNode;
}) {
  return (
    <div className="theme-edict">
      <div className="theme-edict-painting">
        <img
          src={image}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          className="theme-edict-image"
        />
        <div aria-hidden className="theme-edict-roller" />
      </div>
      <div className="theme-edict-copy">
        {children}
        <span aria-hidden className="theme-edict-seal">
          {seal[0]}
          <br />
          {seal[1]}
        </span>
      </div>
      <p className="theme-edict-slip">
        <WordColumn text={slip} />
      </p>
    </div>
  );
}
