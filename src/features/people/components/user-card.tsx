"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Name, ProfPic } from "@/features/people/schema";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { UserRoundPlus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDeleteUser } from "@/features/people/hooks/useDeleteUser";

interface userCardProps {
  // post:Post
  name?: Name;
  avatar: ProfPic;
}
export function UserCard({ name, avatar }: userCardProps) {
  const deleteUser = useDeleteUser();
  return (
    <div className="mx-auto min-w-full  ">
      <div>
        <Card className="mx-auto  min-w-full p-2 pt-6 h-20">
          <CardContent className="gap-2 ">
            <div className=" justify-between">
              <div className="flex items-center space-x-4 justify-between">
                <div className="flex items-center gap-4">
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
                <div className="flex justify-end">
                  <Button variant="ghost" size="lg">
                    <UserRoundPlus />
                  </Button>
                  <Button
                    variant="ghost"
                    size="lg"
                    onClick={() => deleteUser.mutate(name?.id ?? 1)}
                  >
                    {" "}
                    {/* // not working */}
                    <X />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

//<3 uhbubhuhb
