import { PostsScreen } from "@/features/posts/components/posts/posts-screen";
import { Navbar1 } from "@/components/navbar1";
import { UserScreen } from "@/features/people/components/user-screen";
import { ImageList } from "@/features/posts/components/pictures/image-list";
import { ScrollArea } from "@/components/ui/scroll-area";
export const metadata = {
  title: "post page",
  description: "basic crud web app",
};

export default function PostsPage() {
  return (
    <div>
      <Navbar1 />
      <div className="md:flex sm:max-md-w-[400px] p-4 justify-between">
        <ScrollArea className="h-212.5">
          <ImageList />
        </ScrollArea>
        <ScrollArea className="h-212.5">
          <PostsScreen />
        </ScrollArea>
        <ScrollArea className="h-212.5">
          <UserScreen />
        </ScrollArea>
      </div>
    </div>
  );
}
