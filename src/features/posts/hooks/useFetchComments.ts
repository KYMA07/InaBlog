import { useQuery } from "@tanstack/react-query";
import { getComment } from "@/features/posts/api";
import { COMMENT_QUERY_KEYS } from "@/features/posts/constant";

export function useFetchComment() {
  return useQuery({
    queryKey: COMMENT_QUERY_KEYS.all,
    queryFn: getComment,
    staleTime: Infinity,
  });
}
