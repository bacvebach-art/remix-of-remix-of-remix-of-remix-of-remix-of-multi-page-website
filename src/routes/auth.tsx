import { useState } from "react";
import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { lovable } from "@/integrations/lovable";
import { useAuth } from "@/hooks/use-auth";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/auth")({
  head: () => {
    const head = pageHead("Đăng nhập", "Đăng nhập để tham gia các hoạt động của Chính Giác Cung.");
    return { meta: [...head.meta, { name: "robots", content: "noindex" }] };
  },
  component: Page,
});

function Page() {
  const { ready, user } = useAuth();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (ready && user) return <Navigate to="/chinh-giac-cung" replace />;

  async function signIn() {
    setBusy(true);
    setError("");
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: `${window.location.origin}/auth` });
    if (result.error) {
      setError("Chưa đăng nhập được. Bạn thử lại.");
      setBusy(false);
    }
  }

  return (
    <div className="py-16 lg:py-24">
      <div className="doc-container">
        <div className="frame-box paper-surface auth-sheet">
          <p className="theme-han" lang="zh" aria-hidden>
            正覺宮
          </p>
          <h1 className="font-display text-4xl text-primary">Đăng nhập</h1>
          <p className="ref-text mt-4">
            Mỗi người chơi dùng một tài khoản để nhận lượt quay, ghi nhận công đức và xin xăm tại Chính
            Giác Cung.
          </p>
          <button type="button" className="google-btn" disabled={busy} onClick={() => void signIn()}>
            <svg aria-hidden="true" width="18" height="18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
              <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
            </svg>
            Tiếp tục với Google
          </button>
          {error ? <p className="temple-error">{error}</p> : null}
          <p className="mt-8">
            <Link to="/chinh-giac-cung" className="temple-link">
              Về Chính Giác Cung
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
