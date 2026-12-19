import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Photo slot. With `src`, renders next/image (AVIF/WebP, lazy unless priority).
 * Without it, a neutral surface block with a small label (TODO: photo).
 */
export function MediaPlaceholder({
  label,
  src,
  alt = "",
  width = 800,
  height = 600,
  priority = false,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  className,
  imgClassName,
  quality = 72,
  blurDataURL,
}: {
  label: string;
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  quality?: number;
  blurDataURL?: string;
}) {
  return (
    <div
      className={cn("relative overflow-hidden bg-surface-2", className)}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          quality={quality}
          placeholder={blurDataURL ? "blur" : "empty"}
          blurDataURL={blurDataURL}
          sizes={sizes}
          className={cn("h-full w-full object-cover", imgClassName)}
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 flex items-end p-4">
          <span className="mono rounded-full border border-line bg-surface px-3 py-1 text-ink-2">{label}</span>
        </div>
      )}
    </div>
  );
}
