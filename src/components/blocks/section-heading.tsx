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
    <Reveal className={cn("mb-10 md:mb-14", className)}>
      {eyebrow && (
        <p className={cn("eyebrow mb-3", tone === "dark" && "text-cream/80")}>{eyebrow}</p>
      )}
      <Tag id={id} className={cn("max-w-[22ch]", tone === "dark" ? "text-cream" : "text-forest")}>
        {title}
      </Tag>
      {intro && (
        <div className={cn("prose-width mt-5", tone === "dark" ? "text-cream/85" : "text-muted")}>
          {intro}
        </div>
      )}
    </Reveal>
  );
}
