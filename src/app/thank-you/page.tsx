import Link from "next/link";
import type { Metadata } from "next";
import { whatsappUrl } from "@/content/site";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: { absolute: "Thank you — Vervana" },
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  const wa = whatsappUrl();
  return (
    <section className="section">
      <div className="container-site hero-stagger">
        <p className="eyebrow mb-4">Enquiry received</p>
        <h1 className="max-w-[18ch] text-forest">Thank you. We have your enquiry.</h1>
        <p className="prose-width mt-6 text-lg text-ink/85">
          We reply within one working day. If it is urgent, message us on WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {wa && (
            <Button asChild size="lg">
              <a href={wa} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" data-location="thank_you">
                Message us on WhatsApp
              </a>
            </Button>
          )}
          <Button asChild size="lg" variant={wa ? "secondary" : "primary"}>
            <Link href="/">Back to home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
