import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Post } from "@/features/posts/schema";
import { createPosts } from "@/features/posts/api";
import { POSTS_QUERY_KEYS } from "@/features/posts/constant";

export function useCreatePosts() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createPosts,
    onSuccess: (created) => {
      queryClient.setQueryData<Post[]>(POSTS_QUERY_KEYS.all, (old = []) => [
        { ...created, id: Date.now() },
        ...old,
      ]);
    },
  });
}
