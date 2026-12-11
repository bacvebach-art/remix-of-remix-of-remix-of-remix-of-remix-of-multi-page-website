import { offeringGroups, personalMilestones, type Offering } from "@/content/temple/data";

// Rules of the Chính Giác Cung activities; the numbers come from the supplied feature document.
export const MERIT_CAP_PER_OFFERING = 100;
export const WEEKLY_OFFERINGS = 2;
export const WEEKLY_FORTUNES = 2;
export const FORTUNE_COUNT = 50;
export const ASPECTS = ["Quan lộc", "Tình duyên", "Tiền bạc"] as const;

export type Prize = {
  group: string;
  label: string;
  // What the small track square shows: a value and a unit.
  value: string;
  unit: string;
  rate: number;
  story: string;
  silver: number;
  gold: number;
};

const GUARD_STORY = "Vô tình cứu được kẻ hoạn nạn, liền thu lưu mang hắn về bên cạnh.";
const QTV_STORY = "QTV NV";
const money = (
  group: "Hòa bạc" | "Hòa kim",
  rows: [amount: number, rate: number, story: string][],
): Prize[] =>
  rows.map(([amount, rate, story]) => ({
    group,
    label: `${amount} ${group}`,
    value: String(amount),
    unit: group === "Hòa bạc" ? "bạc" : "kim",
    rate,
    story,
    silver: group === "Hòa bạc" ? amount : 0,
    gold: group === "Hòa kim" ? amount : 0,
  }));
const guards = (name: string, unit: string, rows: [count: number, rate: number][]): Prize[] =>
  rows.map(([count, rate]) => ({
    group: "Bảo vệ",
    label: `${count} ${name}`,
    value: String(count),
    unit,
    rate,
    story: GUARD_STORY,
    silver: 0,
    gold: 0,
  }));
const special = (group: string, unit: string, rows: [label: string, value: string, rate: number][]) =>
  rows.map(
    ([label, value, rate]): Prize => ({
      group,
      label,
      value,
      unit,
      rate,
      story: QTV_STORY,
      silver: 0,
      gold: 0,
    }),
  );

// Thiên Quan Tứ Phúc: every spin wins one of these; the rates add up to 100.
export const prizes: Prize[] = [
  ...money("Hòa bạc", [
    [50, 12, "Vô tình bán được món đồ có giá cao hơn."],
    [100, 5, "Thu lại món nợ cũ."],
    [120, 4, ""],
    [150, 2, "Làm ăn sinh lời may mắn, thưởng."],
    [500, 1.5, "Được người dưới biết ơn dâng lễ/người trên yêu thương ban thưởng."],
  ]),
  ...money("Hòa kim", [
    [5, 10, "Chỗ thân giao đánh bạc cá cược thắng."],
    [10, 7.5, "Vô tình bán được món đồ có giá hời."],
    [15, 5, "Thu lại món nợ cũ."],
    [100, 0.5, "Làm ăn sinh lời may mắn, thưởng."],
  ]),
  ...guards("Gia đinh", "gia đinh", [
    [2, 7],
    [5, 5],
  ]),
  ...guards("Hộ viện phủ trạch", "hộ viện", [
    [5, 5],
    [10, 1],
  ]),
  ...guards("Thị vệ", "thị vệ", [
    [2, 6],
    [5, 1],
  ]),
  ...guards("Ám vệ", "ám vệ", [
    [1, 3],
    [2, 2],
    [3, 2],
    [5, 1],
  ]),
  ...guards("Tử sĩ", "tử sĩ", [
    [1, 2],
    [2, 1],
    [3, 1],
    [5, 0.5],
  ]),
  ...special("Quý nhân tương trợ", "quý nhân", [
    ["Quý nhân tương trợ I", "I", 1],
    ["Quý nhân tương trợ II", "II", 1],
    ["Quý nhân tương trợ III", "III", 0.5],
  ]),
  ...special("Cơ duyên kỳ ngộ", "cơ duyên", [
    ["Người có hint ẩn phù hợp", "Hint ẩn", 2.5],
    ["Người có chức sắc cao hơn", "Chức sắc", 3],
    ["Người có tính trợ lực", "Trợ lực", 5],
  ]),
  ...special("Manh mối", "mật lệnh", [
    ["1 MẬT VỌNG LỆNH", "1", 1],
    ["2 MẬT VỌNG LỆNH", "2", 1],
  ]),
];

// r is a uniform number in [0, 1); returns the index of the item it lands on.
export function pickWeighted(items: readonly { rate: number }[], r: number): number {
  const total = items.reduce((sum, item) => sum + item.rate, 0);
  let mark = r * total;
  for (let i = 0; i < items.length; i += 1) {
    mark -= items[i]?.rate ?? 0;
    if (mark < 0) return i;
  }
  return items.length - 1;
}

// Squares on the edge of a cols x rows board, clockwise from the top-left corner (1-based).
export function trackCells(cols: number, rows: number): { col: number; row: number }[] {
  const cells: { col: number; row: number }[] = [];
  for (let c = 1; c <= cols; c += 1) cells.push({ col: c, row: 1 });
  for (let r = 2; r <= rows; r += 1) cells.push({ col: cols, row: r });
  for (let c = cols - 1; c >= 1; c -= 1) cells.push({ col: c, row: rows });
  for (let r = rows - 1; r >= 2; r -= 1) cells.push({ col: 1, row: r });
  return cells;
}

// The track has one gate square (cell 0) and one square per prize; neighbours come from different groups.
export const TRACK_LENGTH = prizes.length + 1;
export const prizeAtCell = (cell: number) => (cell <= 0 ? -1 : ((cell - 1) * 11) % prizes.length);
export const cellOfPrize = (prize: number) => {
  for (let cell = 1; cell < TRACK_LENGTH; cell += 1) if (prizeAtCell(cell) === prize) return cell;
  return 1;
};

// Weeks run Monday to Sunday in Vietnam time (UTC+7, no daylight saving).
export function weekStart(now: Date): Date {
  const shift = 7 * 3600_000;
  const local = new Date(now.getTime() + shift);
  const sinceMonday = (local.getUTCDay() + 6) % 7;
  const midnight = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate());
  return new Date(midnight - sinceMonday * 86_400_000 - shift);
}

export type BasketLine = { name: string; qty: number };
const catalogue = new Map<string, Offering>(
  offeringGroups.flatMap((group) => group.items.map((item) => [item.name, item] as const)),
);

// Prices and merit always come from the catalogue, never from the caller.
export function basketTotals(lines: readonly BasketLine[]) {
  let silver = 0;
  let merit = 0;
  const items: { name: string; qty: number; silver: number; merit: number }[] = [];
  for (const line of lines) {
    const item = catalogue.get(line.name);
    if (!item || !Number.isInteger(line.qty) || line.qty < 1) continue;
    silver += item.silver * line.qty;
    merit += item.merit * line.qty;
    items.push({ name: item.name, qty: line.qty, silver: item.silver * line.qty, merit: item.merit * line.qty });
  }
  return { silver, merit, items, withinCap: merit >= 1 && merit <= MERIT_CAP_PER_OFFERING };
}

export const reachedMilestones = (merit: number) => personalMilestones.filter((m) => merit >= m.at);
export const nextMilestone = (merit: number) => personalMilestones.find((m) => merit < m.at);

// The player's own summary comment, in the wording of the supplied template.
export function offeringSummary(input: {
  player: string;
  beneficiary: string;
  items: { name: string; qty: number; silver: number; merit: number }[];
  silver: number;
  merit: number;
}) {
  return [
    "TỔNG KẾT ĐẢNH LỄ DÂNG HƯƠNG TẬP THỂ",
    `- Người chơi: ${input.player}`,
    `- Đối tượng cầu phúc: ${input.beneficiary}`,
    "Lễ vật đã dâng:",
    ...input.items.map(
      (item, i) =>
        `${i + 1}. Tên lễ vật: ${item.name} | Số lượng: ${item.qty} | Giá trị: ${item.silver} HB | Công đức: ${item.merit} CD`,
    ),
    `- Tổng chi phí lễ vật: ${input.silver} HB`,
    `- Tổng công đức nhận được: ${input.merit} CD`,
  ].join("\n");
}

export const TEMPLE_ERRORS: Record<string, string> = {
  NO_SPINS: "Bạn đã hết lượt quay. Lượt quay do QTV cấp.",
  LOCKED: "Tài khoản chưa được QTV mở khóa dâng hương. Hãy gửi minh chứng đạt điều kiện tham gia cho QTV.",
  MERIT_CAP: `Mỗi lần cúng dường tối đa ${MERIT_CAP_PER_OFFERING} công đức.`,
  WEEK_LIMIT: "Bạn đã dùng hết số lần của tuần này.",
  NO_SILVER: "Không đủ Hòa bạc để mua lễ vật.",
  FORBIDDEN: "Bạn không có quyền thực hiện việc này.",
  UNKNOWN: "Chưa thực hiện được. Bạn thử lại sau.",
};
export const templeError = (code: string) => TEMPLE_ERRORS[code] ?? TEMPLE_ERRORS["UNKNOWN"] ?? "";
