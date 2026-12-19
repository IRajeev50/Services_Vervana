import { MediaPlaceholder } from "./media-placeholder";

/** Step-1 stand-in; replaced by the 3D hero with a static poster. */
export function HeroVisual() {
  return (
    <MediaPlaceholder
      label="Hero"
      width={1600}
      height={1200}
      priority
      sizes="(min-width: 1024px) 50vw, 100vw"
      className="rounded-[8px]"
    />
  );
}
