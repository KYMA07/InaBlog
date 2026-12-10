import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
export function UserCardSkeleton() {
  return (
    <Card className="w-100 h-20 max-w-lg">
      <div className="flex items-center gap-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-37.5" />
          <Skeleton className="h-4 w-27.5" />
        </div>
      </div>
    </Card>
  );
}
