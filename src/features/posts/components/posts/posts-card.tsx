"use client";

import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ThumbsUp,
  MessageCircle,
  SquareArrowUpRightExit,
  Trash2,
  PenLine,
} from "lucide-react";
import { Label } from "@/components/ui/label";
import type { Post, Name, ProfPic } from "../../schema";
import { AvatarAnimated } from "@/components/avatar-stack-animate-1";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { useDeletePosts } from "../../hooks/useDeletePosts";
import { useUpdatePosts } from "../../hooks/useUpdatePosts";
import { useState } from "react";
import { PostForm } from "./post-form";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { CommentList } from "./comment-card-list";

interface postCardProps {
  post: Post;
  name?: Name;
  avatar: ProfPic;
}
export function PostsCard({ post, name, avatar }: postCardProps) {
  const [likes, setLikes] = useState(() => Math.floor(Math.random() * 20) + 1);
  const deletePost = useDeletePosts();
  const updatePost = useUpdatePosts();
  const [isEditing, setIsEditing] = useState(false);
  if (isEditing) {
    return (
      <PostForm
        defaultValues={{ title: post.title, body: post.body }}
        submitLabel="Save"
        isPending={updatePost.isPending}
        onCancel={() => setIsEditing(false)}
        onSubmit={(input) =>
          updatePost.mutate(
            { id: post.id, input },
            { onSuccess: () => setIsEditing(false) },
          )
        }
      />
    );
  }
  return (
    <Collapsible>
      <div className="mx-auto max-w-2xl pt-2">
        <div>
          <Card className="grid grid-rows-[auto_auto_1fr_auto] h-fit p-2 pt-6">
            <CardHeader className="gap-2 ">
              <div className="flex items-center space-x-4 justify-between">
                <div className="flex items-center space-x-4 gap-">
                  <Avatar>
                    <AvatarImage
                      src={avatar.url}
                      alt={name?.username ?? "User"}
                    />
                  </Avatar>
                  <Label
                    className="text-lg leading-snug font-semibold text-balance"
                    htmlFor="title"
                  >
                    {name?.username}
                  </Label>
                </div>
                <div className="flex gap-2 justify-end w-75%">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => deletePost.mutate(post.id)}
                  >
                    <Trash2 /> Delete
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditing(true)}
                  >
                    <PenLine /> edit
                  </Button>
                </div>
              </div>
              <CardTitle className="text-lg leading-snug font-semibold text-balance">
                {" "}
                {post.title}{" "}
              </CardTitle>
            </CardHeader>
            <CardContent className="line-clamp-2 text-sm leading-relaxed text-pretty text-muted-foreground">
              {post.body}
            </CardContent>
            <CardFooter className="gap-2 justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLikes((currentLikes) => currentLikes + 1)}
              >
                <ThumbsUp /> like {likes}
              </Button>
              <AvatarAnimated />
              <CollapsibleTrigger>
                <Button variant="outline" size="sm">
                  <MessageCircle />
                </Button>
              </CollapsibleTrigger>
              <Button variant="outline" size="sm">
                <SquareArrowUpRightExit />
              </Button>
            </CardFooter>
          </Card>

          <CollapsibleContent className="">
            <CommentList />
          </CollapsibleContent>
        </div>
      </div>
    </Collapsible>
  );
}
