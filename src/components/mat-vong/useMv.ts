import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useAuth } from "@/hooks/use-auth";
import { applyMvAction, applyMvAdmin, getMvState, type MvActionInput, type MvAdminInput } from "@/lib/mat-vong.functions";
import { mvError } from "@/lib/mat-vong";

export function useMv() {
  const { ready, user } = useAuth();
  const fetch = useServerFn(getMvState);
  const query = useQuery({ queryKey: ["mat-vong", "state", user?.id ?? ""], queryFn: () => fetch(), enabled: ready && Boolean(user), retry: false });
  return { ready, user, state: user ? query.data : undefined, loading: Boolean(user) && query.isPending, error: query.error, refresh: query.refetch };
}
export function useMvWrite() {
  const call = useServerFn(applyMvAction);
  const client = useQueryClient();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const mutation = useMutation({
    mutationFn: (input: MvActionInput) => { setError(""); setMessage(""); return call({ data: input }); },
    onSuccess: async (result) => {
      if (!result.ok) { setError(mvError(result.error)); return; }
      setMessage("Đã ghi vào sổ Mật Vọng.");
      await Promise.all([client.invalidateQueries({ queryKey: ["mat-vong"] }), client.invalidateQueries({ queryKey: ["temple"] })]);
    },
    onError: () => setError(mvError("UNKNOWN")),
  });
  return { ...mutation, message, error };
}
export function useMvAdminWrite() {
  const call = useServerFn(applyMvAdmin);
  const client = useQueryClient();
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const mutation = useMutation({
    mutationFn: (input: MvAdminInput) => { setError(""); setMessage(""); return call({ data: input }); },
    onSuccess: async (result) => {
      if (!result.ok) { setError(mvError(result.error)); return; }
      setMessage("Đã ghi sổ QTV.");
      await Promise.all([client.invalidateQueries({ queryKey: ["mat-vong"] }), client.invalidateQueries({ queryKey: ["temple"] })]);
    },
    onError: () => setError(mvError("UNKNOWN")),
  });
  return { ...mutation, error, message };
}