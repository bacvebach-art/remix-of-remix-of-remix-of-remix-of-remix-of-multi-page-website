import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { RefDocView } from "@/components/site/RefDocView";
import { referenceDocs } from "@/content/reference";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/tai-lieu/$slug")({
  loader: async ({ params }) => {
    const index = referenceDocs.findIndex((d) => d.slug === params.slug);
    const meta = referenceDocs[index];
    if (!meta) throw notFound();
    const prev = referenceDocs[index - 1];
    const next = referenceDocs[index + 1];
    // Tabs: every group in reading order, each with its documents.
    const groups: { name: string; docs: { slug: string; title: string }[] }[] = [];
    for (const d of referenceDocs) {
      const entry = { slug: d.slug, title: d.title };
      const found = groups.find((g) => g.name === d.group);
      if (found) found.docs.push(entry);
      else groups.push({ name: d.group, docs: [entry] });
    }
    return {
      groups,
      doc: await meta.load(),
      summary: meta.summary,
      prev: prev ? { slug: prev.slug, title: prev.title } : undefined,
      next: next ? { slug: next.slug, title: next.title } : undefined,
    };
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(`${loaderData.doc.title} · ${loaderData.doc.group}`, loaderData.summary)
      : { meta: [{ title: "Tài liệu" }, { name: "robots", content: "noindex" }] },
  component: Page,
  notFoundComponent: Missing,
  errorComponent: Failed,
});

function Page() {
  const { doc, prev, next, groups } = Route.useLoaderData();
  return <RefDocView doc={doc} prev={prev} next={next} groups={groups} />;
}

function Missing() {
  return (
    <div className="py-24">
      <div className="doc-container">
        <h1 className="font-display text-4xl text-primary">Không tìm thấy tài liệu</h1>
        <Link to="/van-hanh" className="mt-6 inline-block underline">
          Về mục Tài liệu
        </Link>
      </div>
    </div>
  );
}

function Failed({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="py-24">
      <div className="doc-container">
        <h1 className="font-display text-4xl text-primary">Chưa mở được tài liệu</h1>
        <p className="mt-4">Bạn thử tải lại trang.</p>
      </div>
    </div>
  );
}
