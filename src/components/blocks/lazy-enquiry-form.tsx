"use client";

import * as React from "react";
import dynamic from "next/dynamic";

const EnquiryForm = dynamic(() => import("./enquiry-form").then((m) => m.EnquiryForm), {
  ssr: false,
  loading: () => <FormSkeleton />,
});

function FormSkeleton() {
  return <div aria-hidden="true" className="min-h-[760px] rounded-[var(--radius)] border border-dashed border-line" />;
}

/**
 * Loads the form code only when the visitor scrolls near it (or focuses into it),
 * so the home page's first load stays light.
 */
export function LazyEnquiryForm({ idPrefix }: { idPrefix?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || show) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setShow(true);
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [show]);

  return <div ref={ref}>{show ? <EnquiryForm idPrefix={idPrefix} /> : <FormSkeleton />}</div>;
}
