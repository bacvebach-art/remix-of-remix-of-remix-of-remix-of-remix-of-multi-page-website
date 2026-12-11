import { createFileRoute } from "@tanstack/react-router";
import { OfferingDesk } from "@/components/temple/OfferingDesk";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/chinh-giac-cung/dang-huong")({
  head: () => pageHead("Đảnh lễ dâng hương", "Mua lễ vật, hương hỏa cúng dường Chính Giác Cung và tích lũy công đức."),
  component: Page,
});

function Page() {
  return (
    <div>
      <h1 className="doc-heading-major">
        <span>Đảnh lễ dâng hương</span>
      </h1>
      <OfferingDesk />
    </div>
  );
}
