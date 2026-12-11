import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useAuth } from "@/hooks/use-auth";
import { getTempleState } from "@/lib/temple.functions";

// The signed-in player's ledger; signed-out visitors get no data and no request.
export function useTempleState() {
  const { user, ready } = useAuth();
  const fetchState = useServerFn(getTempleState);
  const query = useQuery({
    queryKey: ["temple", "state", user?.id ?? ""],
    queryFn: () => fetchState(),
    enabled: Boolean(user),
  });
  return {
    ready,
    user,
    state: user ? query.data : undefined,
    loading: Boolean(user) && query.isPending,
    refresh: () => query.refetch(),
  };
}

export const when = (iso: string) =>
  new Date(iso).toLocaleString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
