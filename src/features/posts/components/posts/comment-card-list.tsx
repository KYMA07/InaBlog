"use client";

import { useFetchComment } from "../../hooks/useFetchComments";
import { CommentCard } from "./comment-card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardTitle } from "@/components/ui/card";
export function CommentList() {
  const { data, isLoading, isError } = useFetchComment();

  if (isLoading) return <p>loading comments.</p>;

  if (isError) return <p>Error loading comments.</p>;

  if (!data) return null;

  // const comMap = new Map(data.map((comment) => [comment.id, comment]));

  return (
    <div>
      <Card className="p-2">
        <CardTitle> Comments</CardTitle>
        <ScrollArea className="h-50 w-200 border space-y-2 pl-2">
          <div className="space-y-2 ">
            {data.map((comment) => (
              <CommentCard
                key={comment.id}
                postid={comment.postid}
                id={comment.id}
                name={comment.name}
                email={comment.email}
                body={comment.body}
              />
            ))}
          </div>
        </ScrollArea>
      </Card>
    </div>
  );
}
