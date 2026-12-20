import Image from "next/image";
import type { Shot } from "@/content/images";
import { cn } from "@/lib/utils";

/**
 * Editorial photography. Two forms only (see DESIGN.md, Images):
 * - Plate: full-bleed, 4:5 on phones, 3:2 on tablets, 21:9 on desktop.
 * - Inset: inside the grid, fixed ratio (4:5 portrait or 3:2 landscape).
 * Every photo carries a mono caption. Captions describe the frame and say
 * "Illustrative" so no stock photo reads as Vervana's own.
 */
function Caption({ text, className }: { text?: string; className?: string }) {
  if (!text) return null;
  return (
    <figcaption className={cn("mono mt-3 flex gap-3 text-ink-2", className)}>
      <span className="text-olive">Illustrative</span>
      <span aria-hidden="true">·</span>
      <span>{text}</span>
    </figcaption>
  );
}

export function Plate({
  shot,
  caption,
  priority = false,
  className,
  position = "50% 50%",
}: {
  shot: Shot;
  caption?: string;
  priority?: boolean;
  className?: string;
  /** object-position, to keep the subject in frame across the three crops */
  position?: string;
}) {
  if (!shot.src) return null;
  return (
    <figure className={cn("w-full", className)}>
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-2 sm:aspect-[3/2] lg:aspect-[21/9]">
        <Image
          src={shot.src}
          alt={shot.alt}
          fill
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          quality={75}
          sizes="100vw"
          placeholder={shot.blurDataURL ? "blur" : "empty"}
          blurDataURL={shot.blurDataURL}
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </div>
      <div className="container-site">
        <Caption text={caption} />
      </div>
    </figure>
  );
}

export function Inset({
  shot,
  caption,
  ratio = "portrait",
  sizes = "(min-width: 1024px) 40vw, 100vw",
  priority = false,
  className,
}: {
  shot: Shot;
  caption?: string;
  ratio?: "portrait" | "landscape";
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  if (!shot.src) return null;
  return (
    <figure className={className}>
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-[8px] bg-surface-2",
          ratio === "portrait" ? "aspect-[4/5]" : "aspect-[3/2]",
        )}
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          fill
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          quality={75}
          sizes={sizes}
          placeholder={shot.blurDataURL ? "blur" : "empty"}
          blurDataURL={shot.blurDataURL}
          className="object-cover"
        />
      </div>
      <Caption text={caption} />
    </figure>
  );
}
