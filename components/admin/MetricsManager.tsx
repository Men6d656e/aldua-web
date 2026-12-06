"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveMetric, deleteMetric } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Metric = { id: string; label: string; value: string; suffix: string | null; sortOrder: number; isActive: boolean };

export default function MetricsManager({ initial }: { initial: Metric[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [items, setItems] = useState(initial);

  function update(id: string, field: keyof Metric, val: any) {
    setItems((prev) => prev.map((m) => (m.id === id ? { ...m, [field]: val } : m)));
  }

  function save(m: Metric) {
    startTransition(async () => {
      await saveMetric({ id: m.id, label: m.label, value: m.value, suffix: m.suffix ?? undefined, sortOrder: m.sortOrder, isActive: m.isActive });
      router.refresh();
    });
  }

  function add() {
    startTransition(async () => {
      await saveMetric({ label: "New metric", value: "0", sortOrder: items.length, isActive: true });
      router.refresh();
    });
  }

  function remove(id: string) {
    startTransition(async () => {
      await deleteMetric(id);
      router.refresh();
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Metrics (max 4 on home)</h2>
        <Button onClick={add} disabled={pending}>Add metric</Button>
      </div>
      {items.map((m) => (
        <div key={m.id} className="grid gap-2 rounded-md border p-3 sm:grid-cols-5">
          <Input value={m.label} onChange={(e) => update(m.id, "label", e.target.value)} placeholder="label" />
          <Input value={m.value} onChange={(e) => update(m.id, "value", e.target.value)} placeholder="value" />
          <Input value={m.suffix ?? ""} onChange={(e) => update(m.id, "suffix", e.target.value)} placeholder="suffix" />
          <Input type="number" value={m.sortOrder} onChange={(e) => update(m.id, "sortOrder", Number(e.target.value))} placeholder="order" />
          <div className="flex gap-2">
            <Button size="sm" onClick={() => save(m)} disabled={pending}>Save</Button>
            <Button size="sm" variant="destructive" onClick={() => remove(m.id)} disabled={pending}>Del</Button>
          </div>
        </div>
      ))}
    </div>
  );
}