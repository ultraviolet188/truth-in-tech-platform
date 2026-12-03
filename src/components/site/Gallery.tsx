import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "@/components/icons";
import { useState } from "react";
import { cn } from "@/lib/utils";

export type Photo = { src: string; alt: string; pos?: string };

/** Photo grid: first photo leads large, the rest tile beside it. Click opens a lightbox. */
export function Gallery({ photos, className }: { photos: Photo[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const n = photos.length;
  const go = (d: number) => setOpen((i) => (i === null ? i : (i + d + n) % n));

  return (
    <>
      <ul className={cn("grid grid-cols-2 gap-2 sm:grid-cols-4 sm:grid-rows-2 sm:gap-3", className)}>
        {photos.map((p, i) => (
          <li
            key={p.src}
            className={cn(
              i === 0 ? "col-span-2 row-span-2 aspect-[4/3]" : "aspect-square",
              n === 4 && i === 3 && "col-span-2 aspect-[2/1]",
              "sm:aspect-auto sm:min-h-0",
            )}
          >
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block h-full w-full overflow-hidden rounded-[12px] bg-lav ring-1 ring-inset ring-black/5"
              aria-label={`View photo: ${p.alt}`}
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className={cn("h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]", p.pos)}
              />
            </button>
          </li>
        ))}
      </ul>

      <Dialog.Root open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-10 focus:outline-none"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(1);
              if (e.key === "ArrowLeft") go(-1);
            }}
          >
            {open !== null && (
              <figure className="flex max-h-full max-w-5xl flex-col items-center">
                <Dialog.Title className="sr-only">{photos[open].alt}</Dialog.Title>
                <img src={photos[open].src} alt={photos[open].alt} className="max-h-[78vh] w-auto rounded-xl object-contain" />
                <figcaption className="mt-4 text-center text-[14px] text-white/80">
                  {photos[open].alt} <span className="ml-2 text-white/50 tabular">{open + 1} / {n}</span>
                </figcaption>
              </figure>
            )}
            <Dialog.Close className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Close">
              <X className="h-5 w-5" />
            </Dialog.Close>
            {n > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next photo" className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
