"use client";

import Link from "next/link";
import { NAV, PRIMARY_CTA } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";

export function MobileMenu({
  open,
  onOpenChange,
  isActive,
  onClosed,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  isActive: (href: string) => boolean;
  onClosed: () => void;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          onClosed();
        }}
      >
        <SheetTitle className="font-display text-2xl text-forest">Menu</SheetTitle>
        <SheetDescription className="sr-only">Site navigation</SheetDescription>
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.href}>
                <SheetClose asChild>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="flex min-h-12 items-center border-b border-line text-lg font-medium text-ink aria-[current=page]:text-forest"
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
        <SheetClose asChild>
          <Button asChild size="lg" className="mt-2">
            <Link href={PRIMARY_CTA.href} data-event="cta_click" data-location="mobile_menu" data-label={PRIMARY_CTA.label}>
              {PRIMARY_CTA.label}
            </Link>
          </Button>
        </SheetClose>
      </SheetContent>
    </Sheet>
  );
}
