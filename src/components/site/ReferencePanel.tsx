import type { ReactNode } from "react";
import floral from "@/assets/bamboo-sparrows.png.asset.json";
import court from "@/assets/pomegranate-bird.png.asset.json";
import { HangingScroll, type ArtShape } from "./HangingScroll";

export type ReferenceLayout = "center" | "horizontal" | "vertical";
// Each composition has its own round shape so pages vary while staying in one family.
const SHAPE: Record<ReferenceLayout, ArtShape> = {
  center: "round",
  horizontal: "oval",
  vertical: "capsule",
};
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
        shape={SHAPE[layout]}
        priority={priority}
        className="reference-painting" />
      <div className="reference-copy">{children}</div>
      <img src={floral.url} alt="" loading="lazy" className="reference-floral" />
      <img src={court.url} alt="" loading="lazy" className="reference-court" />
    </div>
  );
}
