"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveProperty, softDeleteProperty } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

type Society = { id: string; name: string };

export default function PropertyForm({
  societies,
  initial,
}: {
  societies: Society[];
  initial?: any;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [societyId, setSocietyId] = useState<string>(initial?.societyId ?? "");
  const [type, setType] = useState(initial?.type ?? "Plot");
  const [status, setStatus] = useState(initial?.status ?? "available");
  const [marla, setMarla] = useState(String(initial?.marla ?? "5"));
  const [price, setPrice] = useState(String(initial?.price ?? ""));
  const [pricePerMarla, setPricePerMarla] = useState(String(initial?.pricePerMarla ?? ""));
  const [description, setDescription] = useState(initial?.description ?? "");
  const [corner, setCorner] = useState(initial?.corner ?? false);
  const [parkFacing, setParkFacing] = useState(initial?.parkFacing ?? false);
  const [possession, setPossession] = useState(initial?.possession ?? "ready");
  const [isPublished, setIsPublished] = useState(initial?.isPublished ?? false);
  const [isFeatured, setIsFeatured] = useState(initial?.isFeatured ?? false);
  const [featuredOrder, setFeaturedOrder] = useState(String(initial?.featuredOrder ?? 0));
  const [images, setImages] = useState((initial?.images ?? []).map((i: any) => i.url).join(", "));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      try {
        await saveProperty({
          id: initial?.id,
          title,
          slug,
          societyId: societyId || null,
          type,
          status,
          marla,
          price: Number(price),
          pricePerMarla: pricePerMarla ? Number(pricePerMarla) : null,
          description,
          corner,
          parkFacing,
          possession,
          isPublished,
          isFeatured,
          featuredOrder: Number(featuredOrder),
          images: images.split(",").map((s: string) => s.trim()).filter(Boolean),
        });
        router.push("/admin/properties");
        router.refresh();
      } catch (err: any) {
        setError(err?.message ?? "Failed to save");
      }
    });
  }

  function remove() {
    if (!initial?.id) return;
    if (!confirm("Soft-delete this property?")) return;
    startTransition(async () => {
      await softDeleteProperty(initial.id);
      router.push("/admin/properties");
      router.refresh();
    });
  }

  return (
    <form onSubmit={submit} className="space-y-6 max-w-2xl">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label>Title</Label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div>
          <Label>Slug</Label>
          <Input value={slug} onChange={(e) => setSlug(e.target.value)} required />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label>Society</Label>
          <Select value={societyId} onValueChange={(v) => setSocietyId(v ?? "")}>
            <SelectTrigger><SelectValue placeholder="Select society" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="">None</SelectItem>
              {societies.map((s) => (
                <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Type</Label>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {["Plot", "House", "Shop", "Office", "Flat"].map((t) => (
                <SelectItem key={t} value={t}>{t}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <Label>Status</Label>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {["available", "booking", "sold"].map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Marla</Label>
          <Input value={marla} onChange={(e) => setMarla(e.target.value)} />
        </div>
        <div>
          <Label>Possession</Label>
          <Input value={possession} onChange={(e) => setPossession(e.target.value)} />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label>Price (PKR)</Label>
          <Input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
        </div>
        <div>
          <Label>Price per marla (PKR)</Label>
          <Input type="number" value={pricePerMarla} onChange={(e) => setPricePerMarla(e.target.value)} />
        </div>
      </div>
      <div>
        <Label>Description</Label>
        <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} />
      </div>
      <div className="flex items-center gap-6">
        <label className="flex items-center gap-2 text-sm">
          <Switch checked={corner} onCheckedChange={setCorner} /> Corner
        </label>
        <label className="flex items-center gap-2 text-sm">
          <Switch checked={parkFacing} onCheckedChange={setParkFacing} /> Park-facing
        </label>
        <label className="flex items-center gap-2 text-sm">
          <Switch checked={isPublished} onCheckedChange={setIsPublished} /> Published
        </label>
        <label className="flex items-center gap-2 text-sm">
          <Switch checked={isFeatured} onCheckedChange={setIsFeatured} /> Featured
        </label>
      </div>
      <div>
        <Label>Featured order</Label>
        <Input type="number" value={featuredOrder} onChange={(e) => setFeaturedOrder(e.target.value)} />
      </div>
      <div>
        <Label>Image URLs (comma separated)</Label>
        <Textarea value={images} onChange={(e) => setImages(e.target.value)} rows={2} />
      </div>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <div className="flex gap-3">
        <Button type="submit" disabled={pending}>{pending ? "Saving..." : "Save"}</Button>
        {initial?.id ? (
          <Button type="button" variant="destructive" onClick={remove} disabled={pending}>Delete</Button>
        ) : null}
      </div>
    </form>
  );
}