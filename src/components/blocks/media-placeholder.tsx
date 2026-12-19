import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Neutral sand block used until client photos arrive.
 * TODO: client photo — pass `src` (e.g. "/images/hero-produce.jpg") and `alt` to show the real image.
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
}) {
  return (
    <div
      className={cn("relative overflow-hidden bg-sand", className)}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes}
          className={cn("h-full w-full object-cover", imgClassName)}
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 flex items-end p-4">
          <span className="rounded-full border border-line bg-cream/80 px-3 py-1 text-xs font-medium text-muted">
            {label} · placeholder
          </span>
        </div>
      )}
    </div>
  );
}
