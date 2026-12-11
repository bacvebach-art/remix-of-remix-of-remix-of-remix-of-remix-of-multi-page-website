import { createFileRoute } from "@tanstack/react-router";
import { PrizeTrack } from "@/components/temple/PrizeTrack";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/chinh-giac-cung/vong-quay")({
  head: () => pageHead("Thiên Quan Tứ Phúc", "Hoạt động vòng quay của Chính Giác Cung: mỗi lần cầu phúc đều nhận được phúc phần."),
  component: Page,
});

function Page() {
  return (
    <div>
      <h1 className="doc-heading-major">
        <span>Thiên Quan Tứ Phúc</span>
      </h1>
      <PrizeTrack />
    </div>
  );
}
