"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { DownloadButton } from "./DownloadButton";
import { NAV_LINKS } from "@/lib/site";

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 pt-3">
      <nav aria-label="Main" className="shell glass !rounded-3xl !bg-night/65 px-3 py-2 sm:px-4">
        <div className="flex items-center justify-between gap-2">
          <Link href="/" aria-label="Weathernest home" className="shrink-0 max-[420px]:[&>span>span]:sr-only">
            <Logo />
          </Link>
          <ul className="hidden items-center gap-7 text-sm lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-mist transition-colors hover:text-cream">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1">
            <DownloadButton size="sm" />
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <ul id="mobile-menu" className="grid gap-1 pt-3 pb-1 lg:hidden">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="block rounded-xl px-3 py-3 hover:bg-cream/10" onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
