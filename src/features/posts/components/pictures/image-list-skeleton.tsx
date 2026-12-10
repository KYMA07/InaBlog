import { ImageCardSkeleton } from "./image-card-skeleton";
export function ImageListSkeleton() {
  return (
    <div className="w-full max-w-xs space-y-4">
      <ImageCardSkeleton />
      <ImageCardSkeleton />
      <ImageCardSkeleton />
    </div>
  );
}
