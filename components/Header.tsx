"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, MessageCircle, Phone } from "lucide-react";
import { nav, site, whatsappHrefFor } from "@/lib/site";
import type { PublicSettings } from "@/lib/site-settings";
import { cn } from "@/lib/utils";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export default function Header({ settings }: { settings: PublicSettings }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const whatsapp = whatsappHrefFor(settings.whatsapp);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background">
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                data-active={active ? "true" : undefined}
                className={cn("nav-link", active && "nav-link-active")}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            render={
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="Chat on WhatsApp"
              />
            }
            className="hidden h-10 px-4 sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </Button>

          <Button
            type="button"
            variant="outline"
            size="icon"
            className="md:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-[88%] max-w-sm p-0">
          <SheetHeader className="border-b border-line p-5">
            <SheetTitle className="sr-only">Site menu</SheetTitle>
            <SheetDescription className="sr-only">
              Navigate the {site.name} website.
            </SheetDescription>
            <Logo />
          </SheetHeader>

          <nav className="grid gap-1 p-4" aria-label="Mobile">
            {nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-11 items-center rounded-[10px] px-3 text-base font-medium transition-colors",
                    active
                      ? "bg-brand-soft text-brand"
                      : "text-ink hover:bg-muted",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <SheetFooter className="mt-auto gap-3 border-t border-line p-5">
            <Button
              render={
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                />
              }
              className="w-full"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Message on WhatsApp
            </Button>
            <Button
              variant="outline"
              render={
                <a href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`} />
              }
              className="w-full"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {settings.phone}
            </Button>
            <p className="text-center text-xs text-ink-muted">{settings.hours}</p>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </header>
  );
}
