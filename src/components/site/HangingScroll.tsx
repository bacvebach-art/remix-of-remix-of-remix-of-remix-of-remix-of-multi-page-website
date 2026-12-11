import type { ReactNode } from "react";

// Paintings are cut to one of three round shapes with one hairline outline; no mount or rods.
export type ArtShape = "oval" | "round" | "capsule";
const RATIO: Record<ArtShape, string> = {
  oval: "aspect-[3/4]",
  round: "aspect-square",
  capsule: "aspect-[2/3]",
};
export function HangingScroll({
  src,
  alt,
  shape = "oval",
  priority = false,
  caption,
  className = "",
}: {
  src: string;
  alt: string;
  shape?: ArtShape;
  priority?: boolean;
  detailSrc?: string;
  detailAlt?: string;
  vignette?: boolean;
  caption?: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className={`art-window art-${shape} ${RATIO[shape]}`}>
        <div className="art-window-gold">
          <div className="art-window-mat">
            <div className="art-window-inner">
              <div className="art-window-image overflow-hidden">
                <img
                  src={src}
                  alt={alt}
                  width={900}
                  height={1125}
                  {...(priority
                    ? { fetchPriority: "high" as const }
                    : { loading: "lazy" as const })}
                  className="transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {caption ? <div className="pt-6">{caption}</div> : null}
    </div>
  );
}
