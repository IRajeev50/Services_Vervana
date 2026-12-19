"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { NAV, PRIMARY_CTA } from "@/content/site";
import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";
import { Wordmark } from "./wordmark";
import { cn } from "@/lib/utils";

// The dialog code loads only when the menu is first opened.
const MobileMenu = dynamic(() => import("./mobile-menu").then((m) => m.MobileMenu), { ssr: false });

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuLoaded, setMenuLoaded] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const menuButton = React.useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-200",
        scrolled ? "border-line bg-bg" : "border-transparent bg-transparent",
      )}
    >
      <div className="container-site flex h-[64px] items-center justify-between gap-6 lg:h-[76px]">
        <Wordmark />

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center whitespace-nowrap px-3 text-[0.9375rem] text-ink-2 transition-colors duration-[120ms] hover:text-ink",
                    isActive(item.href) && "text-ink underline decoration-rust decoration-2 underline-offset-[10px]",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Hidden on /contact so the form's button is the one primary button in view. */}
        <div className={cn("hidden", pathname !== "/contact" && "xl:block")}>
          <Button asChild size="sm">
            <Link href={PRIMARY_CTA.href} data-event="cta_click" data-location="header" data-label={PRIMARY_CTA.label}>
              {PRIMARY_CTA.label}
            </Link>
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="xl:hidden"
          ref={menuButton}
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          onClick={() => {
            setMenuLoaded(true);
            setMenuOpen(true);
          }}
        >
          <Menu aria-hidden="true" className="size-6!" />
        </Button>
        {menuLoaded && (
          <MobileMenu
            open={menuOpen}
            onOpenChange={setMenuOpen}
            isActive={isActive}
            onClosed={() => menuButton.current?.focus()}
          />
        )}
      </div>
    </header>
  );
}
