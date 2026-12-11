import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { basketTotals, pickWeighted, prizes, weekStart } from "./temple";
import { drawFortune, errorCode, fortuneByNo, randomUnit } from "./temple.server";

const admin = async () => (await import("@/integrations/supabase/client.server")).supabaseAdmin;

// Everything the signed-in player sees about their own ledger.
export const getTempleState = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const since = weekStart(new Date()).toISOString();
    const [account, profile, role, spins, offerings, drawn, grants] = await Promise.all([
      supabase.from("temple_accounts").select("spins,silver,gold,merit,unlocked").eq("user_id", userId).maybeSingle(),
      supabase.from("profiles").select("email,character_name").eq("id", userId).maybeSingle(),
      supabase.rpc("has_role", { _user_id: userId, _role: "admin" }),
      supabase.from("temple_spins").select("id,prize,detail,created_at").eq("user_id", userId).order("created_at", { ascending: false }).limit(12),
      supabase.from("temple_offerings").select("id,items,silver,merit,beneficiary,to_self,created_at").eq("user_id", userId).order("created_at", { ascending: false }).limit(12),
      supabase.from("temple_fortunes").select("id,fortune_no,aspect,created_at").eq("user_id", userId).order("created_at", { ascending: false }).limit(12),
      supabase.from("temple_grants").select("id,spins,silver,gold,merit,unlocked,note,created_at").eq("user_id", userId).order("created_at", { ascending: false }).limit(12),
    ]);
    const offeringRows = offerings.data ?? [];
    const fortuneRows = drawn.data ?? [];
    return {
      account: account.data ?? { spins: 0, silver: 0, gold: 0, merit: 0, unlocked: false },
      email: profile.data?.email ?? "",
      characterName: profile.data?.character_name ?? "",
      isAdmin: role.data === true,
      offeringsThisWeek: offeringRows.filter((row) => row.created_at >= since).length,
      fortunesThisWeek: fortuneRows.filter((row) => row.created_at >= since).length,
      spins: spins.data ?? [],
      offerings: offeringRows.map((row) => ({
        id: row.id,
        silver: row.silver,
        merit: row.merit,
        beneficiary: row.beneficiary,
        toSelf: row.to_self,
        createdAt: row.created_at,
        items: JSON.stringify(row.items),
      })),
      fortunes: fortuneRows.flatMap((row) => {
        const fortune = fortuneByNo(row.fortune_no);
        return fortune ? [{ id: row.id, aspect: row.aspect, createdAt: row.created_at, fortune }] : [];
      }),
      grants: grants.data ?? [],
    };
  });

export const saveCharacterName = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ name: z.string().trim().min(1).max(80) }).parse(d))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase.from("profiles").update({ character_name: data.name }).eq("id", context.userId);
    return { ok: !error };
  });

export const spinWheel = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const index = pickWeighted(prizes, randomUnit());
    const prize = prizes[index];
    if (!prize) return { ok: false as const, error: "UNKNOWN" };
    const { data, error } = await (await admin()).rpc("temple_apply_spin", {
      _user: context.userId,
      _prize: prize.label,
      _detail: prize.group,
      _silver: prize.silver,
      _gold: prize.gold,
    });
    if (error) return { ok: false as const, error: errorCode(error.message) };
    return { ok: true as const, index, remaining: data };
  });

export const makeOffering = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z
      .object({
        lines: z.array(z.object({ name: z.string().max(80), qty: z.number().int().min(1).max(100) })).min(1).max(40),
        toSelf: z.boolean(),
        beneficiary: z.string().trim().max(120),
      })
      .parse(d),
  )
  .handler(async ({ data, context }) => {
    const totals = basketTotals(data.lines);
    if (!totals.withinCap) return { ok: false as const, error: "MERIT_CAP" };
    const { error } = await (await admin()).rpc("temple_apply_offering", {
      _user: context.userId,
      _items: totals.items,
      _silver: totals.silver,
      _merit: totals.merit,
      _beneficiary: data.toSelf ? "Bản thân" : data.beneficiary,
      _to_self: data.toSelf,
    });
    if (error) return { ok: false as const, error: errorCode(error.message) };
    return { ok: true as const, silver: totals.silver, merit: totals.merit, items: totals.items };
  });

export const drawFortuneSlip = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { no, aspect } = drawFortune();
    const fortune = fortuneByNo(no);
    if (!fortune) return { ok: false as const, error: "UNKNOWN" };
    const { error } = await (await admin()).rpc("temple_apply_fortune", { _user: context.userId, _no: no, _aspect: aspect });
    if (error) return { ok: false as const, error: errorCode(error.message) };
    return { ok: true as const, fortune, aspect };
  });

// QTV only. The caller's role is checked with their own session before anything else.
async function assertAdmin(context: { supabase: { rpc: (fn: "has_role", args: { _user_id: string; _role: "admin" }) => PromiseLike<{ data: boolean | null }> }; userId: string }) {
  const { data } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
  if (data !== true) throw new Error("Forbidden");
}

export const getAdminOverview = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context);
    const { supabase } = context;
    const [profiles, accounts, roles, spins, offerings, drawn] = await Promise.all([
      supabase.from("profiles").select("id,email,character_name,created_at").order("created_at", { ascending: false }),
      supabase.from("temple_accounts").select("user_id,spins,silver,gold,merit,unlocked"),
      supabase.from("user_roles").select("user_id,role").eq("role", "admin"),
      supabase.from("temple_spins").select("id,user_id,prize,created_at").order("created_at", { ascending: false }).limit(40),
      supabase.from("temple_offerings").select("id,user_id,silver,merit,beneficiary,created_at").order("created_at", { ascending: false }).limit(40),
      supabase.from("temple_fortunes").select("id,user_id,fortune_no,aspect,created_at").order("created_at", { ascending: false }).limit(40),
    ]);
    const accountOf = new Map((accounts.data ?? []).map((a) => [a.user_id, a]));
    const admins = new Set((roles.data ?? []).map((r) => r.user_id));
    const players = (profiles.data ?? []).map((p) => {
      const a = accountOf.get(p.id);
      return {
        id: p.id,
        email: p.email ?? "",
        name: p.character_name,
        isAdmin: admins.has(p.id),
        spins: a?.spins ?? 0,
        silver: a?.silver ?? 0,
        gold: a?.gold ?? 0,
        merit: a?.merit ?? 0,
        unlocked: a?.unlocked ?? false,
      };
    });
    const nameOf = new Map(players.map((p) => [p.id, p.name || p.email]));
    const who = (id: string) => nameOf.get(id) ?? "—";
    return {
      players,
      activity: [
        ...(spins.data ?? []).map((r) => ({ id: r.id, at: r.created_at, who: who(r.user_id), what: `Vòng quay: ${r.prize}` })),
        ...(offerings.data ?? []).map((r) => ({ id: r.id, at: r.created_at, who: who(r.user_id), what: `Dâng hương: ${r.merit} công đức, ${r.silver} Hòa bạc — cầu phúc cho ${r.beneficiary}` })),
        ...(drawn.data ?? []).map((r) => {
          const f = fortuneByNo(r.fortune_no);
          return { id: r.id, at: r.created_at, who: who(r.user_id), what: `Xin xăm: Quẻ ${r.fortune_no} ${f?.name ?? ""} (${f?.level ?? ""}) — ${r.aspect}` };
        }),
      ].sort((a, b) => (a.at < b.at ? 1 : -1)).slice(0, 60),
    };
  });

const delta = z.number().int().min(-1_000_000).max(1_000_000);
export const adminGrant = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z
      .object({ userId: z.uuid(), spins: delta, silver: delta, gold: delta, merit: delta, unlocked: z.boolean().nullable(), note: z.string().trim().max(200) })
      .parse(d),
  )
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { error } = await (await admin()).rpc("temple_admin_grant", {
      _admin: context.userId,
      _user: data.userId,
      _spins: data.spins,
      _silver: data.silver,
      _gold: data.gold,
      _merit: data.merit,
      // The database treats null as "leave the lock as it is".
      _unlocked: data.unlocked as boolean,
      _note: data.note,
    });
    return error ? { ok: false as const, error: errorCode(error.message) } : { ok: true as const };
  });

export const adminSetQtv = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ userId: z.uuid(), on: z.boolean() }).parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    if (!data.on && data.userId === context.userId) return { ok: false as const, error: "FORBIDDEN" };
    const db = await admin();
    const { error } = data.on
      ? await db.from("user_roles").upsert({ user_id: data.userId, role: "admin" }, { onConflict: "user_id,role" })
      : await db.from("user_roles").delete().eq("user_id", data.userId).eq("role", "admin");
    return error ? { ok: false as const, error: "UNKNOWN" } : { ok: true as const };
  });
