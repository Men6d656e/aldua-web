"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveSettings } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function SettingsForm({ initial }: { initial: any }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState(initial ?? {});

  function set(key: string, val: any) {
    setForm((prev: any) => ({ ...prev, [key]: val }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      try {
        await saveSettings(form);
        router.refresh();
      } catch (err: any) {
        setError(err?.message ?? "Failed");
      }
    });
  }

  const fields = [
    ["whatsapp", "WhatsApp (international, no +)"],
    ["phone", "Phone"],
    ["email", "Email"],
    ["address", "Address"],
    ["hours", "Hours"],
    ["facebook", "Facebook URL"],
    ["instagram", "Instagram URL"],
    ["youtube", "YouTube URL"],
    ["mapUrl", "Map URL"],
    ["heroTitle", "Hero title"],
    ["heroSubline", "Hero subline"],
    ["heroImage", "Hero image URL"],
    ["ownerName", "Owner name"],
    ["ownerTitle", "Owner title"],
    ["ownerQuote", "Owner quote"],
    ["ownerPhoto", "Owner photo URL"],
    ["seoTitle", "SEO title"],
    ["seoDescription", "SEO description"],
  ];

  return (
    <form onSubmit={submit} className="space-y-4 max-w-2xl">
      {fields.map(([key, label]) => (
        <div key={key}>
          <Label>{label}</Label>
          {key === "ownerQuote" || key === "seoDescription" || key === "heroSubline" ? (
            <Textarea value={form[key] ?? ""} onChange={(e) => set(key, e.target.value)} />
          ) : (
            <Input value={form[key] ?? ""} onChange={(e) => set(key, e.target.value)} />
          )}
        </div>
      ))}
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <Button type="submit" disabled={pending}>{pending ? "Saving..." : "Save settings"}</Button>
    </form>
  );
}