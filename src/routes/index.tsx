import { createFileRoute } from "@tanstack/react-router";
import scrollPalace from "@/assets/scroll-palace.jpg";
import { EdictScroll } from "@/components/site/EdictScroll";
import { BookFrame } from "@/components/site/BookFrame";
import { HandScroll } from "@/components/site/HandScroll";
import { ReferencePanel } from "@/components/site/ReferencePanel";
import { SectionLabel } from "@/components/site/SectionLabel";
import { ThemeHome } from "@/components/site/ThemeHome";
import { ChapterShelf } from "@/components/site/ChapterShelf";

const TITLE = "Phủ Hách Hòa — Triều Đại Hòa";
const DESCRIPTION =
  "Giới thiệu Phủ Hách Hòa: bối cảnh triều Đại Hòa, quy định chung, quy định bài đăng, plot công khai, cung thất và tài liệu tham chiếu.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// Short verbatim excerpts from the new public plot, not the superseded draft.
const PILLARS = [
  {
    order: "01",
    name: "Đại Hòa",
    text: "Từ đống tro tàn ấy, Vương Việt xưng đế, dựng nên Đại Hòa, mở ra một trang sử mới.",
  },
  {
    order: "02",
    name: "Trường An",
    text: "Trái ngược với lầm than chốn biên thùy, kinh thành Trường An vẫn chìm trong gấm vóc và đèn hoa.",
  },
  {
    order: "03",
    name: "A gia",
    text: "Mối họa ấy bắt nguồn từ ngọn lửa năm xưa của A gia. Tàn tro đã nguội nhưng oán hận thì chưa từng tắt.",
  },
] as const;

function Index() {
  return (
    <>
      <ThemeHome />
      <section>
        <ReferencePanel
          layout="horizontal"
          image={scrollPalace}
          alt="Tranh cổ vẽ phi tần và quan lại trong ngự hoa viên"
          title="Triều Đại Hòa"
          label="Phủ Hách Hòa · Plot công khai"
        >
          <p>
            Thiên hạ chia rồi lại hợp, hợp rồi lại tan, xưa nay vốn chẳng có vương triều nào trường
            tồn cùng nhật nguyệt.
          </p>
          <p className="mt-4">
            Ở nơi đầu sóng ngọn gió này, trung thần và nghịch tặc chỉ cách nhau một ý niệm.
          </p>
        </ReferencePanel>
      </section>

      <section className="paper-surface">
        <div className="site-container py-12 lg:py-16">
          <BookFrame>
            <ul className="grid sm:grid-cols-3">
              {PILLARS.map((pillar) => (
                <li
                  key={pillar.order}
                  className="border-b border-primary/30 p-7 last:border-b-0 sm:border-b-0 sm:border-l sm:p-9 sm:first:border-l-0"
                >
                  <p className="text-xs text-seal">{pillar.order}</p>
                  <h3 className="mt-3 font-display text-3xl font-medium text-foreground">
                    {pillar.name}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {pillar.text}
                  </p>
                </li>
              ))}
            </ul>
          </BookFrame>
        </div>
      </section>

      <section className="bg-panel py-10 lg:py-16">
        <div className="site-container">
          <EdictScroll
            image={scrollPalace}
            alt="Tranh cuộn cổ vẽ phi tần và quan lại quây quần trong ngự hoa viên"
            width={1904}
            height={816}
            slip="Phủ Hách Hòa"
            seal={["Hách", "Hòa"]}
          >
            <SectionLabel en="Phủ Hách Hòa" vi="Triều Đại Hòa" />
            <h2 className="mt-4 font-display text-3xl font-medium text-foreground sm:text-4xl">
              Giới thiệu sân chơi
            </h2>
          </EdictScroll>
        </div>
      </section>

      <ChapterShelf />
      <section>
        <div className="paper-surface py-16 lg:py-20">
          <HandScroll className="site-container">
            <p className="px-6 py-10 text-center font-display text-2xl leading-relaxed text-foreground italic sm:px-14 sm:text-3xl">
              Thật giả lẫn lộn sau từng lớp rèm châu, giữa chốn đế đô phồn hoa này, liệu có ai sẽ
              vẹn toàn bước ra khỏi cuộc phân tranh?
            </p>
          </HandScroll>
        </div>
      </section>
    </>
  );
}
