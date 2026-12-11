import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { spinWheel } from "@/lib/temple.functions";
import { TRACK_LENGTH, cellOfPrize, prizeAtCell, prizes, templeError, trackCells, type Prize } from "@/lib/temple";
import { useTempleState, when } from "./useTemple";

// Same 32 squares on a wide board (desktop) and a tall board (phone).
const WIDE = trackCells(11, 7);
const TALL = trackCells(7, 11);
const GROUPS = [...new Set(prizes.map((p) => p.group))];

export function PrizeTrack() {
  const { user, state, refresh } = useTempleState();
  const spin = useServerFn(spinWheel);
  const request = useMutation({ mutationFn: () => spin() });
  const [lit, setLit] = useState(0);
  const [running, setRunning] = useState(false);
  const [won, setWon] = useState<Prize | null>(null);
  const [error, setError] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const spinsLeft = state?.account.spins ?? 0;

  async function run() {
    setRunning(true);
    setWon(null);
    setError("");
    const result = await request.mutateAsync().catch(() => ({ ok: false as const, error: "UNKNOWN" }));
    if (!result.ok) {
      setError(templeError(result.error));
      setRunning(false);
      return;
    }
    const prize = prizes[result.index] ?? null;
    const target = cellOfPrize(result.index);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const steps = still ? 0 : TRACK_LENGTH * 2 + ((target - lit + TRACK_LENGTH) % TRACK_LENGTH);
    let done = 0;
    let at = lit;
    const tick = () => {
      if (done >= steps) {
        setLit(target);
        setWon(prize);
        setRunning(false);
        void refresh();
        return;
      }
      at = (at + 1) % TRACK_LENGTH;
      done += 1;
      setLit(at);
      const left = steps - done;
      timer.current = window.setTimeout(tick, left < 12 ? 60 + (12 - left) * 28 : 45);
    };
    tick();
  }

  return (
    <div>
      <div className="prize-board" data-testid="prize-board">
        {WIDE.map((wide, cell) => {
          const tall = TALL[cell] ?? wide;
          const prize = prizes[prizeAtCell(cell)];
          const style = {
            "--cw": wide.col,
            "--rw": wide.row,
            "--ct": tall.col,
            "--rt": tall.row,
          } as CSSProperties;
          return (
            <div
              key={cell}
              style={style}
              className={`prize-cell${cell === lit ? " is-lit" : ""}${prize ? "" : " prize-gate"}`}
              data-tone={prize ? GROUPS.indexOf(prize.group) % 5 : undefined}
              title={prize?.label}
            >
              {prize ? (
                <>
                  <b className={prize.value.length > 3 ? "is-wordy" : undefined}>{prize.value}</b>
                  <span>{prize.unit}</span>
                </>
              ) : (
                <b lang="zh">福</b>
              )}
            </div>
          );
        })}
        <div className="prize-centre" aria-live="polite">
          <p className="label-caps">Thiên Quan Tứ Phúc</p>
          {won ? (
            <div className="prize-result">
              <p className="prize-result-group">{won.group}</p>
              <p className="prize-result-label">{won.label}</p>
              {won.story ? (
                <p className="prize-result-story">
                  {won.story === "QTV NV" ? "Tình huống do QTV Nhiệm vụ trả." : won.story}
                </p>
              ) : null}
            </div>
          ) : (
            <p className="prize-centre-note">
              {user ? `Bạn còn ${spinsLeft} lượt quay.` : "Đăng nhập để dùng lượt quay QTV đã cấp."}
            </p>
          )}
          <button
            type="button"
            className="temple-btn temple-btn-lg"
            disabled={!user || running || spinsLeft < 1}
            onClick={() => void run()}
          >
            {running ? "Đang cầu phúc…" : "Cầu phúc"}
          </button>
          {error ? <p className="temple-error">{error}</p> : null}
        </div>
      </div>

      {state && state.spins.length > 0 ? (
        <section className="temple-block">
          <h3 className="doc-heading">Phúc phần đã nhận</h3>
          <ul className="temple-log">
            {state.spins.map((row) => (
              <li key={row.id}>
                <time>{when(row.created_at)}</time>
                <span>
                  {row.detail} · <strong>{row.prize}</strong>
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="temple-block">
        <h3 className="doc-heading">Phần thưởng</h3>
        <div className="ref-table-scroll">
          <table className="ref-table">
            <thead>
              <tr>
                <th>Phần thưởng</th>
                <th>Mức thưởng</th>
                <th>Tình huống</th>
              </tr>
            </thead>
            <tbody>
              {prizes.map((prize) => (
                <tr key={prize.label}>
                  <td>{prize.group}</td>
                  <td>{prize.label}</td>
                  <td>{prize.story}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
