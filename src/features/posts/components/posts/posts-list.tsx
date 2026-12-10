"use client";

import { useFetchPosts } from "../../hooks/useFetchPosts";
import { useFetchNames } from "../../hooks/useFetchNames";
import { useFetchAvatar } from "../../hooks/useFetchAvatar";
import { PostListSkeleton } from "./posts-list-skeleton";
import { PostsCard } from "./posts-card";

export function PostList() {
  const {
    data: postData,
    isLoading: postLoading,
    isError: postError,
  } = useFetchPosts();

  const {
    data: userData,
    isLoading: userLoading,
    isError: userError,
  } = useFetchNames();

  const {
    data: picData,
    isLoading: picLoading,
    isError: picError,
  } = useFetchAvatar();

  if (postLoading || userLoading || picLoading) return <PostListSkeleton />;

  if (postError || userError || picError) return <p>Error loading posts.</p>;

  if (!userData || !postData || !picData) return null;

  const usersMap = new Map(userData.users.map((user) => [user.id, user]));
  const picMap = new Map(
    picData.slice(0, 10).map((avatar, i) => [i + 1, avatar]),
  );

  return (
    <div className="space-y-4 pt-4">
      {postData.map((post) => (
        <PostsCard
          key={post.id}
          post={post}
          name={
            usersMap.get(post.id) ?? {
              id: 0,
              firstName: "Karina",
              lastName: "Ayacocho",
              email: "",
              phone: "",
              username: "Karina",
              image: "",
            }
          }
          avatar={
            picMap.get(post.id) ?? {
              albumId: 0,
              id: 0,
              title: "Default avatar",
              url: "https://imgs.search.brave.com/4lZ7Gt3q5bs_DrxYuiyR4M14f1oT43bD-R-WMiWRgOk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2E1L2Nm/L2Q3L2E1Y2ZkN2Rl/ZDAwNmYwOGNlMzFk/Y2FkZWFjOGQ4Yjgx/LmpwZw",
              thumbnailUrl:
                "https://imgs.search.brave.com/4lZ7Gt3q5bs_DrxYuiyR4M14f1oT43bD-R-WMiWRgOk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2E1L2Nm/L2Q3L2E1Y2ZkN2Rl/ZDAwNmYwOGNlMzFk/Y2FkZWFjOGQ4Yjgx/LmpwZw",
            }
          }
        />
      ))}
    </div>
  );
}
