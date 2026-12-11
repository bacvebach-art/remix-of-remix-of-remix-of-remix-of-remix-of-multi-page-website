import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { mvErrorCode, mvWeekStart } from "./mat-vong";
import type { Json } from "@/integrations/supabase/types";

const caseId = z.number().int().min(1).max(5);
const scope = z.enum(["public", "harem", "officials", "clans"]);
const actionInput = z.discriminatedUnion("action", [
  z.object({ action: z.literal("buy"), batchId: z.uuid(), clueId: z.number().int().min(1).max(120) }),
  z.object({ action: z.literal("erase"), clueId: z.number().int().min(1).max(120) }),
  z.object({ action: z.literal("reduce"), clueId: z.number().int().min(1).max(120), qty: z.number().int().min(1).max(3) }),
  z.object({ action: z.literal("rumor"), scope, content: z.string().trim().min(10).max(3000), context: z.string().trim().min(10).max(3000) }),
  z.object({ action: z.literal("check"), postId: z.uuid() }),
  z.object({ action: z.literal("reason"), caseId, content: z.string().trim().min(30).max(12000), links: z.string().trim().max(3000) }),
]);
export type MvActionInput = z.infer<typeof actionInput>;
const adminInput = z.discriminatedUnion("action", [
  z.object({ action: z.literal("grant"), userId: z.uuid(), tokens: z.number().int().min(-1000000).max(1000000), note: z.string().trim().max(200) }),
  z.object({ action: z.literal("member"), userId: z.uuid(), mainline: z.boolean(), audience: z.enum(["public", "harem", "officials"]), clan: z.boolean() }),
  z.object({ action: z.literal("case"), caseId, enabled: z.boolean(), startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) }),
  z.object({ action: z.literal("clue"), clueId: z.number().int().min(1).max(120), enabled: z.boolean() }),
  z.object({ action: z.literal("review_rumor"), id: z.uuid(), approve: z.boolean(), overreach: z.boolean(), note: z.string().trim().max(1000) }),
  z.object({ action: z.literal("score"), id: z.uuid(), score: z.number().min(0).max(10), note: z.string().trim().max(1000) }),
]);
export type MvAdminInput = z.infer<typeof adminInput>;

export const getMvState = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase: db, userId } = context;
    const [member, account, cases, receipts, rumors, posts] = await Promise.all([
      db.from("mv_members").select("mainline,audience,clan").eq("user_id", userId).maybeSingle(),
      db.from("mv_accounts").select("tokens").eq("user_id", userId).maybeSingle(),
      db.from("mv_cases").select("id,name,start_date,enabled").order("id"),
      db.from("mv_receipts").select("id,clue_id,title,body,tier,created_at").eq("user_id", userId).order("created_at", { ascending: false }).limit(120),
      db.from("mv_rumors").select("id,content,scope,status,note,created_at").eq("user_id", userId).order("created_at", { ascending: false }).limit(20),
      db.from("mv_posts").select("id,content,scope,created_at").order("created_at", { ascending: false }).limit(40),
    ]);
    const [checks, reasonings, events, pendingBatch] = await Promise.all([
      db.from("mv_checks").select("id,post_id,success,author_name,witness,created_at").eq("user_id", userId).order("created_at", { ascending: false }).limit(20),
      db.from("mv_reasonings").select("id,case_id,content,status,score,reward,note,created_at").eq("user_id", userId).order("created_at", { ascending: false }).limit(20),
      db.from("mv_events").select("id,kind,tier,qty,gold,tokens,detail,created_at").eq("user_id", userId).order("created_at", { ascending: false }).limit(40),
      db.from("mv_batches").select("id,case_id,keyword,choices").eq("user_id", userId).eq("consumed", false).order("created_at", { ascending: false }).limit(1).maybeSingle(),
    ]);
    if ([member, account, cases, receipts, rumors, posts, checks, reasonings, events, pendingBatch].some((r) => r.error)) throw new Error("Không đọc được sổ Mật Vọng.");
    // Metadata for purchased clues only. Unpurchased clue contents never leave the server.
    let owned: { id: number; erased: boolean; erasable: boolean; reduce_max: number; reduced: number; capacity: number }[] = [];
    if (receipts.data?.length) {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const result = await supabaseAdmin.from("mv_clues").select("id,erased,erasable,reduce_max,reduced,capacity").in("id", receipts.data.map((r) => r.clue_id));
      if (result.error) throw new Error("Không đọc được manh mối.");
      owned = result.data ?? [];
    }
    let batch: { id: string; caseId: number; keyword: string; boxes: { id: number; title: string; tier: number }[] } | null = null;
    if (pendingBatch.data && member.data?.mainline) {
      const { caseClues } = await import("./mat-vong.server");
      const source = await caseClues(pendingBatch.data.case_id);
      batch = { id: pendingBatch.data.id, caseId: pendingBatch.data.case_id, keyword: pendingBatch.data.keyword, boxes: pendingBatch.data.choices.flatMap((id) => {
        const clue = source.find((c) => c.id === id);
        return clue ? [{ id, title: clue.title, tier: clue.rank }] : [];
      }) };
    }
    const since = mvWeekStart(new Date()).toISOString();
    return {
      mainline: member.data?.mainline ?? false, audience: member.data?.audience ?? "public", clan: member.data?.clan ?? false,
      tokens: account.data?.tokens ?? 0, cases: cases.data ?? [],
      receipts: (receipts.data ?? []).map((r) => ({ ...r, meta: owned.find((c) => c.id === r.clue_id) })),
      rumors: rumors.data ?? [], posts: posts.data ?? [], checks: checks.data ?? [], reasonings: reasonings.data ?? [], events: events.data ?? [], batch,
      rumorsThisWeek: (rumors.data ?? []).filter((r) => r.created_at >= since).length,
      checksThisWeek: (checks.data ?? []).filter((r) => r.created_at >= since).length,
      reasonsThisWeek: (reasonings.data ?? []).filter((r) => r.created_at >= since).length,
    };
  });

export const drawMvBoxes = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ caseId, keyword: z.string().trim().min(1).max(100) }).parse(d))
  .handler(async ({ context, data }) => {
    const { data: member } = await context.supabase.from("mv_members").select("mainline").eq("user_id", context.userId).maybeSingle();
    if (!member?.mainline) return { ok: false as const, error: "MAINLINE" };
    const { caseClues } = await import("./mat-vong.server");
    const source = await caseClues(data.caseId);
    const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").toLowerCase().trim();
    const keyword = [...new Set(source.map((c) => c.keyword))].find((k) => normalize(k) === normalize(data.keyword));
    if (!keyword) return { ok: false as const, error: "NOT_ENOUGH_BOXES" };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const result = await supabaseAdmin.rpc("mv_action", { _user: context.userId, _action: "batch", _data: { caseId: data.caseId, keyword } });
    if (result.error) return { ok: false as const, error: mvErrorCode(result.error.message) };
    const parsed = z.object({ batchId: z.string(), choices: z.array(z.number()) }).parse(result.data);
    return { ok: true as const, batch: { id: parsed.batchId, caseId: data.caseId, keyword, boxes: parsed.choices.flatMap((id) => {
      const clue = source.find((c) => c.id === id);
      return clue ? [{ id, title: clue.title, tier: clue.rank }] : [];
    }) } };
  });

export const applyMvAction = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => actionInput.parse(d))
  .handler(async ({ context, data }) => {
    let payload: Json = data;
    if (data.action === "buy") {
      const { caseClues } = await import("./mat-vong.server");
      const source = await caseClues(Math.floor((data.clueId - 1) / 24) + 1);
      const clue = source.find((c) => c.id === data.clueId);
      if (!clue) return { ok: false as const, error: "INVALID" };
      payload = { ...data, title: clue.title, body: clue.body };
    }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const result = await supabaseAdmin.rpc("mv_action", { _user: context.userId, _action: data.action, _data: payload });
    return result.error ? { ok: false as const, error: mvErrorCode(result.error.message) } : { ok: true as const };
  });

export const getMvAdmin = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ q: z.string().trim().max(100).default("") }).parse(d))
  .handler(async ({ context, data }) => {
    const { data: role } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (role !== true) throw new Error("Forbidden");
    const db = context.supabase;
    let query = db.from("profiles").select("id,email,character_name").order("created_at", { ascending: false }).limit(100);
    if (data.q) query = query.ilike("email", `%${data.q.replace(/[%_]/g, "")}%`);
    const profiles = await query;
    const playerIds = (profiles.data ?? []).map((p) => p.id);
    const [members, accounts, cases, rumors, reasons] = await Promise.all([
      db.from("mv_members").select("user_id,mainline,audience,clan").in("user_id", playerIds),
      db.from("mv_accounts").select("user_id,tokens").in("user_id", playerIds),
      db.from("mv_cases").select("id,name,start_date,enabled").order("id"),
      db.from("mv_rumors").select("id,user_id,content,scope,context,created_at").eq("status", "pending").order("created_at").limit(50),
      db.from("mv_reasonings").select("id,user_id,case_id,content,links,created_at").eq("status", "pending").order("created_at").limit(50),
    ]);
    if ([profiles,members,accounts,cases,rumors,reasons].some((r) => r.error)) throw new Error("Không đọc được sổ QTV.");
    return { players: (profiles.data ?? []).map((p) => ({ ...p, member: members.data?.find((m) => m.user_id === p.id), tokens: accounts.data?.find((a) => a.user_id === p.id)?.tokens ?? 0 })), cases: cases.data ?? [], rumors: rumors.data ?? [], reasons: reasons.data ?? [] };
  });

export const getMvAdminClues = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ caseId }).parse(d))
  .handler(async ({ context, data }) => {
    const { data: role } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (role !== true) throw new Error("Forbidden");
    const { caseClues } = await import("./mat-vong.server");
    const source = await caseClues(data.caseId);
    const rows = await context.supabase.from("mv_clues").select("id,enabled,erased,reduced").eq("case_id", data.caseId).order("id");
    if (rows.error) throw new Error("Không đọc được kho manh mối.");
    return source.map((s) => ({ ...s, state: rows.data?.find((r) => r.id === s.id) }));
  });

export const applyMvAdmin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => adminInput.parse(d))
  .handler(async ({ context, data }) => {
    const { data: role } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (role !== true) return { ok: false as const, error: "FORBIDDEN" };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const result = await supabaseAdmin.rpc("mv_action", { _user: context.userId, _action: data.action, _data: data });
    if (result.error) console.error("Mật Vọng admin action failed:", result.error.message);
    return result.error ? { ok: false as const, error: mvErrorCode(result.error.message) } : { ok: true as const };
  });