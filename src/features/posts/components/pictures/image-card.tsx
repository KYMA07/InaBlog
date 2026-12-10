"use client";

import {
  Card,
  CardHeader,
  CardFooter,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ThumbsUp, MessageCircle, SquareArrowUpRightExit } from "lucide-react";
import { Label } from "@/components/ui/label";
import type { Name, ProfPic } from "@/features/posts/schema";
import { AvatarAnimated } from "@/components/avatar-stack-animate-1";

type ImageCardProps = {
  name?: Name;
  image: ProfPic;
};

export function ImageCard({ name, image }: ImageCardProps) {
  const like = Math.floor(Math.random() * 100) + 1;

  return (
    <div className="mx-auto max-w-2xl space-y-4 p-4">
      <div>
        <Card className="grid grid-rows-[auto_auto_1fr_auto] overflow-hidden p-2 pt-6">
          {/* key={post.id}  */}
          <CardHeader className="gap-2 ">
            <div className="flex items-center space-x-4 justify-between">
              <div className="flex items-center space-x-4 gap-">
                {/* <Avatar>
                            <AvatarImage src={image.url} alt={name?.username ?? "User"} />
                            </Avatar> */}
                <Label
                  className="text-lg leading-snug font-semibold text-balance"
                  htmlFor="title"
                >
                  {name?.username}
                </Label>
              </div>
            </div>
            {/* <CardTitle className="text-lg leading-snug font-semibold text-balance"> {post.title} </CardTitle> */}
          </CardHeader>
          <CardContent className="line-clamp-2 text-sm leading-relaxed text-pretty text-muted-foreground">
            <img alt="" src={image.url} />
          </CardContent>
          <CardFooter className="gap-2 justify-end">
            <Button variant="outline" size="lg">
              <ThumbsUp /> like {like}
            </Button>
            <AvatarAnimated />
            <Button variant="outline" size="lg">
              <MessageCircle />
            </Button>
            <Button variant="outline" size="lg">
              <SquareArrowUpRightExit />
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
