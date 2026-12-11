import { describe, expect, it } from "vitest";
import { section01 } from "@/content/section01";
import { section02 } from "@/content/section02";
import { section03 } from "@/content/section03";
import { section04 } from "@/content/section04";
import { section05 } from "@/content/section05";
import { section06 } from "@/content/section06";
import { flattenRaw, toBlocks } from "@/lib/docBlocks";
import { referenceDocs } from "@/content/reference";

// Read the limits from the actual published rules, not a separate duplicate policy.
const general = section02.paragraphs.join("\n");
const posting = section03.paragraphs.join("\n");
const numberFrom = (text: string, pattern: RegExp) => {
  const value = text.match(pattern)?.[1];
  return value === undefined ? Number.NaN : Number(value);
};

describe("Limits from the supplied PHH rules", () => {
  it("recalls inactive approved roles after 3 days", () => {
    expect(numberFrom(general, /trong (\d+) ngày chưa có mạch/)).toBe(3);
  });
  it("allows one main account for one role", () => {
    const rule = general.split("\n").find((p) => p.startsWith("9."));
    expect(rule?.match(/một tài khoản chính cho một vai diễn/) !== null && rule !== undefined).toBe(
      true,
    );
  });
  it("limits main-line posting time deviation to 12 hours", () => {
    expect(numberFrom(posting, /chính tuyến không được lệch quá (\d+) tiếng/)).toBe(12);
  });
  it("limits ordinary posting time deviation to 24 hours", () => {
    expect(numberFrom(posting, /sinh hoạt thường không được lệch quá (\d+) tiếng/)).toBe(24);
  });
  it("requires at least 50 words per roleplay comment", () => {
    expect(numberFrom(posting, /tối thiểu (\d+) chữ/)).toBe(50);
  });
  it("caps empty banter comments at 3", () => {
    expect(numberFrom(posting, /không được đăng quá (\d+) bình luận/)).toBe(3);
  });
  it("caps internal-monologue posts at 1 per week", () => {
    expect(numberFrom(posting, /tối đa (\d+) bài độc thoại nội tâm mỗi tuần/)).toBe(1);
  });
  it("closes a post after 48 hours", () => {
    expect(numberFrom(posting, /thời gian mở của một bài viết là (\d+) giờ/)).toBe(48);
  });
  it("allows 2 hours to correct a wrong tag", () => {
    expect(numberFrom(posting, /không sửa trong vòng (\d+) giờ/)).toBe(2);
  });
  it("caps story time in a main-line post at 6 hours", () => {
    expect(numberFrom(posting, /mỗi bài chính tuyến tối đa (\d+) tiếng/)).toBe(6);
  });
  it.each([
    ["Tảo", 5, 11],
    ["Ngọ", 11, 13],
    ["Vãn", 13, 19],
    ["Dạ", 19, 5],
  ] as const)("keeps %s at the specified hours", (period, start, end) => {
    const rule = section03.paragraphs.find((p) => p.startsWith(`${period}:`));
    const hours = rule?.match(/\d+/g)?.map(Number);
    expect(hours).toEqual([start, end]);
  });
});

describe("Editorial publication boundaries", () => {
  it("publishes only web or shared sections", () => {
    const sections = [section01, section02, section03, section04, section05, section06];
    expect(sections.map((s) => s.audience)).toEqual(["both", "both", "both", "both", "web", "web"]);
  });
  it("does not expose the hidden case document", () => {
    const hiddenCaseId = "1DxuOgj3B4SocUvtXnGyJ7a8k2_rEVwbG5wLYojvRMKE";
    expect(section06.links?.some((link) => link.url?.includes(hiddenCaseId) === true)).toBe(false);
  });
});

describe("Layout blocks keep the source wording", () => {
  it.each([
    ["I", section01],
    ["II", section02],
    ["III", section03],
    ["IV", section04],
    ["V", section05],
    ["VI", section06],
  ] as const)("section %s loses and reorders nothing", (_roman, section) => {
    expect(flattenRaw(toBlocks(section.paragraphs))).toEqual([...section.paragraphs]);
  });
  it("lays out the eleven general rules as numbered clauses", () => {
    const clauses = toBlocks(section02.paragraphs).filter((b) => b.kind === "clause");
    expect(clauses.map((c) => c.marker)).toEqual(
      Array.from({ length: 11 }, (_, i) => String(i + 1)),
    );
  });
  it("keeps the four time periods together under the post-header rule", () => {
    const header = toBlocks(section03.paragraphs).find(
      (b) => b.kind === "rule" && b.children.length > 0,
    );
    const times =
      header && "children" in header ? header.children.filter((c) => c.kind === "time") : [];
    expect(times.map((t) => (t.kind === "time" ? t.name : ""))).toEqual([
      "Tảo",
      "Ngọ",
      "Vãn",
      "Dạ",
    ]);
  });
});

describe("Reference pages stay inside the public scope", () => {
  it("publishes no character scripts, case files or lobby-only sections", async () => {
    const docs = await Promise.all(referenceDocs.map((d) => d.load()));
    const text = JSON.stringify(docs);
    for (const banned of [
      "KỊCH BẢN",
      "VÀNG (NGƯỜI NGOÀI)",
      "PHH ÁN",
      "HƯỚNG DẪN NGƯỜI CHƠI",
      "CƠ CHẾ VẬN HÀNH",
    ]) {
      expect(text.includes(banned)).toBe(false);
    }
  });
  it("opens every on-site link of the reference index", () => {
    const slugs = referenceDocs.map((d) => d.slug as string);
    const pages = (section06.links ?? []).flatMap((l) => (l.page ? [l.page] : []));
    expect(pages.length).toBe(14);
    expect(pages.every((page) => slugs.includes(page))).toBe(true);
  });
  it("keeps a source link for every document not yet on the site", () => {
    expect((section06.links ?? []).every((l) => l.page !== undefined || l.url !== undefined)).toBe(
      true,
    );
  });
});
