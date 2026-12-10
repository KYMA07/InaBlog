import { UserCardSkeleton } from "./user-card-skeleton";
export function UserListSkeleton() {
  return (
    <div className="space-y-2">
      <UserCardSkeleton />
      <UserCardSkeleton />
      <UserCardSkeleton />
    </div>
  );
}
