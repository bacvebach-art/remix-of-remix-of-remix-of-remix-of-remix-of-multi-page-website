import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { pageHead } from "@/lib/seo";

const INTRO =
  "Chính Giác cung vốn là bảo sát tiền triều, quanh năm hương hỏa nghi ngút thịnh vượng. Xưa xem là ngự dụng tự viện, chỉ người trong hoàng thất mới được phép lui đến hành hương chiêm bái.";

export const Route = createFileRoute("/chinh-giac-cung/")({
  head: () => pageHead("Chính Giác Cung", INTRO),
  component: Page,
});

const ACTIVITIES = [
  {
    to: "/chinh-giac-cung/vong-quay",
    han: "福",
    title: "Thiên Quan Tứ Phúc",
    kind: "Hoạt động vòng quay",
    text: "Người chơi nhận lượt quay từ các hoạt động sự kiện tại PHH, đảm bảo mỗi lần cầu phúc (quay lượt) đều nhận được phúc phần (phần thưởng).",
  },
  {
    to: "/chinh-giac-cung/dang-huong",
    han: "香",
    title: "Đảnh lễ dâng hương",
    kind: "Hoạt động tích lũy công đức",
    text: "Người chơi tham gia dâng hương, lễ tế nhằm tích phúc cầu an, mong tai qua nạn khỏi hoặc đạt thành việc như ý.",
  },
  {
    to: "/chinh-giac-cung/xin-xam",
    han: "籤",
    title: "Xin xăm",
    kind: "Hoạt động rút thẻ nhận tình huống",
    text: "Người chơi mỗi tuần được tối đa 2 lần rút xăm, bắt buộc phải rút tối thiểu 1 lần/tuần.",
  },
] as const;

function Page() {
  return (
    <div>
      <h1 className="sr-only">Chính Giác Cung</h1>
      <p className="ref-text">{INTRO}</p>
      <p className="ref-text mt-4">
        Nay tiền triều phúc diệt, đỉnh vạc dời ngôi, tân đế xóa bỏ lệ cũ, ban bố đức trạch, cho phép trăm
        họ tiến vào đảnh lễ dâng hương, tạo phúc cho bách tính.
      </p>
      <ul className="temple-cards">
        {ACTIVITIES.map((item) => (
          <li key={item.to}>
            <Link to={item.to} className="temple-card">
              <span className="temple-card-han" lang="zh" aria-hidden>
                {item.han}
              </span>
              <span className="label-caps">{item.kind}</span>
              <span className="temple-card-title">{item.title}</span>
              <span className="temple-card-text">{item.text}</span>
              <ArrowRight className="size-4 text-primary" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
