import type { ReactNode } from "react";

// Every painting hangs in the same notched-corner window with gold / paper / gold mounting.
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
  const windowClass = "window-antique";
  return (
    <div className={className}>
      <div
        className={`art-window ${shape === "square" ? "aspect-square" : "aspect-[3/4]"}`}
      >
        <div className={`art-window-gold ${windowClass}`}>
          <div className={`art-window-mat ${windowClass}`}>
            <div className={`art-window-inner ${windowClass}`}>
              <div className={`art-window-image overflow-hidden ${windowClass}`}>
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
