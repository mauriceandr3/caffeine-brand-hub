import { useQuery } from "@tanstack/react-query";
import type { Asset } from "../backend";
import { useActor } from "./useActor";

export function useGetAllAssets() {
  const { actor, isFetching } = useActor();
  return useQuery<Asset[]>({
    queryKey: ["assets"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllAssets();
    },
    enabled: !!actor && !isFetching,
  });
}
