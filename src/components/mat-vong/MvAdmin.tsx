import { useState } from "react";
import { getRouteApi } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getMvAdmin, getMvAdminClues } from "@/lib/mat-vong.functions";
import { scopeOf, tierOf } from "@/lib/mat-vong";
import { useTempleState, when } from "@/components/temple/useTemple";
import { useMvAdminWrite } from "./useMv";
import { MvFeedback } from "./MvPanels";

const route = getRouteApi("/mat-vong/qtv");
const val = (f: FormData, k: string) => String(f.get(k) ?? "");
export function MvAdmin() {
  const { ready, user, state, loading } = useTempleState();
  const { q } = route.useSearch();
  const navigate = route.useNavigate();
  const fetch = useServerFn(getMvAdmin);
  const fetchClues = useServerFn(getMvAdminClues);
  const write = useMvAdminWrite();
  const [caseId, setCaseId] = useState(1);
  const overview = useQuery({ queryKey: ["mat-vong","admin",user?.id ?? "",q ?? ""], queryFn: () => fetch({ data: { q: (q ?? "").slice(0,100) } }), enabled: state?.isAdmin === true, retry: false });
  const clues = useQuery({ queryKey: ["mat-vong","admin-clues",user?.id ?? "",caseId], queryFn: () => fetchClues({ data: { caseId } }), enabled: state?.isAdmin === true, retry: false });
  if (!ready || loading) return <p className="ref-text">Đang tải…</p>;
  if (!user || !state?.isAdmin) return <p className="mv-notice">Trang này chỉ dành cho QTV.</p>;
  if (overview.isPending) return <p className="ref-text">Đang tải sổ QTV…</p>;
  if (overview.isError) return <p className="temple-error">Không đọc được sổ QTV. <button type="button" className="temple-link" onClick={() => void overview.refetch()}>Thử lại</button></p>;
  const data = overview.data;
  const names = new Map(data.players.map((p) => [p.id,p.character_name || p.email || p.id]));
  return <div className="mv-stack">
    <MvFeedback error={write.error} message={write.message} />
    <section className="mv-stack"><h2 className="doc-heading">Ngày vụ án</h2><p className="ref-text">Ngày 1 là ngày bắt đầu theo giờ Việt Nam. Vụ án chỉ nhận điều tra khi đã mở và tới ngày bắt đầu. Giữ nguyên ngày trong suốt vụ án để hạn manh mối không bị thay đổi.</p>
      {data.cases.map((c) => <form key={`${c.id}-${c.start_date}-${c.enabled}`} className="mv-card mv-form mv-search" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); write.mutate({ action:"case",caseId:c.id,startDate:val(f,"date"),enabled:f.has("enabled") }); }}>
        <h3>{c.name}</h3><label>Ngày bắt đầu<input className="temple-input" type="date" name="date" required defaultValue={c.start_date ?? ""} /></label><label className="mv-checkbox"><input type="checkbox" name="enabled" defaultChecked={c.enabled} /> Mở vụ án</label><button type="submit" className="temple-btn" disabled={write.isPending}>Lưu lịch vụ án</button>
      </form>)}
    </section>
    <section className="mv-stack"><h2 className="doc-heading">Quyền chính tuyến và Mật Vọng lệnh</h2>
      <form className="mv-form mv-search" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); const text = val(f,"q"); void navigate({ search: text ? { q: text } : {} }); }}><label>Tìm email người chơi<input className="temple-input" name="q" defaultValue={q ?? ""} maxLength={100} /></label><button className="temple-btn" type="submit">Tìm người chơi</button></form>
      <p className="ref-text">Hiện tối đa 100 tài khoản phù hợp; tìm bằng email nếu chưa thấy. Nhóm Hậu cung / Quan trường và đại tộc, trung tộc quyết định người nhận tin được duyệt.</p>
      {data.players.map((p) => <article key={`${p.id}-${p.member?.mainline}-${p.member?.audience}-${p.member?.clan}`} className="mv-card mv-stack">
        <h3>{p.character_name || "Chưa đặt tên"}</h3><p className="temple-account-mail">{p.email} · {p.tokens} Mật Vọng lệnh</p>
        <form className="mv-form mv-search" onSubmit={(e) => { e.preventDefault(); const f=new FormData(e.currentTarget); const audience=val(f,"audience"); if (audience!=="public" && audience!=="harem" && audience!=="officials") return; write.mutate({ action:"member",userId:p.id,mainline:f.has("mainline"),audience,clan:f.has("clan") }); }}>
          <label className="mv-checkbox"><input type="checkbox" name="mainline" defaultChecked={p.member?.mainline ?? false} /> Người chơi chính tuyến</label>
          <label>Nhóm thân phận<select className="temple-input" name="audience" defaultValue={p.member?.audience ?? "public"}><option value="public">Phổ thông</option><option value="harem">Hậu cung</option><option value="officials">Quan trường</option></select></label>
          <label className="mv-checkbox"><input type="checkbox" name="clan" defaultChecked={p.member?.clan ?? false} /> Đại tộc / trung tộc</label><button type="submit" className="temple-btn" disabled={write.isPending}>Lưu quyền</button>
        </form>
        <form className="mv-form mv-search" onSubmit={(e) => { e.preventDefault(); const f=new FormData(e.currentTarget); write.mutate({ action:"grant",userId:p.id,tokens:Number(val(f,"tokens")),note:val(f,"note") }); }}>
          <label>Cấp / trừ Mật Vọng lệnh<input className="temple-input" type="number" name="tokens" required min={-1000000} max={1000000} defaultValue={0} /></label><label>Ghi chú<input className="temple-input" name="note" maxLength={200} /></label><button type="submit" className="temple-btn" disabled={write.isPending}>Ghi lệnh</button>
        </form>
      </article>)}
    </section>
    <section className="mv-stack"><h2 className="doc-heading">Tin đồn chờ duyệt</h2><p className="ref-text">Kiểm tra tình tiết hợp lý và thân phận. Đánh dấu vượt quyền để tỷ lệ điều tra nguồn tin là 90%. Không đưa tên người gửi vào nội dung phát tin.</p>
      {!data.rumors.length ? <p className="ref-text">Không có tin đồn chờ duyệt.</p> : data.rumors.map((r) => <form key={r.id} className="mv-card mv-form" onSubmit={(e) => { e.preventDefault(); const f=new FormData(e.currentTarget); write.mutate({ action:"review_rumor",id:r.id,approve:val(f,"decision")==="approve",overreach:f.has("overreach"),note:val(f,"note") }); }}>
        <h3>{names.get(r.user_id) ?? r.user_id} · {scopeOf(r.scope).name}</h3><p className="label-caps">Nhận {when(r.created_at)} · Hạn xử lý {when(new Date(new Date(r.created_at).getTime()+48*3600_000).toISOString())}</p><p className="ref-text mv-prewrap">{r.content}</p><p className="mv-notice">Tình tiết: {r.context}</p>
        <label className="mv-checkbox"><input type="checkbox" name="overreach" /> Tung tin vượt quyền</label><label>Quyết định<select className="temple-input" name="decision"><option value="approve">Duyệt và phát tin</option><option value="reject">Không duyệt</option></select></label><label>Nhận xét<textarea className="temple-input" name="note" maxLength={1000} rows={2} /></label><button className="temple-btn" type="submit" disabled={write.isPending}>Xác nhận duyệt</button>
      </form>)}
    </section>
    <section className="mv-stack"><h2 className="doc-heading">Suy luận chờ chấm</h2>
      {!data.reasons.length ? <p className="ref-text">Không có suy luận chờ chấm.</p> : data.reasons.map((r) => <form key={r.id} className="mv-card mv-form" onSubmit={(e) => { e.preventDefault(); const f=new FormData(e.currentTarget); write.mutate({ action:"score",id:r.id,score:Number(val(f,"score")),note:val(f,"note") }); }}>
        <h3>{names.get(r.user_id) ?? r.user_id} · {data.cases.find((c)=>c.id===r.case_id)?.name}</h3><p className="label-caps">{when(r.created_at)}</p><p className="ref-text mv-prewrap">{r.content}</p><p className="ref-text mv-prewrap">Căn cứ: {r.links || "Chưa có liên kết"}</p>
        <label>Điểm (0–10)<input className="temple-input" type="number" name="score" required min={0} max={10} step={0.1} /></label><label>Nhận xét<textarea className="temple-input" name="note" maxLength={1000} rows={2} /></label><button type="submit" className="temple-btn" disabled={write.isPending}>Chấm và cộng thưởng</button>
      </form>)}
    </section>
    <section className="mv-stack"><h2 className="doc-heading">Kho manh mối · chỉ QTV</h2><label className="mv-form">Chọn vụ án<select className="temple-input" value={caseId} onChange={(e)=>setCaseId(Number(e.target.value))}>{data.cases.map((c)=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
      {clues.isError ? <p className="temple-error">Chưa đọc được kho manh mối.</p> : clues.data?.map((c)=><details key={c.id} className="mv-card"><summary>{c.id}. {c.title} · {tierOf(c.rank)}{c.trap ? " · GÀI" : ""}</summary><div className="mv-stack mv-detail"><p className="ref-text">{c.body}</p><p className="ref-text">Từ khóa: {c.keyword}. Ngày {c.fromDay}–{c.toDay ?? "hết vụ án"}. Tối đa {c.capacity} người; cho giảm {c.reduceMax} người. {c.erasable ? "Cho xóa dấu vết." : "Không cho xóa dấu vết."}</p><p className="ref-text">{c.state?.erased ? "Đã bị xóa dấu vết." : "Chưa xóa dấu vết."} Đã giảm {c.state?.reduced ?? 0} người.</p><button type="button" className="temple-link" disabled={write.isPending} onClick={()=>write.mutate({ action:"clue",clueId:c.id,enabled:!c.state?.enabled })}>{c.state?.enabled ? "Tạm ngừng manh mối" : "Mở manh mối"}</button></div></details>)}
    </section>
  </div>;
}