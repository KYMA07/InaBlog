import {
  BarChart3,
  ClipboardList,
  HelpCircle,
  LayoutDashboard,
  Settings,
} from "lucide-react";
import { cn } from "cn";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { PostsScreen } from "@/features/posts/components/posts/posts-screen";
import { PostList } from "@/features/posts/components/posts-list";
import { UserScreen } from "@/features/people/components/user-screen";
type NavItem = {
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  href: string;
  isActive?: boolean;
};

type NavGroup = {
  title: string;
  items: NavItem[];
};

type SidebarData = {
  logo: {
    src: string;
    alt: string;
    title: string;
    description: string;
  };
  navGroups: NavGroup[];
  footerGroup: NavGroup;
};

const sidebarData: SidebarData = {
  logo: {
    src: "https://imgs.search.brave.com/ExHnGmLHZmrlo4KHnq1M6v0idvqMEWNciqkhBKENoXw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTgv/MTI0LzYwMy9zbWFs/bC9hLXN0eWxpemVk/LWJsYWNrLWFuZC13/aGl0ZS1jYXQtbG9n/by1jdXJsZWQtaW50/by1hLWNpcmN1bGFy/LXNoYXBlLXdpdGgt/YS1zbWlsaW5nLWZh/Y2UtYW5kLXNtb290/aC1jbGVhbi1saW5l/cy1hZ2FpbnN0LWEt/d2hpdGUtYmFja2Ry/b3AtZnJlZS12ZWN0/b3IuanBn",
    alt: "logo",
    title: "KittyBlog.nyan",
    description: "Blog App",
  },
  navGroups: [
    {
      title: "Overview",
      items: [
        {
          label: "Blog1",
          icon: LayoutDashboard,
          href: "#",
          isActive: true,
        },
        { label: "Cats", icon: ClipboardList, href: "#" },
        { label: "Food", icon: BarChart3, href: "#" },
      ],
    },
  ],
  footerGroup: {
    title: "Support",
    items: [
      { label: "Help Center", icon: HelpCircle, href: "#" },
      { label: "Settings", icon: Settings, href: "#" },
    ],
  },
};

const SidebarLogo = ({ logo }: { logo: SidebarData["logo"] }) => {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton size="lg">
          <div className="flex aspect-square size-8 items-center justify-center rounded-sm bg-primary">
            <img
              src={logo.src}
              alt={logo.alt}
              className="size-6 text-primary-foreground invert dark:invert-0"
            />
          </div>
          <div className="flex flex-col gap-0.5 leading-none">
            <span className="font-medium">{logo.title}</span>
            <span className="text-xs text-muted-foreground">
              {logo.description}
            </span>
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
};

const AppSidebar = ({ ...props }: React.ComponentProps<typeof Sidebar>) => {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarLogo logo={sidebarData.logo} />
      </SidebarHeader>
      <SidebarContent>
        {sidebarData.navGroups.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton asChild isActive={item.isActive}>
                      <a href={item.href}>{item.label}</a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <SidebarGroup>
          <SidebarGroupLabel>{sidebarData.footerGroup.title}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {sidebarData.footerGroup.items.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton asChild>
                    <a href={item.href}>{item.label}</a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
};

interface Sidebar1Props {
  className?: string;
}

const Sidebar1 = ({ className }: Sidebar1Props) => {
  return (
    <SidebarProvider className={cn(className)}>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-white">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />
          <div className="container">
            <nav className="hidden items-center justify-between lg:flex">
              <div className="flex items-center gap-6">
                <a
                  href={"https://www.shadcnblocks.com"}
                  className="flex items-center gap-2"
                >
                  <img
                    src={
                      "https://imgs.search.brave.com/ExHnGmLHZmrlo4KHnq1M6v0idvqMEWNciqkhBKENoXw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTgv/MTI0LzYwMy9zbWFs/bC9hLXN0eWxpemVk/LWJsYWNrLWFuZC13/aGl0ZS1jYXQtbG9n/by1jdXJsZWQtaW50/by1hLWNpcmN1bGFy/LXNoYXBlLXdpdGgt/YS1zbWlsaW5nLWZh/Y2UtYW5kLXNtb290/aC1jbGVhbi1saW5l/cy1hZ2FpbnN0LWEt/d2hpdGUtYmFja2Ry/b3AtZnJlZS12ZWN0/b3IuanBn"
                    }
                    className="max-h-8 dark:invert"
                    alt={"logo"}
                  />
                  <span className="text-lg font-semibold tracking-tighter">
                    {"KittyBlog.nyan"}
                  </span>
                </a>
              </div>
            </nav>
          </div>
          {/* <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="#">Overview</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>Dashboard</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb> */}
        </header>
        <div className="flex flex-3 flex-row gap-4 p-4">
          <PostList />
          <PostsScreen />
          <UserScreen />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};

export { Sidebar1 };
