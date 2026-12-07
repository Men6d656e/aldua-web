"use client";

import { useCallback, useState } from "react";
import { Expand } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

type GalleryImage = {
  url: string;
  alt?: string | null;
};

type PropertyGalleryProps = {
  images: GalleryImage[];
  title: string;
};

export default function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [open, setOpen] = useState(false);
  const [startIndex, setStartIndex] = useState(0);
  const [current, setCurrent] = useState(0);
  const [api, setApi] = useState<CarouselApi>();

  const openAt = (index: number) => {
    setStartIndex(index);
    setCurrent(index);
    setOpen(true);
  };

  const handleApi = useCallback((carouselApi: CarouselApi) => {
    if (!carouselApi) return;

    setApi(carouselApi);

    const sync = () => setCurrent(carouselApi.selectedScrollSnap());
    sync();
    carouselApi.on("select", sync);
    carouselApi.on("reInit", sync);
  }, []);

  const cover = images[0];

  return (
    <>
      <div className="overflow-hidden rounded-[14px] border border-line bg-brand-soft">
        {cover ? (
          <button
            type="button"
            onClick={() => openAt(0)}
            className="group relative block w-full cursor-zoom-in"
            aria-label={`Open photo 1 of ${images.length} in full screen`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cover.url}
              alt={cover.alt || title}
              className="aspect-[4/3] w-full object-cover"
            />
            <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              View full screen
            </span>
          </button>
        ) : (
          <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2">
            <span className="font-display text-6xl font-semibold text-brand/30">A</span>
            <span className="text-sm font-medium text-brand/70">
              ALDUA Properties
            </span>
          </div>
        )}
      </div>

      {images.length > 1 ? (
        <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar">
          {images.map((image, index) => (
            <button
              key={`${image.url}-${index}`}
              type="button"
              onClick={() => openAt(index)}
              className="shrink-0 cursor-zoom-in rounded-[8px] border border-line transition-colors hover:border-brand/50"
              aria-label={`Open photo ${index + 1} of ${images.length} in full screen`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.url}
                alt={image.alt || `${title} photo ${index + 1}`}
                className="h-16 w-20 rounded-[8px] object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[min(1100px,calc(100vw-2rem))] gap-3 p-3 sm:max-w-[min(1100px,calc(100vw-2rem))]">
          <DialogTitle className="sr-only">{title} — photo gallery</DialogTitle>
          <DialogDescription className="sr-only">
            Use the arrows or the arrow keys to move between photos.
          </DialogDescription>

          <Carousel
            key={startIndex}
            opts={{ startIndex, loop: images.length > 2 }}
            setApi={handleApi}
            className="w-full"
          >
            <CarouselContent>
              {images.map((image, index) => (
                <CarouselItem key={`${image.url}-${index}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image.url}
                    alt={image.alt || `${title} photo ${index + 1}`}
                    className="max-h-[75vh] w-full rounded-lg bg-black/5 object-contain"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            {images.length > 1 ? (
              <>
                <CarouselPrevious className="left-2 z-10 border-0 bg-background/90 shadow-sm" />
                <CarouselNext className="right-2 z-10 border-0 bg-background/90 shadow-sm" />
              </>
            ) : null}
          </Carousel>

          <div className="flex items-center justify-between gap-3 px-1">
            <p className="text-xs font-medium text-ink-muted">
              {current + 1} / {images.length}
            </p>
            {images.length > 1 ? (
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
                {images.map((image, index) => (
                  <button
                    key={`${image.url}-dot-${index}`}
                    type="button"
                    onClick={() => api?.scrollTo(index)}
                    className={
                      index === current
                        ? "shrink-0 rounded-[6px] border-2 border-brand"
                        : "shrink-0 rounded-[6px] border-2 border-transparent opacity-60 transition-opacity hover:opacity-100"
                    }
                    aria-label={`Go to photo ${index + 1}`}
                    aria-current={index === current ? "true" : undefined}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image.url}
                      alt=""
                      className="h-10 w-14 rounded-[4px] object-cover"
                    />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <Button variant="outline" size="sm" className="justify-self-end" onClick={() => setOpen(false)}>
            Close
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
