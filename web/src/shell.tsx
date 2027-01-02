import { forwardRef, useEffect, useRef, useState, type AnchorHTMLAttributes } from "react";
import {
  Button,
  LinkProvider,
  ThemeProvider,
  ThemeToggle,
  Toaster,
  TooltipProvider,
} from "@nocoo/basalt";
import { AppHeader, AppHeaderMenuButton, ProjectLinks } from "@nocoo/basalt/components/app-header";
import { AvatarInitials } from "@nocoo/basalt/components/avatar";
import { AppMain, AppSkipLink, AppShell } from "@nocoo/basalt/components/app-shell";
import { AccentProvider } from "@nocoo/basalt/providers/accent";
import {
  ContentIsland,
  Sidebar,
  SidebarBrand,
  SidebarDrawer,
  SidebarFooter,
  SidebarHeader,
  SidebarItem,
  SidebarNav,
  SidebarPartition,
  SidebarProvider,
  SidebarSearch,
  SidebarToggle,
  SidebarUser,
} from "@nocoo/basalt/components/sidebar";
import {
  Bot,
  LayoutDashboard,
  ListTodo,
  MessagesSquare,
  GitBranch,
  Inbox,
  MessageSquare,
  Network,
  Settings,
  FileText,
} from "@nocoo/basalt/icons";
import pkg from "../../package.json";
import { RouteView } from "./App";
import { useHashRoute } from "./models";
import { activeRoute, appHref, navigation, navigationGroups, routeInfo } from "./navigation";
import { focusSearchInputWhenReady } from "./search-focus";

const icons = {
  dashboard: LayoutDashboard,
  tasks: ListTodo,
  threads: MessagesSquare,
  decisions: GitBranch,
  sources: Inbox,
  chat: MessageSquare,
  coordinator: Network,
  settings: Settings,
  prompts: FileText,
};

const AppLink = forwardRef<
  HTMLAnchorElement,
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }
>(function AppLink({ href, ...props }, ref) {
  return <a ref={ref} {...props} href={appHref(href)} />;
});

function AppSidebar({
  route,
  navigate,
  drawer = false,
  onDismissDrawer,
}: {
  route: string;
  navigate: (path: string) => void;
  drawer?: boolean;
  onDismissDrawer?: () => void;
}) {
  const search = () => {
    navigate("/search");
    focusSearchInputWhenReady(
      { querySelector: (selector) => document.querySelector<HTMLInputElement>(selector) },
      (callback) => requestAnimationFrame(callback),
    );
  };
  return (
    <Sidebar
      resizable={!drawer}
      aria-label="工作区侧栏"
      data-testid={drawer ? "mobile-sidebar" : "desktop-sidebar"}
    >
      <SidebarHeader>
        <SidebarBrand
          logo={<Bot data-testid="brand-mark" aria-label="Superagent" />}
          name="Superagent"
          version={`v${pkg.version}`}
          action={
            drawer ? (
              <SidebarToggle mode="dismiss" dismissLabel="关闭导航" onDismiss={onDismissDrawer} />
            ) : (
              <SidebarToggle collapseLabel="收起导航" expandLabel="展开导航" />
            )
          }
        />
      </SidebarHeader>
      <SidebarNav aria-label="Superagent 管理导航">
        <SidebarSearch onClick={search} aria-label="搜索记录" shortcut="⌘K" registerShortcut>
          搜索记录
        </SidebarSearch>
        {navigationGroups.map((group) => (
          <div key={group}>
            <SidebarPartition>{group}</SidebarPartition>
            <div className="flex flex-col gap-basalt-nav-gap">
              {navigation
                .filter((item) => item.group === group)
                .map((item) => {
                  const Icon = icons[item.icon];
                  const active = activeRoute(route, item.path);
                  return (
                    <SidebarItem
                      key={item.path}
                      active={active}
                      icon={<Icon aria-hidden="true" />}
                      label={item.label}
                      onClick={() => navigate(item.path)}
                    />
                  );
                })}
            </div>
          </div>
        ))}
      </SidebarNav>
      <SidebarFooter>
        <SidebarUser
          name="本地工作区"
          email="CLI 驱动 · 仅限本机"
          avatar={<AvatarInitials name="本地工作区" initials="L" size="sm" />}
          action={
            <Button
              size="icon-sm"
              variant="ghost"
              aria-label="实例配置"
              onClick={() => navigate("/config")}
            >
              <Settings aria-hidden="true" />
            </Button>
          }
        />
      </SidebarFooter>
    </Sidebar>
  );
}

function Workspace() {
  const { route, navigate } = useHashRoute();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const info = routeInfo(route);
  const go = (path: string) => {
    navigate(path);
    setMobileOpen(false);
  };
  // biome-ignore lint/correctness/useExhaustiveDependencies: Reset scroll and mobile menu on route change.
  useEffect(() => {
    setMobileOpen(false);
    document.title = `${info.title} · Superagent`;
    document.getElementById("workspace-content")?.scrollTo({ top: 0 });
    window.scrollTo({ top: 0 });
  }, [route, info.title]);
  return (
    <AppShell className="relative" data-dashboard-shell>
      <AppSkipLink
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main-content")?.focus();
        }}
      >
        跳到内容
      </AppSkipLink>
      <div className="hidden shrink-0 md:flex">
        <SidebarProvider>
          <AppSidebar route={route} navigate={go} />
        </SidebarProvider>
      </div>
      <SidebarDrawer
        open={mobileOpen}
        onOpenChange={setMobileOpen}
        returnFocusRef={menu}
        id="mobile-navigation"
        title="Superagent 导航"
      >
        <AppSidebar
          route={route}
          navigate={go}
          drawer
          onDismissDrawer={() => setMobileOpen(false)}
        />
      </SidebarDrawer>
      <AppMain>
        <AppHeader
          title={info.title}
          titleAs="span"
          breadcrumbs={info.breadcrumbs}
          density="compact"
          leading={
            <AppHeaderMenuButton
              ref={menu}
              className="md:hidden"
              label="打开导航"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen(true)}
            />
          }
          actions={
            <>
              <ProjectLinks github="nocoo/pi-superagent" githubLabel="GitHub 仓库" />
              <ThemeToggle aria-label="切换主题" />
            </>
          }
        />
        <ContentIsland id="workspace-content" className="relative">
          <div className="flex min-w-0 flex-col gap-basalt-layout-lg">
            <RouteView route={route} navigate={go} />
          </div>
        </ContentIsland>
      </AppMain>
    </AppShell>
  );
}

export function Dashboard() {
  return (
    <ThemeProvider>
      <AccentProvider defaultAccent="primary">
        <LinkProvider render={AppLink}>
          <TooltipProvider>
            <Toaster />
            <Workspace />
          </TooltipProvider>
        </LinkProvider>
      </AccentProvider>
    </ThemeProvider>
  );
}
