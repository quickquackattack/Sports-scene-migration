import { useQuery } from "@tanstack/react-query";
import { liveStreamsQuery } from "@/lib/queryOptions";

export function useLiveStatus() {
  const { data } = useQuery({
    ...liveStreamsQuery(1),
    refetchInterval: 60_000, // poll every 60s — replaces manual setInterval
  });

  return {
    isLive: (data?.length ?? 0) > 0,
    count: data?.length ?? 0,
  };
}
