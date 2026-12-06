"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Grid2X2, List, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string };

type Current = {
  society?: string;
  size?: string;
  price?: string;
  sort?: string;
  view?: string;
};

export default function FilterBar({
  societies,
  sizes,
  prices,
  current,
  total,
}: {
  societies: Option[];
  sizes: Option[];
  prices: Option[];
  current: Current;
  total: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [sheetOpen, setSheetOpen] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);

  const setParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    params.delete("page");
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const setView = (view: "grid" | "list") => {
    try {
      window.localStorage.setItem("aldua:view", view);
    } catch {
      /* localStorage can be unavailable; URL still works */
    }
    setParam("view", view);
  };

  useEffect(() => {
    if (!sheetOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSheetOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [sheetOpen]);

  const activeChips: { key: string; label: string }[] = [];
  if (current.society) {
    const label = societies.find((item) => item.value === current.society)?.label;
    if (label) activeChips.push({ key: "society", label });
  }
  if (current.size) activeChips.push({ key: "size", label: `${current.size} marla` });
  if (current.price) {
    const label = prices.find((item) => item.value === current.price)?.label;
    if (label) activeChips.push({ key: "price", label });
  }

  const clearAll = () => {
    const params = new URLSearchParams();
    if (current.view) params.set("view", current.view);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const selectClass = "field !min-h-10 !py-2 text-sm";
  const activeFilterCount = activeChips.length;

  const sortSelect = (className?: string) => (
    <select
      aria-label="Sort plots"
      value={current.sort ?? "newest"}
      onChange={(event) => setParam("sort", event.target.value)}
      className={cn(selectClass, className)}
    >
      <option value="newest">Newest first</option>
      <option value="price-asc">Price: low to high</option>
      <option value="price-desc">Price: high to low</option>
      <option value="size-asc">Size: small to large</option>
    </select>
  );

  const viewToggle = (
    <div className="flex items-center rounded-[10px] border border-line bg-white p-1">
      <button
        type="button"
        onClick={() => setView("grid")}
        aria-label="Grid view"
        aria-pressed={(current.view ?? "grid") === "grid"}
        className={cn(
          "grid h-8 w-8 place-items-center rounded-[7px] transition-colors",
          (current.view ?? "grid") === "grid"
            ? "bg-brand text-white"
            : "text-ink-muted hover:bg-muted",
        )}
      >
        <Grid2X2 className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => setView("list")}
        aria-label="List view"
        aria-pressed={current.view === "list"}
        className={cn(
          "grid h-8 w-8 place-items-center rounded-[7px] transition-colors",
          current.view === "list"
            ? "bg-brand text-white"
            : "text-ink-muted hover:bg-muted",
        )}
      >
        <List className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );

  const filters = (
    <>
      <select
        aria-label="Filter by society"
        value={current.society ?? ""}
        onChange={(event) => setParam("society", event.target.value)}
        className={selectClass}
      >
        <option value="">All societies</option>
        {societies.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>

      <select
        aria-label="Filter by plot size"
        value={current.size ?? ""}
        onChange={(event) => setParam("size", event.target.value)}
        className={selectClass}
      >
        <option value="">All sizes</option>
        {sizes.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>

      <select
        aria-label="Filter by price range"
        value={current.price ?? ""}
        onChange={(event) => setParam("price", event.target.value)}
        className={selectClass}
      >
        <option value="">All prices</option>
        {prices.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </>
  );

  return (
    <>
      <div className="card p-4">
        <div className="hidden items-center gap-3 md:flex">
          {filters}
          {sortSelect("max-w-[190px]")}
          <div className="ml-auto flex items-center gap-3">
            <span className="whitespace-nowrap text-sm font-medium text-ink-muted">
              {total} {total === 1 ? "plot" : "plots"}
            </span>
            {viewToggle}
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="btn-ghost !min-h-10 flex-1 !px-3 !py-2 text-xs"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Filters{activeFilterCount ? ` (${activeFilterCount})` : ""}
          </button>
          {sortSelect("max-w-[150px]")}
          {viewToggle}
        </div>

        {activeChips.length ? (
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
            {activeChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => setParam(chip.key, "")}
                className="badge bg-brand-soft text-brand"
              >
                {chip.label}
                <X className="ml-1 h-3 w-3" aria-hidden="true" />
                <span className="sr-only">Remove filter</span>
              </button>
            ))}
            <button
              type="button"
              onClick={clearAll}
              className="ml-1 text-xs font-semibold text-ink-muted underline underline-offset-4 hover:text-ink"
            >
              Clear all
            </button>
          </div>
        ) : null}
      </div>

      {sheetOpen ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-ink/40"
            aria-label="Close filters"
            onClick={() => setSheetOpen(false)}
          />
          <div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label="Filter plots"
            className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-[20px] border-t border-line bg-background p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="font-display text-xl font-semibold">Filters</p>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-[10px] border border-line"
                aria-label="Close filters"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid gap-3">
              {filters}
              {sortSelect()}
            </div>

            <button
              type="button"
              onClick={() => setSheetOpen(false)}
              className="btn-primary mt-5 w-full"
            >
              Show {total} {total === 1 ? "plot" : "plots"}
            </button>
            {activeChips.length ? (
              <button
                type="button"
                onClick={() => {
                  clearAll();
                  setSheetOpen(false);
                }}
                className="mt-3 w-full text-center text-sm font-semibold text-ink-muted underline underline-offset-4"
              >
                Clear all filters
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
