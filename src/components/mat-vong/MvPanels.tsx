import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { drawMvBoxes } from "@/lib/mat-vong.functions";
import { SCOPES, TIERS, eraseCost, mvError, reasoningReward, reduceCost, scopeOf, tierOf, type Scope } from "@/lib/mat-vong";
import { when } from "@/components/temple/useTemple";
import { useMv, useMvWrite } from "./useMv";

export function MvGate({ children, mainline = false }: { children: ReactNode; mainline?: boolean }) {
  const { ready, user, state, loading, error, refresh } = useMv();
  if (!ready || loading) return <p className="ref-text">Đang tải sổ Mật Vọng…</p>;
  if (!user) return <p className="mv-notice">Đăng nhập để tham gia Mật Vọng. <Link to="/auth" className="temple-link">Đăng nhập</Link></p>;
  if (error) return <div className="mv-notice">Chưa đọc được sổ Mật Vọng. <button type="button" className="temple-link" onClick={() => void refresh()}>Thử lại</button></div>;
  if (mainline && !state?.mainline) return <p className="mv-notice">QTV chưa cấp quyền chính tuyến cho tài khoản này. Bạn vẫn có thể tham gia tin đồn.</p>;
  return children;
}
export function MvFeedback({ error, message }: { error: string; message?: string }) {
  return <div aria-live="polite">{error ? <p className="temple-error" role="alert">{error}</p> : message ? <p className="mv-notice">{message}</p> : null}</div>;
}
const value = (form: FormData, name: string) => String(form.get(name) ?? "");
const status = (s: string) => s === "pending" ? "Chờ QTV" : s === "rejected" ? "Không duyệt" : s === "scored" ? "Đã chấm" : "Đã phát tin";

export function InvestigationPanel() {
  const { state } = useMv();
  const client = useQueryClient();
  const draw = useServerFn(drawMvBoxes);
  const write = useMvWrite();
  const [error, setError] = useState("");
  const [caseId, setCaseId] = useState(1);
  const [keyword, setKeyword] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const batch = state?.batch;
  const drawing = useMutation({
    mutationFn: () => { setError(""); return draw({ data: { caseId, keyword } }); },
    onSuccess: async (result) => {
      if (!result.ok) { setError(mvError(result.error)); return; }
      setSelected(null);
      await client.invalidateQueries({ queryKey: ["mat-vong"] });
    },
    onError: () => setError(mvError("UNKNOWN")),
  });
  return <div className="mv-stack">
    <p className="ref-text">Nhập từ khóa liên quan vụ án để nhận ngẫu nhiên 6 hộp. Chỉ chọn mua 1 hộp; lần mua tiếp theo phải rút bộ mới. Phong Văn / Lược Vụ / Phá Cục có giá 1 / 2 / 3 Mật Vọng lệnh.</p>
    <MvGate mainline>
      <form className="mv-form mv-search" onSubmit={(e) => { e.preventDefault(); drawing.mutate(); }}>
        <label>Vụ án<select className="temple-input" value={caseId} onChange={(e) => setCaseId(Number(e.target.value))}>{state?.cases.map((c) => <option key={c.id} value={c.id}>{c.name}{c.enabled ? "" : " · chưa mở"}</option>)}</select></label>
        <label>Từ khóa điều tra<input className="temple-input" required maxLength={100} placeholder="Ví dụ: Hậu cung ma nữ" value={keyword} onChange={(e) => setKeyword(e.target.value)} /></label>
        <button className="temple-btn" type="submit" disabled={drawing.isPending}>Rút 6 hộp manh mối</button>
      </form>
      <MvFeedback error={error || write.error} message={write.message} />
      {batch ? <section className="mv-stack">
        <h2 className="doc-heading">Bộ hộp: {batch.keyword}</h2>
        <p className="ref-text">Chọn một hộp rồi xác nhận đổi lệnh. Thông tin chỉ xuất hiện sau khi mua.</p>
        <div className="mv-boxes">{batch.boxes.map((box) => <button key={box.id} type="button" className={`mv-box ${selected === box.id ? "is-selected" : ""}`} aria-pressed={selected === box.id} onClick={() => setSelected(box.id)}>
          <span className="mv-box-mark" aria-hidden>密</span><strong>{box.title}</strong><span>{tierOf(box.tier)} · {box.tier} lệnh</span>
        </button>)}</div>
        <button type="button" className="temple-btn" disabled={selected === null || write.isPending} onClick={() => {
          if (selected !== null) write.mutate({ action: "buy", batchId: batch.id, clueId: selected }, { onSuccess: (result) => { if (result.ok) setSelected(null); } });
        }}>Đổi lệnh lấy manh mối</button>
      </section> : null}
    </MvGate>
    <section className="temple-block mv-stack">
      <h2 className="doc-heading">Manh mối đã nhận</h2>
      <p className="ref-text">Đưa manh mối vào bài diễn và suy luận hợp lý để QTV chấm thưởng. Không sử dụng thông tin chưa nhận từ hệ thống hoặc người chơi khác trong mạch diễn.</p>
      {(state?.receipts ?? []).length === 0 ? <p className="ref-text">Chưa có manh mối đã nhận.</p> : state?.receipts.map((r) => <article key={r.id} className="mv-card mv-stack">
        <header><span className="label-caps">{tierOf(r.tier)} · {when(r.created_at)}</span><h3>{r.title}</h3></header>
        <p className="ref-text">{r.body}</p>
        {r.meta?.erased ? <p className="mv-notice">Dấu vết đã bị xóa. Thông tin bạn đã nhận vẫn được giữ trong sổ.</p> : state.mainline ? <div className="mv-actions">
          <button type="button" className="temple-link" disabled={!r.meta?.erasable || write.isPending} onClick={() => { if (window.confirm(`Xóa dấu vết với giá ${eraseCost(r.tier)} HK?`)) write.mutate({ action: "erase", clueId: r.clue_id }); }}>Xóa dấu vết · {eraseCost(r.tier)} HK</button>
          <button type="button" className="temple-link" disabled={!r.meta || r.meta.reduced >= r.meta.reduce_max || write.isPending} onClick={() => { if (window.confirm(`Giảm 1 người tiếp cận với giá ${reduceCost(r.tier)} HK?`)) write.mutate({ action: "reduce", clueId: r.clue_id, qty: 1 }); }}>Giảm 1 người · {reduceCost(r.tier)} HK</button>
          <span>Đã giảm {r.meta?.reduced ?? 0}/{r.meta?.reduce_max ?? 0}</span>
        </div> : null}
      </article>)}
      <p className="mv-notice">Xóa dấu vết: 1 lần/tuần chung ba bậc. Giảm người tiếp cận: Phong Văn 3, Lược Vụ 3, Phá Cục 1 người/tuần. Lượt làm mới thứ Sáu 09:00, không cộng dồn.</p>
    </section>
  </div>;
}

export function RumorPanel() {
  const { state } = useMv();
  const write = useMvWrite();
  const [scope, setScope] = useState<Scope>("public");
  const checking = write.isPending && write.variables?.action === "check";
  const lastCheck = state?.checks[0];
  return <div className="mv-stack">
    <p className="ref-text">Chỉ gửi tin đồn trong mạch diễn. QTV xét tình tiết, thân phận và đối tượng trước khi phát tin; thời hạn xử lý là 48 giờ. Mỗi tuần gửi tối đa 1 tin, điều tra nguồn tin tối đa 2 lần; lượt làm mới thứ Sáu, không cộng dồn.</p>
    <MvGate>
      <form className="mv-form mv-card" onSubmit={(e) => {
        e.preventDefault(); const form = new FormData(e.currentTarget);
        write.mutate({ action: "rumor", scope, content: value(form,"content"), context: value(form,"context") });
      }}>
        <h2 className="doc-heading">Loan truyền tin tức</h2>
        <label>Phạm vi ban đầu<select className="temple-input" value={scope} onChange={(e) => setScope(e.target.value as Scope)}>{SCOPES.map((s) => <option key={s.id} value={s.id}>{s.name} · {s.fee} HK</option>)}</select></label>
        <p className="ref-text">{scopeOf(scope).description}. Không thể kiểm soát thông tin lan truyền tiếp trong mạch diễn.</p>
        <label>Nội dung tin đồn<textarea className="temple-input" name="content" required minLength={10} maxLength={3000} rows={4} /></label>
        <label>Tình tiết và nguyên do hợp lý<textarea className="temple-input" name="context" required minLength={10} maxLength={3000} rows={3} /></label>
        <p className="mv-notice">Phí {scopeOf(scope).fee} HK trừ khi gửi yêu cầu. Đã dùng {state?.rumorsThisWeek ?? 0}/1 lượt tuần này.</p>
        <button className="temple-btn" type="submit" disabled={write.isPending || (state?.rumorsThisWeek ?? 0) >= 1}>Trả phí và gửi QTV</button>
      </form>
      <MvFeedback error={write.error} message={write.message} />
      <section className="mv-stack"><h2 className="doc-heading">Tin tức đã được duyệt</h2><p className="ref-text">Đã điều tra {state?.checksThisWeek ?? 0}/2 lần tuần này. Kết quả chính xác mặc định 50%; khi QTV xác nhận người tung tin vượt quyền, tỷ lệ là 90%.</p>
        {!state?.posts.length ? <p className="ref-text">Chưa có tin tức trong phạm vi của bạn.</p> : state.posts.map((p) => <article className="mv-card mv-stack" key={p.id}>
          <span className="label-caps">{scopeOf(p.scope).name} · {when(p.created_at)}</span><p className="ref-text">{p.content}</p>
          <button type="button" className="temple-btn" disabled={write.isPending || state.checksThisWeek >= 2} onClick={() => { if (window.confirm(`Điều tra người tung tin với giá ${scopeOf(p.scope).investigationFee} HK?`)) write.mutate({ action: "check", postId: p.id }); }}>Điều tra · {scopeOf(p.scope).investigationFee} HK</button>
        </article>)}
      </section>
      <section className="mv-stack"><h2 className="doc-heading">Kết quả điều tra nguồn tin</h2>
        <div className="mv-wheel-stage" aria-busy={checking}>
          <div className="mv-wheel-pointer" aria-hidden>▼</div>
          <div className={`mv-wheel ${checking ? "is-spinning" : ""}`} data-result={lastCheck?.success ? "success" : "empty"} aria-hidden>
            <span>Có kết quả<br />chính xác</span><span>Không có<br />manh mối</span>
          </div>
          <p className="ref-text" role="status">{checking ? "Đang điều tra nguồn tin…" : lastCheck ? (lastCheck.success ? "Kết quả gần nhất: điều tra chính xác." : "Kết quả gần nhất: không có manh mối.") : "Chọn một bản tin và trả phí điều tra để quay nhận kết quả."}</p>
        </div>
        {!state?.checks.length ? <p className="ref-text">Chưa có kết quả điều tra.</p> : state.checks.map((r) => <article key={r.id} className="mv-card"><p className="label-caps">{when(r.created_at)}</p><h3>{r.success ? "Điều tra có kết quả chính xác" : "Điều tra không có manh mối"}</h3>{r.success ? <p className="ref-text">Người tung tin: <strong>{r.author_name}</strong>. {r.witness ? "Bạn có thể chụp kết quả và liên hệ QTV thuê NPC làm chứng." : "Không hỗ trợ NPC làm chứng cho phạm vi này."}</p> : null}</article>)}
      </section>
      <section className="mv-stack"><h2 className="doc-heading">Tin đồn đã gửi</h2>
        {!state?.rumors.length ? <p className="ref-text">Chưa gửi tin đồn.</p> : state.rumors.map((r) => <article key={r.id} className="mv-card"><p className="label-caps">{status(r.status)} · {when(r.created_at)}</p><p className="ref-text">{r.content}</p>{r.note ? <p className="mv-notice">QTV: {r.note}</p> : null}</article>)}
      </section>
    </MvGate>
  </div>;
}

export function ReasoningPanel() {
  const { state } = useMv();
  const write = useMvWrite();
  return <div className="mv-stack">
    <p className="ref-text">Xác nhận sự thật của toàn bộ vụ án, không dành cho suy luận nhỏ. Trình bày đầy đủ luận điểm, manh mối và tình tiết hợp lý; QTV chấm thang điểm 10 và thưởng trực tiếp vào sổ Hòa kim. Tối đa 2 lần/tuần, làm mới thứ Sáu.</p>
    <div className="mv-rewards">{[5,6,7,8,9,10].map((score) => <div key={score}><strong>{score === 10 ? "10" : `${score}–${score}.9`} điểm</strong><span>{reasoningReward(score)} HK</span></div>)}</div>
    <p className="ref-text">Dưới 5 điểm: không thưởng.</p>
    <MvGate mainline>
      <form className="mv-form mv-card" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); write.mutate({ action: "reason", caseId: Number(value(f,"caseId")), content: value(f,"content"), links: value(f,"links") }); }}>
        <h2 className="doc-heading">Gửi suy luận toàn vụ án</h2>
        <label>Vụ án<select className="temple-input" name="caseId">{state?.cases.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
        <label>Suy luận và manh mối làm căn cứ<textarea className="temple-input" name="content" required minLength={30} maxLength={12000} rows={8} /></label>
        <label>Liên kết bài diễn, tình tiết nhận thông tin<textarea className="temple-input" name="links" maxLength={3000} rows={3} /></label>
        <button type="submit" className="temple-btn" disabled={write.isPending || (state?.reasonsThisWeek ?? 0) >= 2}>Gửi QTV chấm · {state?.reasonsThisWeek ?? 0}/2 lượt</button>
      </form>
      <MvFeedback error={write.error} message={write.message} />
    </MvGate>
    <section className="mv-stack"><h2 className="doc-heading">Suy luận đã gửi</h2>
      {!state?.reasonings.length ? <p className="ref-text">Chưa gửi suy luận.</p> : state.reasonings.map((r) => <article key={r.id} className="mv-card mv-stack"><span className="label-caps">{status(r.status)} · {when(r.created_at)}</span><p className="ref-text mv-prewrap">{r.content}</p>{r.status === "scored" ? <p className="mv-notice">{r.score} điểm · Đã nhận {r.reward} HK. {r.note}</p> : null}</article>)}
    </section>
  </div>;
}