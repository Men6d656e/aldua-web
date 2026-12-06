"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { uploadImage } from "@/lib/actions/uploads";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPT = "image/jpeg,image/png,image/webp,image/avif";

type ImageUploaderProps = {
  value: string[];
  onChange: (urls: string[]) => void;
  max?: number;
  label?: string;
  hint?: string;
  className?: string;
};

export default function ImageUploader({
  value,
  onChange,
  max = 8,
  label = "Photos",
  hint = "JPG, PNG, WebP or AVIF · up to 5 MB each",
  className,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(0);
  const [dragging, setDragging] = useState(false);

  const remaining = Math.max(0, max - value.length);

  async function handleFiles(files: FileList | File[]) {
    const list = Array.from(files);
    if (!list.length) return;

    if (list.length > remaining) {
      toast.error(`You can add ${remaining} more image${remaining === 1 ? "" : "s"}.`);
      return;
    }

    setUploading((count) => count + list.length);
    const uploaded: string[] = [];

    for (const file of list) {
      if (!ACCEPT.split(",").includes(file.type)) {
        toast.error(`${file.name} is not a supported image type.`);
        setUploading((count) => Math.max(0, count - 1));
        continue;
      }
      if (file.size > MAX_BYTES) {
        toast.error(`${file.name} is larger than 5 MB.`);
        setUploading((count) => Math.max(0, count - 1));
        continue;
      }

      const formData = new FormData();
      formData.append("file", file);
      try {
        const result = await uploadImage(formData);
        if (!result.ok) {
          toast.error(result.error);
          continue;
        }
        uploaded.push(result.url);
      } catch {
        toast.error(`Could not upload ${file.name}. Try again.`);
      } finally {
        setUploading((count) => Math.max(0, count - 1));
      }
    }

    if (uploaded.length) {
      onChange([...value, ...uploaded].slice(0, max));
      toast.success(
        uploaded.length === 1 ? "Image added." : `${uploaded.length} images added.`,
      );
    }
  }

  function remove(url: string) {
    onChange(value.filter((item) => item !== url));
  }

  return (
    <div className={cn("grid gap-3", className)}>
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-ink">{label}</p>
          <p className="mt-0.5 text-xs text-ink-muted">{hint}</p>
        </div>
        <p className="text-xs tabular-nums text-ink-muted">
          {value.length}/{max}
        </p>
      </div>

      {value.length ? (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {value.map((url, index) => (
            <li
              key={url}
              className="group relative aspect-[4/3] overflow-hidden rounded-[10px] border border-line bg-muted"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt={`Photo ${index + 1}`}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => remove(url)}
                className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-[8px] border border-line bg-background/95 text-ink-muted transition-colors hover:border-danger/40 hover:text-danger"
                aria-label={`Remove photo ${index + 1}`}
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}

          {value.length < max ? (
            <li>
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 rounded-[10px] border border-dashed border-line bg-transparent text-xs font-medium text-ink-muted transition-colors hover:border-brand/40 hover:bg-brand-soft hover:text-brand"
              >
                <ImagePlus className="h-5 w-5" aria-hidden="true" />
                Add more
              </button>
            </li>
          ) : null}
        </ul>
      ) : null}

      {!value.length ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            void handleFiles(event.dataTransfer.files);
          }}
          className={cn(
            "flex min-h-36 w-full flex-col items-center justify-center gap-2 rounded-[12px] border border-dashed border-line bg-transparent px-4 py-8 text-center transition-colors hover:border-brand/40 hover:bg-brand-soft",
            dragging && "border-brand bg-brand-soft",
          )}
        >
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-soft text-brand">
            <UploadCloud className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold text-ink">
            Click to choose photos, or drop them here
          </span>
          <span className="text-xs text-ink-muted">
            Upload up to {max} images. The first image is the cover.
          </span>
        </button>
      ) : null}

      {uploading ? (
        <p className="inline-flex items-center gap-2 text-xs text-ink-muted">
          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          Uploading {uploading} image{uploading === 1 ? "" : "s"}…
        </p>
      ) : null}

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT}
        multiple={max > 1}
        className="sr-only"
        onChange={(event) => {
          const files = event.target.files;
          if (files) void handleFiles(files);
          event.target.value = "";
        }}
      />

      {value.length ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => inputRef.current?.click()}
          disabled={value.length >= max || uploading > 0}
        >
          <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
          Choose from files
        </Button>
      ) : null}
    </div>
  );
}
