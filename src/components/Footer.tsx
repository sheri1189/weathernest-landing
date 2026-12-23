import Link from "next/link";
import { Logo } from "./Logo";
import { NAV_LINKS } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-cream/10 py-14">
      <div className="shell flex flex-col gap-10 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-mist">Local weather as a living scene, on your Android phone.</p>
        </div>
        <ul className="grid grid-cols-2 gap-x-16 gap-y-3 text-mist">
          {[...NAV_LINKS, { href: "/privacy", label: "Privacy" }].map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="transition-colors hover:text-cream">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <p className="shell mt-12 text-sm text-mist">© {new Date().getFullYear()} Weathernest</p>
    </footer>
  );
}
