import { useQuery } from "@tanstack/react-query";
import { getPosts } from "@/features/posts/api";
import { POSTS_QUERY_KEYS } from "@/features/posts/constant";

export function useFetchPosts() {
  return useQuery({
    queryKey: POSTS_QUERY_KEYS.all, // label
    queryFn: getPosts, // function to run
    staleTime: Infinity,
  });
}
