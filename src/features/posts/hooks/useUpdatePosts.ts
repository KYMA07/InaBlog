import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Post, PostInput } from "@/features/posts/schema";
import { updatePost } from "@/features/posts/api";
import { POSTS_QUERY_KEYS } from "@/features/posts/constant";

export function useUpdatePosts() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: number; input: Partial<PostInput> }) =>
      updatePost(id, input),
    onSuccess: (updated, { id }) => {
      queryClient.setQueryData<Post[]>(POSTS_QUERY_KEYS.all, (old = []) =>
        old.map((post) =>
          post.id === id ? { ...post, ...updated, id } : post,
        ),
      );
    },
  });
}
