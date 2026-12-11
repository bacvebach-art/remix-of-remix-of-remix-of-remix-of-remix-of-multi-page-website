import type { ReactNode } from "react";

// Every painting is cut to the same shape with one hairline outline; no mount or rods.
export function HangingScroll({
  src,
  alt,
  shape = "tall",
  priority = false,
  caption,
  className = "",
}: {
  src: string;
  alt: string;
  shape?: "tall" | "square";
  priority?: boolean;
  detailSrc?: string;
  detailAlt?: string;
  vignette?: boolean;
  caption?: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className={`art-window ${shape === "square" ? "aspect-square" : "aspect-[3/4]"}`}>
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
