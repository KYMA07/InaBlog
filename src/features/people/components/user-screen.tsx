"use client";
import { UserList } from "./user-list";

export function UserScreen() {
  return (
    <div className="mx-auto space-y-2 p-4">
      <UserList />
      <UserList />
    </div>
  );
}
