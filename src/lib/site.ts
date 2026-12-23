export const APK_URL = process.env.NEXT_PUBLIC_APK_URL || "https://expo.dev/accounts/itsme.shaharyar/projects/weathernest/builds/3baf537b-7237-47b7-97ca-1df74e86de94";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const SITE_NAME = "Weathernest";

export const SITE_DESCRIPTION =
  "Weathernest is an Android weather app that shows your local forecast as a living scene, with a companion who dresses for the day.";

export const NAV_LINKS = [
  { href: "/#how", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#screens", label: "Screenshots" },
  { href: "/#install", label: "Install" },
  { href: "/#faq", label: "FAQ" },
];
