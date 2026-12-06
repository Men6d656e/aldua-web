"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowLeft, Info, Loader2, RefreshCw, Save, Trash2 } from "lucide-react";
import { saveProperty, softDeleteProperty } from "@/lib/actions/admin";
import { slugify } from "@/lib/slug";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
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
import ImageUploader from "@/components/admin/ImageUploader";

type Society = { id: string; name: string };

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const formSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Add a title with at least 3 characters.")
    .max(140, "Keep the title under 140 characters."),
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required.")
    .max(90, "Keep the slug under 90 characters.")
    .regex(slugPattern, "Use lowercase letters, numbers and hyphens."),
  societyId: z.string(),
  marla: z
    .string()
    .min(1, "Enter the plot size.")
    .refine((value) => Number(value) > 0, "Enter a size greater than 0."),
  price: z
    .string()
    .min(1, "Enter the price.")
    .refine(
      (value) => Number.isFinite(Number(value)) && Number(value) > 0,
      "Enter a price in PKR.",
    ),
  pricePerMarla: z
    .string()
    .optional()
    .refine(
      (value) => !value || (Number.isFinite(Number(value)) && Number(value) > 0),
      "Enter a valid price per marla.",
    ),
  description: z
    .string()
    .max(2500, "Keep the description under 2,500 characters.")
    .optional(),
  images: z.array(z.string()).max(8, "Keep up to 8 photos."),
});

type FormValues = z.infer<typeof formSchema>;

function SectionHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-5">
      <h2 className="text-base font-semibold text-ink">{title}</h2>
      {description ? (
        <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default function PropertyForm({
  societies,
  initial,
}: {
  societies: Society[];
  initial?: {
    id: string;
    title: string;
    slug: string;
    societyId: string | null;
    marla: string;
    price: number;
    pricePerMarla: number | null;
    description: string | null;
    images?: { url: string }[];
  };
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [slugEdited, setSlugEdited] = useState(Boolean(initial?.id));

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initial?.title ?? "",
      slug: initial?.slug ?? "",
      societyId: initial?.societyId ?? "none",
      marla: initial ? String(initial.marla) : "5",
      price: initial ? String(initial.price) : "",
      pricePerMarla: initial?.pricePerMarla
        ? String(initial.pricePerMarla)
        : "",
      description: initial?.description ?? "",
      images: initial?.images?.map((image) => image.url) ?? [],
    },
  });

  const title = form.watch("title");
  const slug = form.watch("slug");

  useEffect(() => {
    if (slugEdited) return;
    form.setValue("slug", slugify(title), { shouldValidate: false });
  }, [title, slugEdited, form]);

  function onSubmit(values: FormValues) {
    setError(null);
    startTransition(async () => {
      try {
        const result = await saveProperty({
          id: initial?.id,
          title: values.title,
          slug: values.slug,
          societyId:
            values.societyId && values.societyId !== "none"
              ? values.societyId
              : null,
          marla: Number(values.marla),
          price: Number(values.price),
          pricePerMarla: values.pricePerMarla
            ? Number(values.pricePerMarla)
            : null,
          description: values.description ?? "",
          images: values.images,
        });
        if (!result.ok) throw new Error(result.error);
        toast.success(initial?.id ? "Plot updated." : "Plot added and published.");
        router.push("/admin/properties");
        router.refresh();
      } catch (caught) {
        const message =
          caught instanceof Error ? caught.message : "Could not save the plot.";
        setError(message);
        toast.error(message);
      }
    });
  }

  function remove() {
    if (!initial?.id) return;
    startTransition(async () => {
      try {
        const result = await softDeleteProperty(initial.id);
        if (!result.ok) throw new Error(result.error);
        toast.success("Plot removed from the site.");
        router.push("/admin/properties");
        router.refresh();
      } catch (caught) {
        toast.error(
          caught instanceof Error ? caught.message : "Could not delete the plot.",
        );
      }
    });
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="max-w-5xl space-y-6"
      >
        <div className="grid gap-6 lg:grid-cols-[1.55fr_1fr]">
          <div className="space-y-6">
            <section className="card p-5 sm:p-6">
              <SectionHeading
                title="Plot details"
                description="What the buyer sees first. The slug is generated from the title until you edit it."
              />

              <div className="grid gap-5">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="7 Marla plot in Shafi Villas"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="slug"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center justify-between gap-3">
                        <FormLabel>Slug</FormLabel>
                        <Button
                          type="button"
                          variant="ghost"
                          size="xs"
                          onClick={() => {
                            setSlugEdited(false);
                            form.setValue("slug", slugify(form.getValues("title")), {
                              shouldValidate: true,
                            });
                          }}
                        >
                          <RefreshCw className="h-3 w-3" aria-hidden="true" />
                          Regenerate
                        </Button>
                      </div>
                      <FormControl>
                        <Input
                          placeholder="7-marla-plot-shafi-villas"
                          {...field}
                          onChange={(event) => {
                            setSlugEdited(true);
                            field.onChange(event);
                          }}
                        />
                      </FormControl>
                      <FormDescription>
                        /properties/{slug || "your-plot"}
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="societyId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Society</FormLabel>
                      <Select
                        items={[
                          { value: "none", label: "No society" },
                          ...societies.map((society) => ({
                            value: society.id,
                            label: society.name,
                          })),
                        ]}
                        value={field.value}
                        onValueChange={(value) => field.onChange(value ?? "none")}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Choose a society" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="none">No society</SelectItem>
                          {societies.map((society) => (
                            <SelectItem key={society.id} value={society.id}>
                              {society.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </section>

            <section className="card p-5 sm:p-6">
              <SectionHeading
                title="Size and price"
                description="All prices are in PKR. The price per marla is shown under the price."
              />
              <div className="grid gap-5 sm:grid-cols-3">
                <FormField
                  control={form.control}
                  name="marla"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Marla</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          step="0.5"
                          inputMode="decimal"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Price (PKR)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          step="1"
                          inputMode="numeric"
                          placeholder="6500000"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="pricePerMarla"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Price per marla (PKR)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          step="1"
                          inputMode="numeric"
                          placeholder="Optional"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </section>

            <section className="card p-5 sm:p-6">
              <SectionHeading
                title="Description"
                description="Keep it plain: location, street, access and anything a buyer should know."
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={6}
                        placeholder="A clean 7 marla plot on a wide street, close to the main entrance."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </section>
          </div>

          <div className="space-y-6">
            <section className="card p-5 sm:p-6">
              <FormField
                control={form.control}
                name="images"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <ImageUploader
                        value={field.value}
                        onChange={field.onChange}
                        max={8}
                        label="Photos"
                        hint="First photo is the cover · up to 8 · 5 MB each"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </section>

            <section className="card border-brand/20 bg-brand-soft p-5">
              <div className="flex gap-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-brand">
                    Published automatically
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    Plots are live on the website as soon as you save, so there
                    is no extra publish step to forget.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>

        {error ? (
          <div
            role="alert"
            className="rounded-[10px] border border-danger/20 bg-danger/5 px-4 py-3 text-sm text-danger"
          >
            {error}
          </div>
        ) : null}

        <div className="flex flex-col-reverse gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <Button
            type="button"
            variant="ghost"
            render={<Link href="/admin/properties" />}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to plots
          </Button>

          <div className="flex items-center gap-2">
            {initial?.id ? (
              <AlertDialog>
                <AlertDialogTrigger
                  render={<Button type="button" variant="destructive" />}
                  disabled={pending}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  Delete
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete this plot?</AlertDialogTitle>
                    <AlertDialogDescription>
                      It will be removed from the website. The record is kept for
                      history and can be restored from the database.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      variant="destructive"
                      onClick={() => void remove()}
                    >
                      Delete plot
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            ) : null}

            <Button type="submit" disabled={pending}>
              {pending ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Save className="h-4 w-4" aria-hidden="true" />
              )}
              {pending ? "Saving…" : initial?.id ? "Save changes" : "Add plot"}
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
}
