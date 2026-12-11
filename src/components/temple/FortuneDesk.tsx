import { useEffect, useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { fortunePenalties } from "@/content/temple/data";
import type { Fortune } from "@/content/temple/fortunes";
import { drawFortuneSlip } from "@/lib/temple.functions";
import { WEEKLY_FORTUNES, templeError } from "@/lib/temple";
import { useTempleState, when } from "./useTemple";

type Drawn = { fortune: Fortune; aspect: string };

function FortuneCard({ drawn }: { drawn: Drawn }) {
  const { fortune } = drawn;
  const task = fortune.aspects.find((a) => a.k === drawn.aspect);
  const tone = fortune.level.includes("Hung") ? "hung" : fortune.level === "Bình" ? "binh" : "cat";
  return (
    <article className="fortune-card" data-tone={tone} data-testid="fortune-card">
      <header>
        <p className="fortune-level">{fortune.level}</p>
        <p className="label-caps">Quẻ {String(fortune.no).padStart(2, "0")}</p>
        <h3>{fortune.name}</h3>
        <p className="fortune-han" lang="zh">
          {fortune.han}
        </p>
        <p className="fortune-theme">{fortune.theme}</p>
      </header>
      <p className="fortune-poem">
        {fortune.poem.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>
      {fortune.reading.map((text) => (
        <p key={text} className="ref-text">
          {text}
        </p>
      ))}
      {task ? (
        <section className="fortune-task">
          <p className="label-caps">
            {task.k} · Nhiệm vụ {task.kind.toLowerCase()}
          </p>
          <p className="fortune-meaning">{task.meaning}</p>
          <p className="fortune-task-text">{task.task}</p>
        </section>
      ) : null}
      {fortune.remedy ? (
        <p className="ref-text ref-entry">
          <strong>Phép giải hung: </strong>
          {fortune.remedy}
        </p>
      ) : null}
    </article>
  );
}

export function FortuneDesk() {
  const { user, state, refresh } = useTempleState();
  const draw = useServerFn(drawFortuneSlip);
  const request = useMutation({ mutationFn: () => draw() });
  const [shaking, setShaking] = useState(false);
  const [shown, setShown] = useState<Drawn | null>(null);
  const [error, setError] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const used = state?.fortunesThisWeek ?? 0;

  async function run() {
    setError("");
    setShown(null);
    setShaking(true);
    const result = await request.mutateAsync().catch(() => ({ ok: false as const, error: "UNKNOWN" }));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = window.setTimeout(
      () => {
        setShaking(false);
        if (result.ok) setShown({ fortune: result.fortune, aspect: result.aspect });
        else setError(templeError(result.error));
        void refresh();
      },
      still ? 0 : 1400,
    );
  }

  return (
    <div>
      <p className="ref-text">
        Người chơi mỗi tuần được tối đa {WEEKLY_FORTUNES} lần rút xăm, bắt buộc phải rút tối thiểu 1
        lần/tuần. Người chơi trả trong 48 giờ kể từ lúc nhận quẻ xăm.
        {user && state ? ` Tuần này bạn đã rút ${used}/${WEEKLY_FORTUNES} lần.` : ""}
      </p>

      <div className="fortune-stage">
        <div className={`fortune-tube${shaking ? " is-shaking" : ""}`} aria-hidden>
          <i />
          <i />
          <i />
          <i />
          <i />
          <span lang="zh">籤</span>
        </div>
        <button
          type="button"
          className="temple-btn temple-btn-lg"
          disabled={!user || shaking || used >= WEEKLY_FORTUNES}
          onClick={() => void run()}
        >
          {shaking ? "Đang xin xăm…" : "Xin xăm"}
        </button>
        {!user ? <p className="temple-note">Đăng nhập để xin xăm.</p> : null}
        {user && used >= WEEKLY_FORTUNES ? (
          <p className="temple-note">Tuần này bạn đã rút đủ {WEEKLY_FORTUNES} lần.</p>
        ) : null}
        {error ? <p className="temple-error">{error}</p> : null}
      </div>

      <div aria-live="polite">{shown ? <FortuneCard drawn={shown} /> : null}</div>

      {state && state.fortunes.length > 0 ? (
        <section className="temple-block">
          <h3 className="doc-heading">Quẻ đã rút</h3>
          <ul className="temple-log">
            {state.fortunes.map((row) => (
              <li key={row.id}>
                <time>{when(row.createdAt)}</time>
                <button
                  type="button"
                  className="temple-link"
                  onClick={() => setShown({ fortune: row.fortune, aspect: row.aspect })}
                >
                  Quẻ {row.fortune.no} · {row.fortune.name} ({row.fortune.level}) — {row.aspect}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <details className="temple-details">
        <summary>Vi phạm: không xin xăm hoặc không trả tình huống đúng hạn</summary>
        <div className="ref-table-scroll">
          <table className="ref-table">
            <thead>
              <tr>
                <th>Lần vi phạm</th>
                <th>Phạt</th>
                <th>Tình huống</th>
              </tr>
            </thead>
            <tbody>
              {fortunePenalties.map((row) => (
                <tr key={row.no}>
                  <td>{row.no}</td>
                  <td>{row.penalty}</td>
                  <td>{row.story}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
