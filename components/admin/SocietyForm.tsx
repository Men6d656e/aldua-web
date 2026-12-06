"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveSociety, deleteSociety } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

export default function SocietyForm({ initial }: { initial?: any }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState(initial?.name ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [city, setCity] = useState(initial?.city ?? "Faisalabad");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [coverImage, setCoverImage] = useState(initial?.coverImage ?? "");
  const [isActive, setIsActive] = useState(initial?.isActive ?? true);
  const [sortOrder, setSortOrder] = useState(String(initial?.sortOrder ?? 0));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      try {
        await saveSociety({ id: initial?.id, name, slug, city, description, coverImage, isActive, sortOrder: Number(sortOrder) });
        router.push("/admin/societies");
        router.refresh();
      } catch (err: any) {
        setError(err?.message ?? "Failed");
      }
    });
  }

  function remove() {
    if (!initial?.id) return;
    if (!confirm("Delete society?")) return;
    startTransition(async () => {
      await deleteSociety(initial.id);
      router.push("/admin/societies");
      router.refresh();
    });
  }

  return (
    <form onSubmit={submit} className="space-y-4 max-w-xl">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><Label>Name</Label><Input value={name} onChange={(e) => setName(e.target.value)} required /></div>
        <div><Label>Slug</Label><Input value={slug} onChange={(e) => setSlug(e.target.value)} required /></div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><Label>City</Label><Input value={city} onChange={(e) => setCity(e.target.value)} /></div>
        <div><Label>Sort order</Label><Input type="number" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} /></div>
      </div>
      <div><Label>Description</Label><Textarea value={description} onChange={(e) => setDescription(e.target.value)} /></div>
      <div><Label>Cover image URL</Label><Input value={coverImage} onChange={(e) => setCoverImage(e.target.value)} /></div>
      <label className="flex items-center gap-2 text-sm"><Switch checked={isActive} onCheckedChange={setIsActive} /> Active</label>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <div className="flex gap-3">
        <Button type="submit" disabled={pending}>{pending ? "Saving..." : "Save"}</Button>
        {initial?.id ? <Button type="button" variant="destructive" onClick={remove} disabled={pending}>Delete</Button> : null}
      </div>
    </form>
  );
}