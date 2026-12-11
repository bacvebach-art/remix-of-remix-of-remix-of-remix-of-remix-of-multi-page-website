import type { ReactNode } from "react";
import floral from "@/assets/peony-crane.png.asset.json";
import court from "@/assets/palace-terrace.png.asset.json";
import { HangingScroll } from "./HangingScroll";

export type ReferenceLayout = "center" | "horizontal" | "vertical";
export function ReferencePanel({
  layout,
  image,
  alt,
  title,
  label,
  children,
  priority = false,
  heading = "h2",
}: {
  layout: ReferenceLayout;
  image: string;
  alt: string;
  title: string;
  label: string;
  children: ReactNode;
  priority?: boolean;
  heading?: "h1" | "h2";
}) {
  const Heading = heading;
  return (
    <div className={`reference-panel reference-${layout}`}>
      <img src={image} alt="" className="reference-texture" />
      <div className="reference-heading">
        <p className="reference-label">{label}</p>
        <Heading>{title}</Heading>
      </div>
      <HangingScroll
        src={image}
        alt={alt}
        priority={priority}
        className="reference-painting"
      />
      <div className="reference-copy">{children}</div>
      <img src={floral.url} alt="" loading="lazy" className="reference-floral" />
      <img src={court.url} alt="" loading="lazy" className="reference-court" />
    </div>
  );
}
