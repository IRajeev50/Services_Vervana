import Link from "next/link";
import { CONTACT, COPYRIGHT_YEAR, NAV, PLATFORMS, SITE, whatsappUrl } from "@/content/site";
import { Wordmark } from "./wordmark";

export function SiteFooter() {
  const wa = whatsappUrl();
  return (
    <footer className="bg-forest text-cream">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div className="space-y-3">
          <Wordmark tone="cream" />
          <p className="font-semibold">{SITE.legalName}</p>
          <p className="text-cream/85">{SITE.location}</p>
          <p className="text-sm text-cream/85">{SITE.credentials}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-3 font-sans text-sm font-semibold uppercase tracking-[0.12em] text-cream/80">
            Site
          </h2>
          <ul className="space-y-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center hover:underline md:min-h-9">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="inline-flex min-h-11 items-center hover:underline md:min-h-9">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="mb-3 font-sans text-sm font-semibold uppercase tracking-[0.12em] text-cream/80">
            Contact
          </h2>
          <ul className="space-y-1">
            {CONTACT.email && (
              <li>
                <a href={`mailto:${CONTACT.email}`} className="inline-flex min-h-11 items-center break-all hover:underline md:min-h-9">
                  {CONTACT.email}
                </a>
              </li>
            )}
            {CONTACT.phone && (
              <li>
                <a
                  href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                  data-event="phone_click"
                  className="inline-flex min-h-11 items-center hover:underline md:min-h-9"
                >
                  {CONTACT.phone}
                </a>
              </li>
            )}
            {wa && (
              <li>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="whatsapp_click"
                  data-location="footer"
                  className="inline-flex min-h-11 items-center hover:underline md:min-h-9"
                >
                  WhatsApp
                </a>
              </li>
            )}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 font-sans text-sm font-semibold uppercase tracking-[0.12em] text-cream/80">
            Working with
          </h2>
          <ul className="flex items-center gap-8">
            {PLATFORMS.map((p) => (
              <li key={p.name}>
                {/* Plain <img>: SVG logos need no optimisation, and this keeps next/image JS off pages without photos. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.logo}
                  alt={p.name}
                  width={Math.round((p.width * 20) / p.height)}
                  height={20}
                  className="h-5 w-auto brightness-0 invert"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="container-site flex flex-col gap-2 py-6 text-sm text-cream/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {COPYRIGHT_YEAR} {SITE.legalName}. All rights reserved.
          </p>
          <Link href="/privacy" className="inline-flex min-h-11 items-center hover:underline sm:min-h-0">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
