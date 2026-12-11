export type ClueSource = {
  id: number; caseId: number; keyword: string; rank: number; trap: boolean;
  title: string; body: string; fromDay: number; toDay: number | null;
  capacity: number; erasable: boolean; reduceMax: number;
};
export const TIERS = ["Phong Văn", "Lược Vụ", "Phá Cục"] as const;
export const SCOPES = [
  { id: "public", name: "Trà dư tửu hậu", description: "Toàn người chơi", fee: 50, investigationFee: 70, witness: false },
  { id: "harem", name: "Hậu cung", description: "Phi tần, nữ quan, cung nữ, thái giám", fee: 60, investigationFee: 80, witness: true },
  { id: "officials", name: "Quan trường", description: "Người chơi quan lại", fee: 40, investigationFee: 60, witness: true },
  { id: "clans", name: "Thế gia vọng tộc", description: "Ngẫu nhiên tối đa 15 người ở đại tộc, trung tộc", fee: 35, investigationFee: 55, witness: false },
] as const;
export type Scope = (typeof SCOPES)[number]["id"];
export const scopeOf = (id: string) => SCOPES.find((s) => s.id === id) ?? SCOPES[0];
export const tierOf = (tier: number) => TIERS[tier - 1] ?? TIERS[0];
export const eraseCost = (tier: number) => [100, 150, 300][tier - 1] ?? 0;
export const reduceCost = (tier: number) => [10, 15, 50][tier - 1] ?? 0;
export const reduceLimit = (tier: number) => [3, 3, 1][tier - 1] ?? 0;
export function reasoningReward(score: number) {
  if (!Number.isFinite(score) || score < 0 || score > 10) throw new Error("INVALID_SCORE");
  if (score === 10) return 300;
  return score >= 9 ? 200 : score >= 8 ? 100 : score >= 7 ? 70 : score >= 6 ? 50 : score >= 5 ? 35 : 0;
}
// Friday reset, in Vietnam time. Concealment resets at 09:00; other activities at 00:00.
export function mvWeekStart(now: Date, hour = 0): Date {
  const shift = (7 - hour) * 3600_000;
  const local = new Date(now.getTime() + shift);
  const days = (local.getUTCDay() + 2) % 7;
  return new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate()) - days * 86_400_000 - shift);
}
export const MV_ERRORS: Record<string, string> = {
  MAINLINE: "QTV chưa cấp quyền chính tuyến cho tài khoản này.",
  NO_ACCOUNT: "Chưa có sổ tài khoản. Hãy đăng nhập lại.",
  CASE_CLOSED: "Vụ án chưa mở hoặc chưa đến ngày bắt đầu. QTV cần mở vụ án trước.",
  NOT_ENOUGH_BOXES: "Không còn đủ 6 manh mối đang mở cho từ khóa này. Thử từ khóa khác hoặc chờ QTV mở thêm.",
  BATCH_USED: "Bộ hộp này đã dùng. Hãy rút bộ hộp mới.",
  CLUE_UNAVAILABLE: "Manh mối đã hết hạn, bị phong tỏa hoặc đã đủ người tiếp cận.",
  ALREADY_OWNED: "Bạn đã nhận manh mối này.",
  NO_TOKENS: "Không đủ Mật Vọng lệnh. QTV có thể cấp lệnh, hoặc bạn nhận từ Thiên Quan Tứ Phúc.",
  NO_GOLD: "Không đủ Hòa kim.",
  NOT_OWNED: "Chỉ có thể phong tỏa manh mối đã nhận.",
  CANNOT_ERASE: "Manh mối này không cho phép xóa dấu vết.",
  REDUCE_CAP: "Vượt giới hạn giảm người tiếp cận của manh mối này, hoặc đã có người nhận.",
  WEEK_LIMIT: "Bạn đã dùng hết lượt của tuần này.",
  ALREADY_REVIEWED: "Yêu cầu đã được xử lý; không thể ghi thưởng hoặc duyệt lại.",
  FORBIDDEN: "Bạn không có quyền thực hiện việc này.",
  INVALID: "Thông tin chưa hợp lệ. Vui lòng kiểm tra lại.",
  UNKNOWN: "Chưa thực hiện được. Bạn thử lại sau.",
};
export const mvError = (code: string) => MV_ERRORS[code] ?? MV_ERRORS["UNKNOWN"] ?? "";
export const mvErrorCode = (message: string) => Object.keys(MV_ERRORS).find((code) => message.includes(code)) ?? "UNKNOWN";