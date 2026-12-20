import Link from "next/link";
import { CONTACT, COPYRIGHT_YEAR, NAV, PLATFORMS, SITE, whatsappUrl } from "@/content/site";
import { Wordmark } from "./wordmark";

const linkCls =
  "inline-flex min-h-11 items-center text-ink-2 transition-colors duration-[120ms] hover:text-ink md:min-h-9";

export function SiteFooter() {
  const wa = whatsappUrl();
  return (
    <footer className="border-t border-line bg-surface-2">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-24">
        <div className="space-y-4 lg:col-span-4">
          <Wordmark />
          <p className="font-medium">{SITE.legalName}</p>
          <p className="text-ink-2">{SITE.location}</p>
          <p className="mono text-ink-2">{SITE.credentials}</p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <h2 className="mono mb-4 font-sans text-olive">Site</h2>
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkCls}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className={linkCls}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="mono mb-4 font-sans text-olive">Contact</h2>
          <ul>
            {CONTACT.email && (
              <li>
                <a href={`mailto:${CONTACT.email}`} className={`${linkCls} break-all`}>
                  {CONTACT.email}
                </a>
              </li>
            )}
            {CONTACT.phone && (
              <li>
                <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} data-event="phone_click" className={linkCls}>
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
                  className={linkCls}
                >
                  WhatsApp
                </a>
              </li>
            )}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h2 className="mono mb-4 font-sans text-olive">Working with</h2>
          <ul className="flex items-center gap-8 lg:flex-col lg:items-start lg:gap-4">
            {PLATFORMS.map((p) => (
              <li key={p.name}>
                {/* Plain <img>: SVG logos need no optimisation. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.logo}
                  alt={p.name}
                  width={Math.round((p.width * 20 * p.scale) / p.height)}
                  height={Math.round(20 * p.scale)}
                  decoding="async"
                  className="w-auto opacity-75 grayscale"
                  style={{ height: Math.round(20 * p.scale) }}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-site flex flex-col gap-2 py-6 text-small text-ink-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {COPYRIGHT_YEAR} {SITE.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6">
            <p>Some imagery is illustrative.</p>
            <Link href="/privacy" className="inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline">
              Privacy
            </Link>
          </div>
        </div>
        <p className="container-site pb-6 text-label leading-relaxed text-ink-2">
          3D fruit scans, resized and recoloured for this site: mango by{" "}
          <a className="underline underline-offset-2 hover:text-ink" href="https://sketchfab.com/3d-models/mango-free-download-2a818c5405d644ed9e700cd2c6ebd165">cglib.team</a>, orange by{" "}
          <a className="underline underline-offset-2 hover:text-ink" href="https://sketchfab.com/3d-models/mandarin-scan-63e3afa5aaf84935bb9245d94bb79c7d">Franco Pizzani</a>, bell pepper by{" "}
          <a className="underline underline-offset-2 hover:text-ink" href="https://sketchfab.com/3d-models/red-bell-pepper-7dceb5e3fa574027b6b8c6ffff8c980c">Meerschaum Digital</a>, dragon fruit by{" "}
          <a className="underline underline-offset-2 hover:text-ink" href="https://sketchfab.com/3d-models/dragon-fruit-dcb4f2a93635420084d3e351768759ab">Terrie Simmons-Ehrhardt</a>, under{" "}
          <a className="underline underline-offset-2 hover:text-ink" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Apple and pomegranate from{" "}
          <a className="underline underline-offset-2 hover:text-ink" href="https://polyhaven.com">Poly Haven</a> (CC0).
        </p>
      </div>
    </footer>
  );
}
