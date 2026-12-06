"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { deleteMetric, saveMetric } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type Metric = {
  id: string;
  label: string;
  value: string;
  suffix: string | null;
  sortOrder: number;
  isActive: boolean;
};

const MAX_METRICS = 4;

export default function MetricsManager({ initial }: { initial: Metric[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [items, setItems] = useState(initial);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    setItems(initial);
  }, [initial]);

  function update(id: string, field: keyof Metric, value: string | boolean) {
    setItems((current) =>
      current.map((metric) =>
        metric.id === id ? { ...metric, [field]: value } : metric,
      ),
    );
  }

  function save(metric: Metric) {
    if (!metric.label.trim() || !metric.value.trim()) {
      toast.error("A metric needs both a label and a value.");
      return;
    }
    setSavingId(metric.id);
    startTransition(async () => {
      try {
        const result = await saveMetric({
          id: metric.id,
          label: metric.label,
          value: metric.value,
          suffix: metric.suffix ?? undefined,
          sortOrder: metric.sortOrder,
          isActive: metric.isActive,
        });
        if (!result.ok) throw new Error(result.error);
        toast.success("Metric saved.");
        router.refresh();
      } catch (caught) {
        toast.error(
          caught instanceof Error ? caught.message : "Could not save the metric.",
        );
      } finally {
        setSavingId(null);
      }
    });
  }

  function add() {
    if (items.length >= MAX_METRICS) {
      toast.error(`The homepage keeps up to ${MAX_METRICS} metrics.`);
      return;
    }
    setAdding(true);
    startTransition(async () => {
      try {
        const result = await saveMetric({
          label: "New metric",
          value: "0",
          sortOrder:
            items.reduce((max, item) => Math.max(max, item.sortOrder), -1) + 1,
          isActive: true,
        });
        if (!result.ok) throw new Error(result.error);
        toast.success("Metric added.");
        router.refresh();
      } catch (caught) {
        toast.error(
          caught instanceof Error ? caught.message : "Could not add the metric.",
        );
      } finally {
        setAdding(false);
      }
    });
  }

  function remove(id: string) {
    setDeletingId(id);
    startTransition(async () => {
      try {
        const result = await deleteMetric(id);
        if (!result.ok) throw new Error(result.error);
        toast.success("Metric deleted.");
        router.refresh();
      } catch (caught) {
        toast.error(
          caught instanceof Error ? caught.message : "Could not delete the metric.",
        );
      } finally {
        setDeletingId(null);
      }
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold">Homepage metrics</h2>
          <p className="text-xs text-ink-muted">
            Shown as a four-item band under the hero. {items.length}/{MAX_METRICS} used.
          </p>
        </div>
        <Button onClick={add} disabled={pending || adding || items.length >= MAX_METRICS}>
          {adding ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Plus className="h-4 w-4" aria-hidden="true" />
          )}
          {adding ? "Adding…" : "Add metric"}
        </Button>
      </div>

      {items.length ? (
        <div className="grid gap-3">
          {items.map((metric, index) => (
            <div key={metric.id} className="card p-4 sm:p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="text-sm font-semibold">Metric {index + 1}</p>
                <label className="flex items-center gap-2 text-xs font-medium text-ink-muted">
                  Active
                  <Switch
                    checked={metric.isActive}
                    onCheckedChange={(checked) =>
                      update(metric.id, "isActive", checked)
                    }
                    aria-label={`Metric ${index + 1} active`}
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-[1.4fr_0.8fr_0.8fr_auto] sm:items-end">
                <div className="grid gap-1.5">
                  <Label htmlFor={`label-${metric.id}`}>Label</Label>
                  <Input
                    id={`label-${metric.id}`}
                    value={metric.label}
                    onChange={(event) =>
                      update(metric.id, "label", event.target.value)
                    }
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor={`value-${metric.id}`}>Value</Label>
                  <Input
                    id={`value-${metric.id}`}
                    value={metric.value}
                    onChange={(event) =>
                      update(metric.id, "value", event.target.value)
                    }
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor={`suffix-${metric.id}`}>Suffix</Label>
                  <Input
                    id={`suffix-${metric.id}`}
                    value={metric.suffix ?? ""}
                    placeholder="+"
                    onChange={(event) =>
                      update(metric.id, "suffix", event.target.value)
                    }
                  />
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    onClick={() => save(metric)}
                    disabled={pending || savingId === metric.id}
                  >
                    {savingId === metric.id ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {savingId === metric.id ? "Saving…" : "Save"}
                  </Button>

                  <AlertDialog>
                    <AlertDialogTrigger
                      render={<Button variant="destructive" size="sm" />}
                      disabled={pending || deletingId === metric.id}
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Delete
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete this metric?</AlertDialogTitle>
                        <AlertDialogDescription>
                          It disappears from the homepage immediately.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          variant="destructive"
                          onClick={() => void remove(metric.id)}
                        >
                          Delete metric
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card px-5 py-10 text-center">
          <p className="font-display text-lg font-semibold">No metrics yet</p>
          <p className="mx-auto mt-1 max-w-sm text-sm text-ink-muted">
            Add up to four short numbers, such as plots listed, societies covered
            or years of experience.
          </p>
          <Button className="mt-4" onClick={add} disabled={pending || adding}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add the first metric
          </Button>
        </div>
      )}
    </div>
  );
}
