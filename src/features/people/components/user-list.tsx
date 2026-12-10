"use client";

import {
  useFetchNames,
  useFetchAvatar,
} from "@/features/people/hooks/useFetchUser";
import { UserCard } from "./user-card";
import { UserListSkeleton } from "./user-list-skeleton";

export function UserList() {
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

  if (userLoading || picLoading) return <UserListSkeleton />;

  if (userError || picError)
    return <p className="text-red-600">Error loading posts.</p>;

  if (!userData || !picData) return null;

  const usersMap = new Map(userData.users.map((user) => [user.id, user]));
  const picMap = new Map(picData.map((avatar, i) => [i + 1, avatar]));

  return (
    <div className="space-y-4 mx-auto">
      {userData.users.slice(20, 30).map((user, i) => (
        <UserCard
          key={user.id}
          name={usersMap.get(user.id)}
          avatar={picData.slice(20, 30)[i]}
        />
      ))}
    </div>
  );
}
