import tilePalaceAsset from "@/assets/gioi-thieu.png.asset.json";
const tilePalace = tilePalaceAsset.url;
import tileCourtAsset from "@/assets/quy-dinh-chung.png.asset.json";
const tileCourt = tileCourtAsset.url;
import tileClueAsset from "@/assets/bai-dang.png.asset.json";
const tileClue = tileClueAsset.url;
import tileStoryAsset from "@/assets/cot-truyen.png.asset.json";
const tileStory = tileStoryAsset.url;
import tilePowerAsset from "@/assets/cung-that-red-robes.png.asset.json";
const tilePower = tilePowerAsset.url;
import tileRulesAsset from "@/assets/tai-lieu.png.asset.json";
const tileRules = tileRulesAsset.url;

// One public reading order drives navigation, covers, and previous/next links.
export const sitePages = [
  {
    to: "/dinh-huong",
    order: "01",
    label: "Giới thiệu",
    title: "Giới thiệu sân chơi",
    blurb:
      "Bối cảnh của sảnh đặt tại triều Đại Hòa – một vương triều giả tưởng hoàn toàn do BQT gầy dựng, gọt giũa và điều chỉnh.",
    image: tilePalace,
    alt: "Tranh lụa cổ vẽ cung điện ẩn hiện trong sương",
  },
  {
    to: "/nguoi-choi",
    order: "02",
    label: "Quy định chung",
    title: "Quy định chung tại Phủ Hách Hòa",
    blurb: "Giữ thái độ tôn trọng và chừng mực trên mọi mặt trận.",
    image: tileCourt,
    alt: "Tranh lụa cổ vẽ các phi tần và cung nhân trong điện",
  },
  {
    to: "/manh-moi",
    order: "03",
    label: "Bài đăng",
    title: "Quy định về bài đăng",
    blurb: "Giới hạn độ lệch thời gian khi mở bài; cấm trùng lặp khung thời gian của một nhân vật.",
    image: tileClue,
    alt: "Tranh lụa cổ vẽ cung nhân cầm đèn lồng trên hành lang đêm",
  },
  {
    to: "/cot-truyen",
    order: "04",
    label: "Cốt truyện",
    title: "Plot công khai",
    blurb:
      "Thiên hạ chia rồi lại hợp, hợp rồi lại tan, xưa nay vốn chẳng có vương triều nào trường tồn cùng nhật nguyệt.",
    image: tileStory,
    alt: "Tranh lụa cổ vẽ hoàng hậu một mình trong điện vắng",
  },
  {
    to: "/quyen-luc",
    order: "05",
    label: "Cung thất",
    title: "Cung thất",
    blurb:
      "Nội đình là nơi ở của Hoàng thất và các phi tần. Nội đình chia thành hai hướng tả - hữu và một vị trí trung tâm, gọi Trung viên, Tả viên và Hữu viên.",
    image: tilePower,
    alt: "Tranh lụa cổ vẽ hoàng đế trên ngai và bá quan chầu",
  },
  {
    to: "/van-hanh",
    order: "06",
    label: "Tài liệu",
    title: "Tài liệu tham chiếu",
    blurb:
      "Hậu cung · Quan chế · Hoàng thất · Gia tộc · Hôn sự · Điều tra · Tiền tệ · Bổng lộc · Chính Giác Cung.",
    image: tileRules,
    alt: "Tranh lụa cổ vẽ án thư với cuộn sách, bút lông và ấn triện",
  },
] as const;

export type SitePage = (typeof sitePages)[number];
export type SitePath = SitePage["to"];
export const SITE_NAME = "Phủ Hách Hòa";
