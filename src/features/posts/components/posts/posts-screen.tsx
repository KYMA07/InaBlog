"use client";

import { PostList } from "./posts-list";
import { useCreatePosts } from "../../hooks/useCreatePosts";
import { PostForm } from "./post-form";

export function PostsScreen() {
  const createPost = useCreatePosts();
  return (
    <div className="mx-auto max-w-2xl space-y-2 p-4">
      <PostForm onSubmit={createPost.mutate} isPending={createPost.isPending} />
      <PostList />
    </div>
  );
}
