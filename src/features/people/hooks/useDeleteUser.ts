import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Name } from "@/features/posts/schema";
import { deleteUser } from "@/features/people/api";
import { NAME_QUERY_KEYS } from "@/features/posts/constant";

export function useDeleteUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteUser,
    onSuccess: (_data, id) => {
      queryClient.setQueryData<Name[]>(NAME_QUERY_KEYS.all, (old = []) =>
        old.filter((user) => user.id !== id),
      );
    },
  });
}
