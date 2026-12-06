import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/admin/login");

  const links = [
    { href: "/admin", label: "Dashboard" },
    { href: "/admin/properties", label: "Properties" },
    { href: "/admin/societies", label: "Societies" },
    { href: "/admin/homepage", label: "Homepage" },
    { href: "/admin/settings", label: "Settings" },
    { href: "/admin/account", label: "Account" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <aside className="hidden w-60 shrink-0 border-r border-line bg-card p-4 md:block">
          <Link href="/admin" className="flex items-center gap-2.5 px-1 py-2">
            <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-brand font-display text-base font-semibold text-white">
              A
            </span>
            <span className="font-display text-base font-semibold">ALDUA admin</span>
          </Link>

          <nav className="mt-4 space-y-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-[8px] px-3 py-2 text-sm text-ink-muted transition-colors hover:bg-brand-soft hover:text-brand"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-6 border-t border-line pt-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-sm font-medium text-brand"
            >
              View site
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <p className="mt-3 truncate text-xs text-ink-muted">{session.user.email}</p>
          </div>
        </aside>
        <main className="min-w-0 flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
