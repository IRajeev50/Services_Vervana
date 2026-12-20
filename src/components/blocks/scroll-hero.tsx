"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, useMotionValueEvent, useScroll } from "motion/react";
import * as m from "motion/react-m";
import { Button } from "@/components/ui/button";
import { CATEGORIES } from "@/content/supply";
import type { RingScene } from "./produce-ring-3d";

const POSTER = "/images/hero/produce-ring-dragon-drops.webp";
const STAGES = CATEGORIES.length; // one per fruit on the ring

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Home hero as a pinned scroll story.
 * First screen: headline, lede, action, and the produce ring (still image first).
 * With WebGL and motion allowed, the ring goes live after first paint.
 * ≥768px: the section pins and each scroll step turns the next category's fruit
 * to the front and names it.
 * Phones: no pinning (it fights touch scrolling); the ring turns slowly on its own.
 * Reduced motion, data saver or no WebGL: the still image, which floats gently.
 */
export function ScrollHero() {
  const section = React.useRef<HTMLElement>(null);
  const stage3d = React.useRef<HTMLDivElement>(null);
  const ring = React.useRef<RingScene | null>(null);
  const [live, setLive] = React.useState(false);
  const [wide, setWide] = React.useState(false); // ≥768px: the pinned scroll story
  const [idx, setIdx] = React.useState(0); // 0 = intro, 1..STAGES = categories
  const story = live && wide;

  React.useEffect(() => {
    const el = stage3d.current;
    if (!el) return;
    const isWide = window.matchMedia("(min-width: 768px)").matches;
    setWide(isWide);
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const saveData = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection?.saveData;
    if (reduce || saveData || !webglAvailable()) return;

    let cancelled = false;
    const still = new URLSearchParams(window.location.search).has("still");
    const start = () => {
      import("./produce-ring-3d")
        .then(({ mountRing }) => {
          if (cancelled || !stage3d.current) return;
          // The poster stays up until every scanned fruit has loaded.
          ring.current = mountRing(stage3d.current, {
            still,
            auto: !isWide,
            onReady: () => requestAnimationFrame(() => setLive(true)),
          });
        })
        .catch(() => {
          /* keep the poster */
        });
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
    };
    const id = w.requestIdleCallback
      ? w.requestIdleCallback(start, { timeout: 2500 })
      : window.setTimeout(start, 1200);
    return () => {
      cancelled = true;
      if (!w.requestIdleCallback) window.clearTimeout(id);
      ring.current?.dispose();
      ring.current = null;
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!story) return;
    const s = Math.max(0, Math.min(STAGES - 1, p * (STAGES + 1) - 1)); // 0..STAGES-1 across the category steps
    ring.current?.setProgress(s / (STAGES - 1));
    const next = p < 1 / (STAGES + 1) ? 0 : 1 + Math.round(s);
    setIdx((cur) => (cur === next ? cur : next));
  });

  const cat = idx > 0 ? CATEGORIES[idx - 1] : undefined;

  return (
    <section
      ref={section}
      aria-labelledby="hero-title"
      className="relative"
      style={story ? { height: `${100 + STAGES * 70}svh` } : undefined}
    >
      <div
        className={
          story
            ? "sticky top-[var(--header-h)] h-[calc(100svh-var(--header-h))] overflow-hidden"
            : "relative md:h-[calc(100svh-var(--header-h))] md:min-h-[600px]"
        }
      >
        <div className="container-site relative grid h-full items-center gap-8 pb-10 pt-10 md:grid-cols-12 md:pb-12 md:pt-0">
          {/* Text column */}
          <div className="relative z-10 md:col-span-6 lg:col-span-5">
            <m.div
              className="hero-stagger"
              initial={false}
              animate={
                idx === 0 ? { opacity: 1, y: 0 } : { opacity: 0, y: -24 }
              }
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              inert={idx !== 0}
            >
              <p className="eyebrow mb-6">Fresh produce supply · Delhi NCR</p>
              <h1 id="hero-title" className="max-w-[14ch] text-[clamp(2.75rem,5vw,4.75rem)] text-ink md:[@media(max-height:820px)]:text-[clamp(2.5rem,4vw,3.75rem)]">
                Farm gate to your dock. Right time, right place.
              </h1>
              <p className="prose-width mt-6 text-ink-2 lg:text-lead">
                Vervana supplies fresh fruits and vegetables to quick-commerce platforms and institutional
                kitchens across Delhi NCR, Varanasi and Lucknow. We source to your regular demand, hold
                quality inventory to your norms, and deliver as per your SOPs.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button asChild size="lg">
                  <Link
                    href="/contact"
                    data-event="cta_click"
                    data-location="hero"
                    data-label="Start a supply conversation"
                  >
                    Start a supply conversation
                  </Link>
                </Button>
                <Link
                  href="/how-we-work"
                  data-event="cta_click"
                  data-location="hero"
                  data-label="See how we work"
                  className="text-link inline-flex min-h-11 items-center gap-1.5"
                >
                  See how we work{" "}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </m.div>
            <div className="pointer-events-none absolute inset-0 flex items-center">
              <AnimatePresence initial={false}>
                {cat && (
                  <m.div
                    key={cat.id}
                    className="pointer-events-auto absolute inset-x-0"
                    initial={{ opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -32 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="mono tabular text-olive">
                      {String(idx).padStart(2, "0")} /{" "}
                      {String(STAGES).padStart(2, "0")} · {cat.skus.length} SKUs
                    </p>
                    <p className="mt-4 font-display text-[clamp(2.75rem,5.4vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.03em] text-ink">
                      {cat.name}
                    </p>
                    <ul
                      className="mt-8 flex max-w-[34rem] flex-wrap gap-2"
                      aria-label={`${cat.name} SKUs`}
                    >
                      {cat.skus.map((s) => (
                        <li
                          key={s}
                          className="rounded-full border border-line-strong px-3 py-1 text-small text-ink"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/supply#${cat.id}`}
                      className="text-link mt-8 inline-flex min-h-11 items-center gap-1.5"
                    >
                      Grades and packs{" "}
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Ring column */}
          {/* Phones: the whole ring in a 4:3 box (the poster is square, so cover cropped the fruit). */}
          <div className="hero-media relative -mx-6 aspect-[4/3] sm:mx-0 md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[50%] lg:w-[52%] xl:w-[54%]">
            <Image
              src={POSTER}
              alt="Six fruits in a ring: an apple, a mango, an orange, a dragon fruit with water drops, a red bell pepper and a pomegranate"
              fill
              priority
              fetchPriority="high"
              quality={80}
              sizes="(min-width: 768px) 50vw, 100vw"
              className={`hero-float object-contain transition-opacity duration-[480ms] ${live ? "opacity-0" : "opacity-100"}`}
            />
            <div
              ref={stage3d}
              className={`absolute inset-0 transition-opacity duration-[480ms] ${live ? "opacity-100" : "opacity-0"}`}
            />
          </div>
        </div>

        {story && (
          <ol
            aria-hidden="true"
            className="container-site absolute inset-x-0 bottom-5 flex gap-2"
          >
            {CATEGORIES.map((c, i) => (
              <li
                key={c.id}
                className={`h-[3px] flex-1 rounded-full transition-colors duration-[240ms] ${idx - 1 >= i ? "bg-ink" : "bg-line-strong"}`}
              />
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
