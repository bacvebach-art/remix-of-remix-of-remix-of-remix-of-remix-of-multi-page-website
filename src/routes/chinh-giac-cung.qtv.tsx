import { createFileRoute } from "@tanstack/react-router";
import { QtvDesk } from "@/components/temple/QtvDesk";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/chinh-giac-cung/qtv")({
  head: () => {
    const head = pageHead("Sổ QTV", "Trang dành cho QTV Chính Giác Cung.");
    return { meta: [...head.meta, { name: "robots", content: "noindex" }] };
  },
  component: Page,
});

function Page() {
  return (
    <div>
      <h1 className="doc-heading-major">
        <span>Sổ QTV</span>
      </h1>
      <QtvDesk />
    </div>
  );
}
