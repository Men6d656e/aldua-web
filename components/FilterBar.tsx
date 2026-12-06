"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Grid2X2, List, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

type Option = { value: string; label: string };

type Current = {
  society?: string;
  size?: string;
  view?: string;
};

export default function FilterBar({
  societies,
  sizes,
  current,
  total,
}: {
  societies: Option[];
  sizes: Option[];
  current: Current;
  total: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [sheetOpen, setSheetOpen] = useState(false);

  const view = current.view === "list" ? "list" : "grid";

  const setParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "all") params.set(key, value);
    else params.delete(key);
    params.delete("page");
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const setView = (next: "grid" | "list") => {
    try {
      window.localStorage.setItem("aldua:view", next);
    } catch {
      // The URL still carries the choice when storage is unavailable.
    }
    setParam("view", next);
  };

  const clearAll = () => {
    const params = new URLSearchParams();
    if (current.view) params.set("view", current.view);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const activeChips: { key: string; label: string }[] = [];
  if (current.society) {
    const label = societies.find((item) => item.value === current.society)?.label;
    if (label) activeChips.push({ key: "society", label });
  }
  if (current.size) {
    activeChips.push({ key: "size", label: `${current.size} marla` });
  }

  const societyItems = [
    { value: "all", label: "All societies" },
    ...societies,
  ];
  const sizeItems = [{ value: "all", label: "All sizes" }, ...sizes];

  const renderFilters = (prefix: string) => (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="grid gap-1.5">
        <label
          htmlFor={`${prefix}-society`}
          className="text-xs font-medium text-ink-muted"
        >
          Society
        </label>
        <Select
          items={societyItems}
          value={current.society ?? "all"}
          onValueChange={(value) => setParam("society", value ?? "all")}
        >
          <SelectTrigger id={`${prefix}-society`} className="w-full">
            <SelectValue placeholder="All societies" />
          </SelectTrigger>
          <SelectContent>
            {societyItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-1.5">
        <label
          htmlFor={`${prefix}-size`}
          className="text-xs font-medium text-ink-muted"
        >
          Plot size
        </label>
        <Select
          items={sizeItems}
          value={current.size ?? "all"}
          onValueChange={(value) => setParam("size", value ?? "all")}
        >
          <SelectTrigger id={`${prefix}-size`} className="w-full">
            <SelectValue placeholder="All sizes" />
          </SelectTrigger>
          <SelectContent>
            {sizeItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );

  const viewToggle = (
    <div className="inline-flex rounded-[10px] border border-line bg-white p-1">
      <Button
        type="button"
        variant={view === "grid" ? "default" : "ghost"}
        size="icon-sm"
        onClick={() => setView("grid")}
        aria-label="Grid view"
        aria-pressed={view === "grid"}
      >
        <Grid2X2 className="h-4 w-4" aria-hidden="true" />
      </Button>
      <Button
        type="button"
        variant={view === "list" ? "default" : "ghost"}
        size="icon-sm"
        onClick={() => setView("list")}
        aria-label="List view"
        aria-pressed={view === "list"}
      >
        <List className="h-4 w-4" aria-hidden="true" />
      </Button>
    </div>
  );

  return (
    <>
      <div className="card p-4">
        <div className="hidden items-end gap-4 md:flex">
          <div className="flex-1">{renderFilters("desktop")}</div>
          <div className="ml-auto flex items-center gap-3 pb-0.5">
            <span className="whitespace-nowrap text-sm font-medium text-ink-muted">
              {total} {total === 1 ? "plot" : "plots"}
            </span>
            {viewToggle}
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Button
            type="button"
            variant="outline"
            className="flex-1 justify-start"
            onClick={() => setSheetOpen(true)}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Filters
            {activeChips.length ? (
              <span className="ml-1 rounded-full bg-brand px-1.5 py-0.5 text-[10px] font-semibold text-white">
                {activeChips.length}
              </span>
            ) : null}
          </Button>
          {viewToggle}
        </div>

        {activeChips.length ? (
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
            {activeChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => setParam(chip.key, "all")}
                className="inline-flex items-center rounded-full bg-brand-soft px-2.5 py-1 text-[11px] font-semibold leading-none text-brand transition-colors hover:bg-brand/15"
              >
                {chip.label}
                <X className="ml-1 h-3 w-3" aria-hidden="true" />
                <span className="sr-only">Remove filter</span>
              </button>
            ))}
            <button
              type="button"
              onClick={clearAll}
              className="ml-1 text-xs font-semibold text-ink-muted transition-colors hover:text-ink"
            >
              Clear all
            </button>
          </div>
        ) : null}
      </div>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent
          side="bottom"
          className="max-h-[85vh] overflow-y-auto rounded-t-[20px] border-t border-line p-5"
        >
          <SheetHeader className="p-0">
            <SheetTitle className="font-display text-xl font-semibold">
              Filters
            </SheetTitle>
          </SheetHeader>

          <div className="mt-4">{renderFilters("sheet")}</div>

          <Button
            type="button"
            className="mt-5 w-full"
            onClick={() => setSheetOpen(false)}
          >
            Show {total} {total === 1 ? "plot" : "plots"}
          </Button>
          {activeChips.length ? (
            <Button
              type="button"
              variant="ghost"
              className="mt-2 w-full"
              onClick={() => {
                clearAll();
                setSheetOpen(false);
              }}
            >
              Clear all filters
            </Button>
          ) : null}
        </SheetContent>
      </Sheet>
    </>
  );
}
