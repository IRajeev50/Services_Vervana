import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AUDIENCES } from "@/content/site";

export function AudienceTiles() {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {AUDIENCES.map((a) => (
        <li key={a.title} className="card card-hover flex flex-col p-6 md:p-8">
          <h3>{a.title}</h3>
          <p className="mt-3 text-muted">{a.body}</p>
          <Link
            href={a.href}
            className="text-link mt-auto inline-flex min-h-11 items-center gap-1 pt-6"
            aria-label={`Talk to us: ${a.title}`}
          >
            Talk to us <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
