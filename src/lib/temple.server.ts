import { fortunes, type Fortune } from "@/content/temple/fortunes";
import { ASPECTS, FORTUNE_COUNT } from "./temple";

// Server only: the fortune slips and their tasks never ship to the browser before they are drawn.
export function randomUnit(): number {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return (buf[0] ?? 0) / 2 ** 32;
}

export function drawFortune(): { no: number; aspect: (typeof ASPECTS)[number] } {
  const no = 1 + Math.floor(randomUnit() * FORTUNE_COUNT);
  const aspect = ASPECTS[Math.floor(randomUnit() * ASPECTS.length)] ?? ASPECTS[0];
  return { no, aspect };
}

export const fortuneByNo = (no: number): Fortune | undefined => fortunes.find((f) => f.no === no);

const CODES = ["NO_SPINS", "LOCKED", "MERIT_CAP", "WEEK_LIMIT", "NO_SILVER", "FORBIDDEN", "NO_ACCOUNT"];
export const errorCode = (message: string | undefined) =>
  CODES.find((code) => message?.includes(code)) ?? "UNKNOWN";
