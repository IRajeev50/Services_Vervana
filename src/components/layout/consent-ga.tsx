"use client";

import * as React from "react";
import Script from "next/script";
import { Button } from "@/components/ui/button";

const KEY = "vv-analytics-consent";

/**
 * GA4, loaded only after the visitor accepts. Rendered only when
 * NEXT_PUBLIC_GA_ID is set (see layout.tsx). Without it the site loads no
 * analytics at all and shows no banner.
 */
export function ConsentGA({ gaId }: { gaId: string }) {
  const [consent, setConsent] = React.useState<"granted" | "denied" | null | undefined>(undefined);

  React.useEffect(() => {
    const v = window.localStorage.getItem(KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from storage after mount
    setConsent(v === "granted" || v === "denied" ? v : null);
  }, []);

  const choose = (v: "granted" | "denied") => {
    window.localStorage.setItem(KEY, v);
    setConsent(v);
  };

  return (
    <>
      {consent === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      )}
      {consent === null && (
        <div
          role="region"
          aria-label="Analytics consent"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-[16px] border border-line bg-cream p-5 shadow-[var(--shadow-card)]"
        >
          <p className="text-sm">
            We use Google Analytics cookies to understand which pages are useful. Is that okay?
          </p>
          <div className="mt-4 flex gap-3">
            <Button size="sm" variant="secondary" onClick={() => choose("granted")}>
              Accept
            </Button>
            <Button size="sm" variant="ghost" onClick={() => choose("denied")}>
              Decline
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
