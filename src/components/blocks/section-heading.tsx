import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  className,
  tone = "light",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
  id?: string;
  className?: string;
  tone?: "light" | "dark";
  as?: "h2" | "h3";
}) {
  return (
    <Reveal className={cn("mb-12 md:mb-16", className)}>
      {eyebrow && (
        <p className={cn("eyebrow mb-4", tone === "dark" && "text-night-olive")}>{eyebrow}</p>
      )}
      <Tag id={id} className={cn("max-w-[20ch]", tone === "dark" ? "text-night-ink" : "text-ink")}>
        {title}
      </Tag>
      {intro && (
        <div className={cn("prose-width mt-6", tone === "dark" ? "text-night-ink-2" : "text-ink-2")}>
          {intro}
        </div>
      )}
    </Reveal>
  );
}
