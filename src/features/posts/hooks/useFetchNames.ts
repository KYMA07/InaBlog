import { useQuery } from "@tanstack/react-query";
import { getName, getAvatar } from "@/features/posts/api";

export function useFetchNames() {
  return useQuery({
    queryKey: ["users"],
    queryFn: getName,
    staleTime: Infinity,
  });
}
