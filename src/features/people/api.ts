import { api, dummy } from "@/lib/axios";
import { Post, Name, ProfPic, UsersResponse } from "./schema";

import { queryKey } from "./constant";

export async function getPosts(): Promise<Post[]> {
  const { data } = await api.get<Post[]>(queryKey, { params: { _limit: 10 } });
  return data;
}

export async function getName(): Promise<UsersResponse> {
  const { data } = await dummy.get<UsersResponse>("/users", {
    params: { _limit: 30, select: "id,username,firstname,lastname" },
  });
  return data;
}

export async function getAvatar(): Promise<ProfPic[]> {
  const { data } = await api.get<ProfPic[]>("/photos", {
    params: { _limit: 30 },
  });
  return data;
}

export async function deleteUser(id: number): Promise<void> {
  await dummy.delete(`/users/${id}`);
}

export async function deleteAvatar(id: number): Promise<void> {
  await api.delete(`/users/${id}`);
}
