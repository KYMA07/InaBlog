"use client";

import { Card, CardFooter, CardTitle, CardContent } from "@/components/ui/card";
import { Comment } from "../../schema";
import { ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function CommentCard(comment: Comment) {
  const [likes, setLikes] = useState(() => Math.floor(Math.random() * 20) + 1);

  return (
    <div className="w-max">
      <Card className="max-w-xl">
        <CardTitle className="pl-4"> {comment.email}</CardTitle>
        <CardContent className="flex">{comment.body}</CardContent>
        <CardFooter className="justify-end">
          <Button
            variant="outline"
            size="sm"
            className="justify-end align-bottom"
            onClick={() => setLikes((currentLikes) => currentLikes + 1)}
          >
            <ThumbsUp /> like {likes}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
