import type { ClueSource } from "./mat-vong";

// One bounded source chapter per request; no persistent in-memory catalogue or private client import.
export async function caseClues(caseId: number): Promise<ClueSource[]> {
  switch (caseId) {
    case 1: return (await import("@/content/mat-vong/case1.server")).clues;
    case 2: return (await import("@/content/mat-vong/case2.server")).clues;
    case 3: return (await import("@/content/mat-vong/case3.server")).clues;
    case 4: return (await import("@/content/mat-vong/case4.server")).clues;
    case 5: return (await import("@/content/mat-vong/case5.server")).clues;
    default: return [];
  }
}