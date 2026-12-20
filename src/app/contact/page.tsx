import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { CONTACT, whatsappUrl } from "@/content/site";
import { PageHero } from "@/components/blocks/page-hero";
import { EnquiryForm } from "@/components/blocks/enquiry-form";
import { WhatsAppIcon } from "@/components/layout/whatsapp-button";

export const metadata = pageMetadata({
  title: "Start a Supply Conversation — Vervana",
  description:
    "Tell us what you buy, where you deliver and how often. Vervana replies to every supply enquiry within one working day.",
  path: "/contact",
});

export default function ContactPage() {
  const wa = whatsappUrl();
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start a supply conversation."
        intro="Tell us what you buy, where you deliver and how often. We reply within one working day."
      />
      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="sr-only">Enquiry form</h2>
            <EnquiryForm idPrefix="contact" />
          </div>
          <aside className="lg:col-span-4" aria-labelledby="direct-title">
            <div className="card space-y-5 p-6 lg:sticky lg:top-24">
              <h2 id="direct-title" className="text-h3 text-ink">
                Prefer to talk directly?
              </h2>
              {wa && (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="whatsapp_click"
                  data-location="contact_sidebar"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[4px] bg-olive-deep px-5 font-medium text-bg hover:bg-[color-mix(in_srgb,var(--olive-deep),black_8%)]"
                >
                  <WhatsAppIcon className="size-5" />
                  Message us on WhatsApp
                </a>
              )}
              <ul className="space-y-3 text-small">
                {CONTACT.email && (
                  <li className="flex items-start gap-3">
                    <Mail aria-hidden="true" className="mt-1 size-4 shrink-0 text-olive" />
                    <a href={`mailto:${CONTACT.email}`} className="text-link inline-flex min-h-11 items-center break-all">
                      {CONTACT.email}
                    </a>
                  </li>
                )}
                {CONTACT.phone && (
                  <li className="flex items-start gap-3">
                    <Phone aria-hidden="true" className="mt-1 size-4 shrink-0 text-olive" />
                    <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="text-link">
                      {CONTACT.phone}
                    </a>
                  </li>
                )}
                <li className="flex items-start gap-3">
                  <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-olive" />
                  <span>{CONTACT.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock aria-hidden="true" className="mt-1 size-4 shrink-0 text-olive" />
                  <span>{CONTACT.responseTime}</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
