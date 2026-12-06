"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowLeft, Loader2, RefreshCw, Save, Trash2 } from "lucide-react";
import { deleteSociety, saveSociety } from "@/lib/actions/admin";
import { slugify } from "@/lib/slug";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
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

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const formSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Add a society name.")
    .max(120, "Keep the name under 120 characters."),
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required.")
    .max(90)
    .regex(slugPattern, "Use lowercase letters, numbers and hyphens."),
  city: z.string().trim().min(1, "City is required.").max(80),
  description: z.string().max(1500).optional(),
  cover: z.array(z.string()).max(1, "Use one cover image."),
  isActive: z.boolean(),
});

type FormValues = z.infer<typeof formSchema>;

export default function SocietyForm({
  initial,
}: {
  initial?: {
    id: string;
    name: string;
    slug: string;
    city: string;
    description: string | null;
    coverImage: string | null;
    isActive: boolean;
  };
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [slugEdited, setSlugEdited] = useState(Boolean(initial?.id));

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: initial?.name ?? "",
      slug: initial?.slug ?? "",
      city: initial?.city ?? "Faisalabad",
      description: initial?.description ?? "",
      cover: initial?.coverImage ? [initial.coverImage] : [],
      isActive: initial?.isActive ?? true,
    },
  });

  const name = form.watch("name");
  const slug = form.watch("slug");

  useEffect(() => {
    if (slugEdited) return;
    form.setValue("slug", slugify(name), { shouldValidate: false });
  }, [name, slugEdited, form]);

  function onSubmit(values: FormValues) {
    setError(null);
    startTransition(async () => {
      try {
        const result = await saveSociety({
          id: initial?.id,
          name: values.name,
          slug: values.slug,
          city: values.city,
          description: values.description ?? "",
          coverImage: values.cover[0] ?? "",
          isActive: values.isActive,
        });
        if (!result.ok) throw new Error(result.error);
        toast.success(initial?.id ? "Society updated." : "Society added.");
        router.push("/admin/societies");
        router.refresh();
      } catch (caught) {
        const message =
          caught instanceof Error ? caught.message : "Could not save the society.";
        setError(message);
        toast.error(message);
      }
    });
  }

  function remove() {
    if (!initial?.id) return;
    startTransition(async () => {
      try {
        const result = await deleteSociety(initial.id);
        if (!result.ok) throw new Error(result.error);
        toast.success("Society deleted.");
        router.push("/admin/societies");
        router.refresh();
      } catch (caught) {
        toast.error(
          caught instanceof Error ? caught.message : "Could not delete the society.",
        );
      }
    });
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="max-w-4xl space-y-6"
      >
        <div className="grid gap-6 lg:grid-cols-[1.55fr_1fr]">
          <section className="card p-5 sm:p-6">
            <div className="mb-5">
              <h2 className="text-base font-semibold">Society details</h2>
              <p className="mt-0.5 text-xs text-ink-muted">
                The slug is generated from the name until you edit it.
              </p>
            </div>

            <div className="grid gap-5">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Shafi Villas" {...field} />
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
                          form.setValue("slug", slugify(form.getValues("name")), {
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
                        placeholder="shafi-villas"
                        {...field}
                        onChange={(event) => {
                          setSlugEdited(true);
                          field.onChange(event);
                        }}
                      />
                    </FormControl>
                    <FormDescription>
                      /properties?society={slug || "your-society"}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>City</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={5}
                        placeholder="Where it is, what is nearby, and what makes it a good place to buy."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </section>

          <div className="space-y-6">
            <section className="card p-5 sm:p-6">
              <FormField
                control={form.control}
                name="cover"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <ImageUploader
                        value={field.value}
                        onChange={field.onChange}
                        max={1}
                        label="Cover image"
                        hint="JPG, PNG, WebP or AVIF · up to 5 MB"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </section>

            <section className="card p-5">
              <FormField
                control={form.control}
                name="isActive"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between gap-4 space-y-0">
                    <div>
                      <FormLabel>Active</FormLabel>
                      <FormDescription>
                        Inactive societies are hidden from the filters.
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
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
            render={<Link href="/admin/societies" />}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to societies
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
                    <AlertDialogTitle>Delete this society?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Plots in this society keep their record but lose the
                      society link. This cannot be undone from the dashboard.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      variant="destructive"
                      onClick={() => void remove()}
                    >
                      Delete society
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
              {pending ? "Saving…" : initial?.id ? "Save changes" : "Add society"}
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
}
