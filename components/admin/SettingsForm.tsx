"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, Save } from "lucide-react";
import { saveSettings } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import ImageUploader from "@/components/admin/ImageUploader";

const formSchema = z.object({
  whatsapp: z
    .string()
    .trim()
    .min(8, "Use the international number without + or spaces.")
    .max(20),
  phone: z.string().trim().min(6, "Add a phone number.").max(30),
  email: z.string().trim().email("Enter a valid email.").max(120),
  address: z.string().trim().min(3, "Add the office address.").max(200),
  hours: z.string().trim().min(3, "Add working hours.").max(120),
  facebook: z.string().trim().max(200).optional(),
  instagram: z.string().trim().max(200).optional(),
  youtube: z.string().trim().max(200).optional(),
  mapUrl: z.string().trim().max(400).optional(),
  heroTitle: z.string().trim().min(3, "Add the hero title.").max(160),
  heroSubline: z.string().trim().min(3, "Add the hero subline.").max(300),
  heroImage: z.array(z.string()).max(1),
  ownerName: z.string().trim().min(2, "Add the owner name.").max(80),
  ownerTitle: z.string().trim().min(2, "Add the owner title.").max(80),
  ownerQuote: z.string().trim().min(3, "Add the owner quote.").max(300),
  ownerPhoto: z.array(z.string()).max(1),
  seoTitle: z.string().trim().max(70).optional(),
  seoDescription: z.string().trim().max(180).optional(),
});

type FormValues = z.infer<typeof formSchema>;

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="card p-5 sm:p-6">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-ink">{title}</h2>
        <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
          {description}
        </p>
      </div>
      {children}
    </section>
  );
}

export default function SettingsForm({
  initial,
}: {
  initial: {
    whatsapp: string;
    phone: string;
    email: string;
    address: string;
    hours: string;
    facebook: string;
    instagram: string;
    youtube: string;
    mapUrl: string;
    heroTitle: string;
    heroSubline: string;
    heroImage: string;
    ownerName: string;
    ownerTitle: string;
    ownerQuote: string;
    ownerPhoto: string;
    seoTitle: string;
    seoDescription: string;
  };
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ...initial,
      heroImage: initial.heroImage ? [initial.heroImage] : [],
      ownerPhoto: initial.ownerPhoto ? [initial.ownerPhoto] : [],
    },
  });

  function onSubmit(values: FormValues) {
    setError(null);
    startTransition(async () => {
      try {
        const result = await saveSettings({
          ...values,
          heroImage: values.heroImage[0] ?? "",
          ownerPhoto: values.ownerPhoto[0] ?? "",
        });
        if (!result.ok) throw new Error(result.error);
        toast.success("Settings saved.");
        router.refresh();
        form.reset(values);
      } catch (caught) {
        const message =
          caught instanceof Error ? caught.message : "Could not save settings.";
        setError(message);
        toast.error(message);
      }
    });
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="max-w-5xl space-y-6"
      >
        <Section
          title="Contact details"
          description="Used in the header, footer, contact page and WhatsApp buttons."
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="whatsapp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>WhatsApp number</FormLabel>
                  <FormControl>
                    <Input placeholder="923001234567" {...field} />
                  </FormControl>
                  <FormDescription>
                    International format, no + or spaces.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl>
                    <Input placeholder="+92 300 1234567" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="hours"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Working hours</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem className="sm:col-span-2">
                  <FormLabel>Office address</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </Section>

        <Section
          title="Home hero"
          description="The first thing a visitor reads on the homepage."
        >
          <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
            <div className="grid gap-5">
              <FormField
                control={form.control}
                name="heroTitle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hero title</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="heroSubline"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hero subline</FormLabel>
                    <FormControl>
                      <Textarea rows={3} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="heroImage"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <ImageUploader
                      value={field.value}
                      onChange={field.onChange}
                      max={1}
                      label="Hero image"
                      hint="Optional · JPG, PNG or WebP"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </Section>

        <Section
          title="Owner"
          description="Shown in the owner card on the homepage and About page."
        >
          <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="ownerName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="ownerTitle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="ownerQuote"
                render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormLabel>Quote</FormLabel>
                    <FormControl>
                      <Textarea rows={3} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="ownerPhoto"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <ImageUploader
                      value={field.value}
                      onChange={field.onChange}
                      max={1}
                      label="Owner photo"
                      hint="Optional · JPG, PNG or WebP"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </Section>

        <Section
          title="Social and map"
          description="Leave a field empty to hide that link."
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="facebook"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Facebook URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://facebook.com/…" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="instagram"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Instagram URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://instagram.com/…" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="youtube"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>YouTube URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://youtube.com/…" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="mapUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Map URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://maps.google.com/…" {...field} />
                  </FormControl>
                  <FormDescription>
                    Optional. The address is used when this is empty.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </Section>

        <Section
          title="Search preview"
          description="Optional. Leave empty to use the homepage copy."
        >
          <div className="grid gap-5">
            <FormField
              control={form.control}
              name="seoTitle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>SEO title</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormDescription>Up to 70 characters.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="seoDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>SEO description</FormLabel>
                  <FormControl>
                    <Textarea rows={3} {...field} />
                  </FormControl>
                  <FormDescription>Up to 180 characters.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </Section>

        {error ? (
          <div
            role="alert"
            className="rounded-[10px] border border-danger/20 bg-danger/5 px-4 py-3 text-sm text-danger"
          >
            {error}
          </div>
        ) : null}

        <div className="flex items-center justify-between gap-3 border-t border-line pt-5">
          <p className="text-xs text-ink-muted">
            {form.formState.isDirty
              ? "You have unsaved changes."
              : "Everything is saved."}
          </p>
          <Button type="submit" disabled={pending}>
            {pending ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Save className="h-4 w-4" aria-hidden="true" />
            )}
            {pending ? "Saving…" : "Save settings"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
