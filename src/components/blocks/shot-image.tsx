import type { Shot } from "@/content/images";
import { MediaPlaceholder } from "./media-placeholder";

export function ShotImage({
  shot,
  label,
  sizes,
  className,
  priority,
}: {
  shot: Shot;
  label: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <MediaPlaceholder
      label={label}
      src={shot.src}
      alt={shot.alt}
      blurDataURL={shot.blurDataURL}
      width={shot.width}
      height={shot.height}
      sizes={sizes}
      priority={priority}
      className={className ?? "rounded-[8px]"}
    />
  );
}
