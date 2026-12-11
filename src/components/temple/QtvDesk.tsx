import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { adminGrant, adminSetQtv, getAdminOverview } from "@/lib/temple.functions";
import { templeError } from "@/lib/temple";
import { useTempleState, when } from "./useTemple";

const FIELDS = [
  ["spins", "Lượt quay"],
  ["silver", "Hòa bạc"],
  ["gold", "Hòa kim"],
  ["merit", "Công đức"],
] as const;
type Field = (typeof FIELDS)[number][0];
const EMPTY: Record<Field, string> = { spins: "", silver: "", gold: "", merit: "" };

export function QtvDesk() {
  const { ready, user, state, loading, refresh } = useTempleState();
  const isAdmin = state?.isAdmin === true;
  const fetchOverview = useServerFn(getAdminOverview);
  const grant = useServerFn(adminGrant);
  const setQtv = useServerFn(adminSetQtv);
  const overview = useQuery({
    queryKey: ["temple", "admin", user?.id ?? ""],
    queryFn: () => fetchOverview(),
    enabled: isAdmin,
  });
  const [open, setOpen] = useState("");
  const [form, setForm] = useState(EMPTY);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const done = async (result: { ok: boolean; error?: string }) => {
    if (!result.ok) {
      setError(templeError(result.error ?? "UNKNOWN"));
      return;
    }
    setOpen("");
    setForm(EMPTY);
    setNote("");
    await Promise.all([overview.refetch(), refresh()]);
  };
  const change = useMutation({
    mutationFn: (input: { userId: string; unlocked: boolean | null; amounts: Record<Field, number> }) =>
      grant({ data: { userId: input.userId, unlocked: input.unlocked, note, ...input.amounts } }),
    onSuccess: done,
    onError: () => setError(templeError("UNKNOWN")),
  });
  const role = useMutation({
    mutationFn: (input: { userId: string; on: boolean }) => setQtv({ data: input }),
    onSuccess: done,
    onError: () => setError(templeError("UNKNOWN")),
  });
  const zero = { spins: 0, silver: 0, gold: 0, merit: 0 };

  if (!ready || loading) return <p className="ref-text">Đang tải…</p>;
  if (!user) return <p className="ref-text">Đăng nhập bằng tài khoản QTV để vào trang này.</p>;
  if (!isAdmin) return <p className="ref-text">Trang này chỉ dành cho QTV.</p>;

  return (
    <div>
      <p className="ref-text">
        Cấp hoặc trừ lượt quay, Hòa bạc, Hòa kim, công đức cho từng người chơi (ghi số âm để trừ), và mở
        khóa dâng hương sau khi người chơi gửi minh chứng đạt điều kiện tham gia.
      </p>
      {error ? <p className="temple-error">{error}</p> : null}
      <div className="ref-table-scroll">
        <table className="ref-table ref-table-wide">
          <thead>
            <tr>
              <th>Người chơi</th>
              {FIELDS.map(([key, label]) => (
                <th key={key}>{label}</th>
              ))}
              <th>Dâng hương</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {(overview.data?.players ?? []).map((player) => (
              <tr key={player.id}>
                <td>
                  <strong>{player.name || "(chưa đặt tên)"}</strong>
                  {player.isAdmin ? " · QTV" : ""}
                  <br />
                  <span className="temple-account-mail">{player.email}</span>
                </td>
                {FIELDS.map(([key]) => (
                  <td key={key}>{player[key]}</td>
                ))}
                <td>
                  <button
                    type="button"
                    className="temple-link"
                    disabled={change.isPending}
                    onClick={() => change.mutate({ userId: player.id, unlocked: !player.unlocked, amounts: zero })}
                  >
                    {player.unlocked ? "Đã mở · khóa lại" : "Đang khóa · mở khóa"}
                  </button>
                </td>
                <td>
                  {open === player.id ? (
                    <form
                      className="qtv-form"
                      onSubmit={(event) => {
                        event.preventDefault();
                        setError("");
                        const amounts = {
                          spins: Math.trunc(Number(form.spins) || 0),
                          silver: Math.trunc(Number(form.silver) || 0),
                          gold: Math.trunc(Number(form.gold) || 0),
                          merit: Math.trunc(Number(form.merit) || 0),
                        };
                        change.mutate({ userId: player.id, unlocked: null, amounts });
                      }}
                    >
                      {FIELDS.map(([key, label]) => (
                        <label key={key}>
                          {label}
                          <input
                            className="temple-input"
                            type="number"
                            value={form[key]}
                            onChange={(event) => setForm((f) => ({ ...f, [key]: event.target.value }))}
                          />
                        </label>
                      ))}
                      <label className="qtv-note">
                        Ghi chú
                        <input className="temple-input" value={note} maxLength={200} onChange={(event) => setNote(event.target.value)} />
                      </label>
                      <button type="submit" className="temple-btn" disabled={change.isPending}>
                        Ghi sổ
                      </button>
                      <button type="button" className="temple-link" onClick={() => setOpen("")}>
                        Hủy
                      </button>
                    </form>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="temple-link"
                        onClick={() => {
                          setOpen(player.id);
                          setForm(EMPTY);
                          setNote("");
                        }}
                      >
                        Cấp / trừ
                      </button>
                      {player.id === user.id ? null : (
                        <button
                          type="button"
                          className="temple-link"
                          disabled={role.isPending}
                          onClick={() => role.mutate({ userId: player.id, on: !player.isAdmin })}
                        >
                          {player.isAdmin ? "Bỏ quyền QTV" : "Đặt làm QTV"}
                        </button>
                      )}
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="temple-block">
        <h3 className="doc-heading">Hoạt động gần đây</h3>
        {(overview.data?.activity ?? []).length === 0 ? (
          <p className="ref-text">Chưa có hoạt động nào.</p>
        ) : (
          <ul className="temple-log">
            {(overview.data?.activity ?? []).map((row) => (
              <li key={row.id}>
                <time>{when(row.at)}</time>
                <span>
                  <strong>{row.who}</strong> · {row.what}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
