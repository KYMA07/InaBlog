import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Post } from "@/features/posts/schema";
import { deletePosts } from "@/features/posts/api";
import { POSTS_QUERY_KEYS } from "@/features/posts/constant";

export function useDeletePosts() {
  const queryClient = useQueryClient(); // gives the cache
  return useMutation({
    mutationFn: deletePosts,
    onSuccess: (_data, id) => {
      // setquerydata rewrites whats stired in the key
      queryClient.setQueryData<Post[]>(POSTS_QUERY_KEYS.all, (old = []) =>
        old.filter((p) => p.id !== id),
      );
    },
  });
}
