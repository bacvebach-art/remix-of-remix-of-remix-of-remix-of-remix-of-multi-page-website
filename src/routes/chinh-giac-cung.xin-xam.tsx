import { createFileRoute } from "@tanstack/react-router";
import { FortuneDesk } from "@/components/temple/FortuneDesk";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/chinh-giac-cung/xin-xam")({
  head: () => pageHead("Xin xăm", "Rút quẻ xăm Chính Giác Cung và nhận tình huống của tuần."),
  component: Page,
});

function Page() {
  return (
    <div>
      <h1 className="doc-heading-major">
        <span>Xin xăm</span>
      </h1>
      <FortuneDesk />
    </div>
  );
}
