import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import Link from "next/link";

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
    <div className="min-h-screen bg-muted/30">
      <div className="flex">
        <aside className="hidden w-56 shrink-0 border-r bg-background p-4 md:block">
          <p className="mb-4 font-display text-lg font-semibold">ALDUA admin</p>
          <nav className="space-y-1">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="block rounded-md px-3 py-2 text-sm hover:bg-muted">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 text-xs text-muted-foreground">{session.user.email}</div>
        </aside>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}