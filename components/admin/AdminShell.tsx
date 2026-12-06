"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BarChart3,
  Building2,
  ExternalLink,
  LayoutDashboard,
  LandPlot,
  LogOut,
  Menu,
  Settings,
  UserRound,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/properties", label: "Properties", icon: LandPlot },
  { href: "/admin/societies", label: "Societies", icon: Building2 },
  { href: "/admin/homepage", label: "Homepage", icon: BarChart3 },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  { href: "/admin/account", label: "Account", icon: UserRound },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="grid gap-1" aria-label="Admin">
      {links.map(({ href, label, icon: Icon }) => {
        const active =
          href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn("admin-nav-link", active && "admin-nav-link-active")}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="flex-1">{label}</span>
            {active ? (
              <span
                className="h-1.5 w-1.5 rotate-45 bg-brand"
                aria-hidden="true"
              />
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

function AdminFooterLinks() {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-ink-muted">
      <Link href="/" className="footer-link inline-flex items-center gap-1">
        View site
        <ExternalLink className="h-3 w-3" aria-hidden="true" />
      </Link>
      <Link href="/sitemap.xml" className="footer-link">
        Sitemap
      </Link>
      <a
        href="/llms.txt"
        target="_blank"
        rel="noreferrer"
        className="footer-link"
      >
        llms.txt
      </a>
    </div>
  );
}

export default function AdminShell({
  children,
  user,
}: {
  children: React.ReactNode;
  user: { name: string; email: string };
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  async function signOut() {
    await authClient.signOut();
    window.location.href = "/admin/login";
  }

  return (
    <div className="min-h-dvh bg-background">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-line bg-card md:flex">
        <div className="flex h-16 shrink-0 items-center border-b border-line px-4">
          <Logo href="/admin" />
          <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
            Admin
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-3">
          <NavLinks />
        </div>

        <div className="shrink-0 border-t border-line p-3">
          <div className="mb-3 flex items-center gap-2 rounded-[9px] border border-line bg-background px-3 py-2">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
              {user.name.slice(0, 1).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-ink">
                {user.name}
              </p>
              <p className="truncate text-[11px] text-ink-muted">{user.email}</p>
            </div>
          </div>
          <AdminFooterLinks />
          <Button
            variant="outline"
            size="sm"
            className="mt-3 w-full"
            onClick={signOut}
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign out
          </Button>
        </div>
      </aside>

      <div className="flex min-h-dvh flex-col md:pl-60">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-background px-4 md:px-6 lg:px-8">
          <Button
            variant="outline"
            size="icon"
            className="md:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open admin menu"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </Button>
          <div className="md:hidden">
            <Logo href="/admin" />
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              render={<Link href="/" target="_blank" />}
            >
              View site
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>
        </header>

        <main className="flex-1">
          <div className="mx-auto w-full max-w-[1240px] p-4 pb-12 sm:p-6 lg:p-8">
            {children}
          </div>
        </main>

        <footer className="border-t border-line px-4 py-5 sm:px-6 lg:px-8">
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-2 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} ALDUA Properties · Admin</p>
            <AdminFooterLinks />
          </div>
        </footer>
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-[86%] max-w-xs p-0">
          <SheetHeader className="border-b border-line p-5">
            <SheetTitle className="sr-only">Admin menu</SheetTitle>
            <Logo href="/admin" />
          </SheetHeader>
          <div className="p-3">
            <NavLinks onNavigate={() => setMenuOpen(false)} />
          </div>
          <div className="mt-auto border-t border-line p-3">
            <p className="mb-2 truncate px-2 text-xs text-ink-muted">
              {user.email}
            </p>
            <Button
              variant="outline"
              className="w-full"
              onClick={signOut}
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign out
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
