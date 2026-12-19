import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-site">
        <p className="eyebrow mb-4">404</p>
        <h1 className="max-w-[18ch] text-forest">This page isn&apos;t on the indent.</h1>
        <p className="prose-width mt-6 text-lg text-ink/85">
          The page you were looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/">Back to home</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="/supply">See what we supply</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
