import { describe, expect, it } from "vitest";
import { offeringGroups, personalMilestones } from "@/content/temple/data";
import { fortunes } from "@/content/temple/fortunes";
import {
  MERIT_CAP_PER_OFFERING,
  TRACK_LENGTH,
  WEEKLY_FORTUNES,
  WEEKLY_OFFERINGS,
  basketTotals,
  cellOfPrize,
  pickWeighted,
  prizeAtCell,
  prizes,
  reachedMilestones,
  trackCells,
  weekStart,
} from "@/lib/temple";

describe("Thiên Quan Tứ Phúc", () => {
  it("has rates that add up to 100", () => {
    expect(prizes.reduce((sum, p) => sum + p.rate, 0)).toBeCloseTo(100, 6);
  });
  it("gives 50 Hòa bạc for the first 12% and 2 MẬT VỌNG LỆNH for the last 1%", () => {
    expect(prizes[pickWeighted(prizes, 0)]?.label).toBe("50 Hòa bạc");
    expect(prizes[pickWeighted(prizes, 0.1199)]?.label).toBe("50 Hòa bạc");
    expect(prizes[pickWeighted(prizes, 0.12)]?.label).toBe("100 Hòa bạc");
    expect(prizes[pickWeighted(prizes, 0.995)]?.label).toBe("2 MẬT VỌNG LỆNH");
  });
  it("puts every prize on exactly one square of the rectangular track", () => {
    expect(trackCells(11, 7)).toHaveLength(TRACK_LENGTH);
    expect(trackCells(7, 11)).toHaveLength(TRACK_LENGTH);
    const seen = new Set(Array.from({ length: TRACK_LENGTH - 1 }, (_, i) => prizeAtCell(i + 1)));
    expect(seen.size).toBe(prizes.length);
    prizes.forEach((_, i) => expect(prizeAtCell(cellOfPrize(i))).toBe(i));
  });
});

describe("Đảnh lễ dâng hương", () => {
  it("allows at most 100 công đức per offering, twice a week", () => {
    expect(MERIT_CAP_PER_OFFERING).toBe(100);
    expect(WEEKLY_OFFERINGS).toBe(2);
  });
  it("prices Đàn hoa at 150 Hòa bạc for 22 công đức", () => {
    const totals = basketTotals([{ name: "Đàn hoa", qty: 2 }]);
    expect(totals).toMatchObject({ silver: 300, merit: 44, withinCap: true });
  });
  it("rejects a basket over the cap and ignores unknown items", () => {
    expect(basketTotals([{ name: "Đàn hoa", qty: 5 }]).withinCap).toBe(false);
    expect(basketTotals([{ name: "Vàng thỏi", qty: 1 }])).toMatchObject({ silver: 0, merit: 0, withinCap: false });
  });
  it("lists 23 hương hỏa items and reaches the 250 milestone first", () => {
    expect(offeringGroups.flatMap((g) => g.items)).toHaveLength(23);
    expect(personalMilestones[0]?.at).toBe(250);
    expect(reachedMilestones(249)).toHaveLength(0);
    expect(reachedMilestones(500)).toHaveLength(2);
  });
});

describe("Xin xăm", () => {
  it("allows 2 draws a week from 50 slips, ten per level", () => {
    expect(WEEKLY_FORTUNES).toBe(2);
    expect(fortunes).toHaveLength(50);
    for (const level of ["Đại Cát", "Tiểu Cát", "Bình", "Tiểu Hung", "Đại Hung"]) {
      expect(fortunes.filter((f) => f.level === level)).toHaveLength(10);
    }
  });
  it("gives every slip a four-line poem and one task per aspect", () => {
    for (const f of fortunes) {
      expect(f.poem).toHaveLength(4);
      expect(f.aspects.map((a) => a.k)).toEqual(["Quan lộc", "Tình duyên", "Tiền bạc"]);
      expect(f.aspects.every((a) => a.task.length > 0 && a.meaning.length > 0)).toBe(true);
    }
  });
  it("starts the week on Monday 00:00 Vietnam time", () => {
    // Friday 11 Dec 2026 14:50 in Vietnam -> Monday 7 Dec 00:00 (+7) = Sunday 6 Dec 17:00 UTC.
    expect(weekStart(new Date("2026-12-11T07:50:00Z")).toISOString()).toBe("2026-12-06T17:00:00.000Z");
    expect(weekStart(new Date("2026-12-06T16:59:00Z")).toISOString()).toBe("2026-11-29T17:00:00.000Z");
  });
});
