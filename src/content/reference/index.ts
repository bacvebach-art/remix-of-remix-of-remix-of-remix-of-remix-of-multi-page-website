import type { RefDoc } from "./types";

// Reading order of the reference pages; each text loads only when its page is opened.
export const referenceDocs = [
  {
    slug: "pham-vi",
    title: "Phẩm Vị",
    group: "Hậu cung",
    summary:
      "Nhị chủ hậu cung: Vừa có vai trò quyết định đối với các sự vụ, quy định trong hậu cung, vừa là tấm gương cho chúng phi noi theo.",
    load: () => import("./pham-vi").then((m): RefDoc => m.doc),
  },
  {
    slug: "cung-quy",
    title: "Cung Quy",
    group: "Hậu cung",
    summary:
      "Phàm hậu cung hành lễ lấy quân thần làm trọng, phẩm trật làm thứ, tôn ti làm phép. Phi tần lấy phẩm vị, phong hiệu và ngôi thứ trong hậu cung làm chuẩn.…",
    load: () => import("./cung-quy").then((m): RefDoc => m.doc),
  },
  {
    slug: "luc-cuc-cung-nhan",
    title: "Lục Cục – Cung Nhân",
    group: "Hậu cung",
    summary:
      "Thượng cung cục (尚宮局): nắm giữ mọi việc của Lục cục. Phàm khi các cơ quan Lục cục xuất nạp văn tịch đều phải thông qua Thượng cung cục này. Cơ cấu gồm:",
    load: () => import("./luc-cuc-cung-nhan").then((m): RefDoc => m.doc),
  },
  {
    slug: "bong-loc-hau-cung",
    title: "Bổng lộc hậu cung",
    group: "Hậu cung",
    summary: "Bổng lộc hậu cung",
    load: () => import("./bong-loc-hau-cung").then((m): RefDoc => m.doc),
  },
  {
    slug: "thiet-trieu",
    title: "Thiết Triều",
    group: "Quan chế",
    summary:
      "Bản triều quy định các ngày mồng 1 và 15 hàng tháng là các ngày diễn ra triều hội. Bách quan từ chính nhất phẩm đến tòng cửu phẩm đều vào cung tham gia…",
    load: () => import("./thiet-trieu").then((m): RefDoc => m.doc),
  },
  {
    slug: "bong-loc-quan-vien",
    title: "Bổng lộc quan viên bản triều",
    group: "Quan chế",
    summary:
      "Bổng lộc quan viên được tính theo năm (niên bổng) bằng đơn vị tiền tệ của bản triều là Hòa Kim và Hòa Bạc. Phần Hòa Bạc và Hòa Kim đều được cấp định kỳ…",
    load: () => import("./bong-loc-quan-vien").then((m): RefDoc => m.doc),
  },
  {
    slug: "nhap-si",
    title: "Nhập Sĩ",
    group: "Quan chế",
    summary:
      "Bản triều lập quốc, lấy lễ trị nước, lấy hiền tài làm gốc, trọng dụng kẻ sĩ để giúp rập triều chính, vỗ yên muôn dân. Sách Thượng Thư nói: “任賢勿貳，去邪勿疑 -…",
    load: () => import("./nhap-si").then((m): RefDoc => m.doc),
  },
  {
    slug: "tuoc-phong-tan-chuc",
    title: "Tước Phong - Tản Chức",
    group: "Quan chế",
    summary:
      "Bản triều quy định, tước vị là danh hiệu tôn quý do Hoàng đế ban phong nhằm ghi nhận công lao, xác lập địa vị và biểu thị sự ưu đãi đối với những tông tộc…",
    load: () => import("./tuoc-phong-tan-chuc").then((m): RefDoc => m.doc),
  },
  {
    slug: "si-hoan-cham-quy",
    title: "Sĩ Hoạn Châm Quy",
    group: "Quan chế",
    summary:
      "Bản triều thừa thiên mệnh, khai quốc lập triều, lấy lễ nghĩa làm kỷ cương, lấy hiền tài làm nguyên khí. Trọng đạo sùng văn chiêu hiền đãi sĩ, thiết lập…",
    load: () => import("./si-hoan-cham-quy").then((m): RefDoc => m.doc),
  },
  {
    slug: "co-quan",
    title: "Cơ Quan [Bản Mới]",
    group: "Quan chế",
    summary:
      "Chức năng: Là cơ quan hành chính trung ương, đứng đầu hệ thống sáu bộ, phụ trách điều hành và tổ chức thực hiện các chính sách, mệnh lệnh của triều đình.…",
    load: () => import("./co-quan").then((m): RefDoc => m.doc),
  },
  {
    slug: "che-do-tuoc-phong",
    title: "Chế Độ Tước Phong",
    group: "Hoàng thất",
    summary:
      "- Chu kỳ cấp phát: Bổng lộc nêu trên tính theo năm (niên bổng); cấp định kỳ hàng tháng.",
    load: () => import("./che-do-tuoc-phong").then((m): RefDoc => m.doc),
  },
  {
    slug: "quy-che-tong-that",
    title: "Quy Chế",
    group: "Hoàng thất",
    summary:
      "Tông thất lấy dòng dõi phụ hệ của Hoàng tộc làm gốc, tôn Hoàng đế là Đại tông, các chi của Thân vương và Quận vương là Tiểu tông. Phàm con cháu mang huyết…",
    load: () => import("./quy-che-tong-that").then((m): RefDoc => m.doc),
  },
  {
    slug: "hanh-le-tong-that",
    title: "Hành Lễ",
    group: "Hoàng thất",
    summary:
      "Phàm tông thất hành lễ lấy quân thần làm trọng, tôn ti làm thứ, trưởng ấu làm luân thường. Trong quốc lễ lấy phẩm tước và ngôi thứ làm chuẩn, trong gia lễ…",
    load: () => import("./hanh-le-tong-that").then((m): RefDoc => m.doc),
  },
  {
    slug: "he-thong-tien-te",
    title: "Hệ thống tiền tệ",
    group: "Hệ thống",
    summary:
      "Công dụng chính: Thuê NPC (tự role trong phạm vi nhất định), xác nhận hint. Xuất hiện trong hệ thống, trao đổi giữa người chơi với QTV.",
    load: () => import("./he-thong-tien-te").then((m): RefDoc => m.doc),
  },
] as const;

export type ReferenceSlug = (typeof referenceDocs)[number]["slug"];
