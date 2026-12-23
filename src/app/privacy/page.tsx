import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Weathernest handles your location and the data kept on your phone.",
  alternates: { canonical: "/privacy" },
};

const SECTIONS = [
  {
    title: "Location",
    text: "Weathernest uses your location only to fetch the weather for where you are. To get that forecast, the app sends your coordinates, or the city you search for, to a weather data service.",
  },
  {
    title: "What stays on your phone",
    text: "Your saved cities, recent searches, unit settings and the last forecast are stored on your device so the app can open quickly and work offline. Uninstalling the app or clearing its storage removes them.",
  },
  {
    title: "Your choices",
    text: "You can refuse the location permission and search for a city instead. You can also remove the permission at any time in your Android settings under Apps, Weathernest, Permissions.",
  },
  {
    title: "This website",
    text: "This website has no accounts or forms, sets no cookies of its own and runs no analytics. The company that hosts it may keep standard server logs, such as IP address and request time.",
  },
  {
    title: "Changes",
    text: "If the way Weathernest handles data changes, this page will be updated to say so.",
  },
];

export default function Privacy() {
  return (
    <article className="shell max-w-3xl pt-36 pb-28">
      <h1 className="text-5xl sm:text-6xl">Privacy</h1>
      <p className="mt-5 text-lg text-mist">Last updated December 2026.</p>
      {SECTIONS.map((section) => (
        <section key={section.title} className="mt-12">
          <h2 className="text-3xl">{section.title}</h2>
          <p className="mt-3 max-w-2xl text-mist">{section.text}</p>
        </section>
      ))}
    </article>
  );
}
