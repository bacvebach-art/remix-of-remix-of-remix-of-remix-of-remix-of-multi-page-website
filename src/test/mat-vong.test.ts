import { describe, expect, it } from "vitest";
import { eraseCost, mvWeekStart, reasoningReward, reduceCost, reduceLimit, SCOPES } from "@/lib/mat-vong";
import { caseClues } from "@/lib/mat-vong.server";

describe("Mật Vọng prices and limits from the source", () => {
  it("charges 100/150/300 HK to erase, and 10/15/50 HK per reduced person", () => {
    expect([1,2,3].map(eraseCost)).toEqual([100,150,300]);
    expect([1,2,3].map(reduceCost)).toEqual([10,15,50]);
    expect([1,2,3].map(reduceLimit)).toEqual([3,3,1]);
  });
  it("sets the four rumor and investigation fees, and NPC witness eligibility", () => {
    expect(SCOPES.map(s=>s.fee)).toEqual([50,60,40,35]);
    expect(SCOPES.map(s=>s.investigationFee)).toEqual([70,80,60,55]);
    expect(SCOPES.map(s=>s.witness)).toEqual([false,true,true,false]);
  });
  it.each([[4.9,0],[5,35],[5.9,35],[6,50],[6.9,50],[7,70],[7.9,70],[8,100],[8.9,100],[9,200],[9.9,200],[10,300]])("scores %s as %s HK", (score,reward) => {
    expect(reasoningReward(score)).toBe(reward);
  });
  it("rejects invalid scores instead of awarding a maximum prize", () => {
    expect(()=>reasoningReward(10.1)).toThrow();
    expect(()=>reasoningReward(-1)).toThrow();
    expect(()=>reasoningReward(Number.NaN)).toThrow();
  });
  it("resets concealment exactly Friday 09:00 Vietnam time without carrying turns", () => {
    expect(mvWeekStart(new Date("2026-12-11T01:59:59Z"),9).toISOString()).toBe("2026-12-04T02:00:00.000Z");
    expect(mvWeekStart(new Date("2026-12-11T02:00:00Z"),9).toISOString()).toBe("2026-12-11T02:00:00.000Z");
    expect(mvWeekStart(new Date("2026-12-10T17:00:00Z")).toISOString()).toBe("2026-12-10T17:00:00.000Z");
  });
  it("keeps all 120 source clues in five bounded chapters, with traps priced by the preceding group", async () => {
    const cases = await Promise.all([1,2,3,4,5].map(caseClues));
    expect(cases.map(c=>c.length)).toEqual([24,24,24,24,24]);
    const all = cases.flat();
    expect(new Set(all.map(c=>c.id)).size).toBe(120);
    expect(all.filter(c=>c.trap)).toHaveLength(30);
    for (const chapter of cases) {
      chapter.forEach((c,i) => {
        expect(c.rank).toBe(Math.floor(i/8)+1);
        expect(c.title.length).toBeGreaterThan(0);
        expect(c.body.length).toBeGreaterThan(0);
      });
    }
    expect(all.find(c=>c.id===9)).toMatchObject({ rank:2,fromDay:1,toDay:5,capacity:18,erasable:true,reduceMax:10 });
    expect(all.find(c=>c.id===120)).toMatchObject({ rank:3,trap:true,capacity:15,erasable:false,reduceMax:0 });
  });
});