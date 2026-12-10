import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Comment } from "@/features/posts/schema";
import { createComment } from "@/features/posts/api";
import { COMMENT_QUERY_KEYS } from "@/features/posts/constant";

export function useCreateComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createComment,
    onSuccess: (created) => {
      queryClient.setQueryData<Comment[]>(
        COMMENT_QUERY_KEYS.all,
        (old = []) => [{ ...created, id: Date.now() }, ...old],
      );
    },
  });
}
