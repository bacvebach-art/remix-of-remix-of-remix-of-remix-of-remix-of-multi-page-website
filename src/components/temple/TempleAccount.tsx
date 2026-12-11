import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { saveCharacterName } from "@/lib/temple.functions";
import { useTempleState } from "./useTemple";

// Session-driven strip at the top of every temple page: sign-in prompt, or the player's ledger.
export function TempleAccount({ area = "temple" }: { area?: "temple" | "mat-vong" }) {
  const { ready, user, state, loading, refresh } = useTempleState();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const save = useServerFn(saveCharacterName);
  const [draft, setDraft] = useState<string | null>(null);
  const rename = useMutation({
    mutationFn: (name: string) => save({ data: { name } }),
    onSuccess: async () => {
      setDraft(null);
      await refresh();
    },
  });

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: area === "mat-vong" ? "/mat-vong" : "/chinh-giac-cung", replace: true });
  }

  if (!ready) return <div className="temple-account" aria-hidden />;
  if (!user) {
    return (
      <div className="temple-account">
        <p>{area === "mat-vong" ? "Đăng nhập để phát lệnh, theo dõi tin tức và gửi suy luận tại Mật Vọng." : "Đăng nhập để nhận lượt quay, ghi nhận công đức và xin xăm."}</p>
        <Link to="/auth" className="temple-btn">
          Đăng nhập
        </Link>
      </div>
    );
  }
  const account = state?.account;
  const name = state?.characterName ?? "";
  const editing = draft !== null || (!loading && state !== undefined && name === "");
  return (
    <div className="temple-account">
      <div className="temple-account-who">
        {editing ? (
          <form
            className="temple-inline-form"
            onSubmit={(event) => {
              event.preventDefault();
              const value = (draft ?? "").trim();
              if (value) rename.mutate(value);
            }}
          >
            <label htmlFor="temple-name">Tên nhân vật</label>
            <input
              id="temple-name"
              className="temple-input"
              value={draft ?? ""}
              maxLength={80}
              onChange={(event) => setDraft(event.target.value)}
            />
            <button type="submit" className="temple-btn" disabled={rename.isPending}>
              Lưu
            </button>
          </form>
        ) : (
          <p>
            <strong>{name || "…"}</strong>
            <button type="button" className="temple-link" onClick={() => setDraft(name)}>
              Đổi tên
            </button>
          </p>
        )}
        <p className="temple-account-mail">{user.email}</p>
      </div>
      <dl className="temple-ledger">
        <div>
          <dt>Lượt quay</dt>
          <dd>{account?.spins ?? "–"}</dd>
        </div>
        <div>
          <dt>Hòa bạc</dt>
          <dd>{account?.silver ?? "–"}</dd>
        </div>
        <div>
          <dt>Hòa kim</dt>
          <dd>{account?.gold ?? "–"}</dd>
        </div>
        <div>
          <dt>Công đức</dt>
          <dd>{account?.merit ?? "–"}</dd>
        </div>
      </dl>
      <button type="button" className="temple-link" onClick={() => void signOut()}>
        Đăng xuất
      </button>
    </div>
  );
}
