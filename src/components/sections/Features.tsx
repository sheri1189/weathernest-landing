import { CalendarDays, Gauge, MapPin, Shirt, SlidersHorizontal, WifiOff } from "lucide-react";
import { Phone } from "../Phone";
import { Reveal } from "../Reveal";
import { SCREENS, type Screen } from "@/lib/screens";

const ROWS: { icon: typeof Shirt; title: string; text: string; points: string[]; screen: Screen; scroll: boolean; tint: string }[] = [
  {
    icon: Shirt,
    title: "A companion who dresses for the day",
    text: "One glance at your buddy tells you more than a row of numbers.",
    points: ["Umbrella when it rains", "Warm coat when it is cold", "Light clothes on mild, clear days", "Tap your buddy and feel a gentle buzz"],
    screen: SCREENS.rain,
    scroll: true,
    tint: "var(--color-sky)",
  },
  {
    icon: CalendarDays,
    title: "A full week at a glance",
    text: "Plan around the days ahead without opening anything else.",
    points: ["Daily low and high on one bar", "Rain chance for each day", "Weather icon for every day"],
    screen: SCREENS.week,
    scroll: false,
    tint: "var(--color-sun)",
  },
  {
    icon: Gauge,
    title: "Detail cards when you want the numbers",
    text: "Scroll down for the readings behind the scene.",
    points: ["Feels like, humidity and wind", "UV index and pressure", "Visibility and cloud cover", "Expected rain and snow"],
    screen: SCREENS.details,
    scroll: false,
    tint: "var(--color-rose)",
  },
  {
    icon: MapPin,
    title: "Any city, saved for later",
    text: "Check the weather where you are going, then switch back with one tap.",
    points: ["Search by city name", "Star the places you return to", "Swipe left to delete a city", "Go back to GPS at any time"],
    screen: SCREENS.search,
    scroll: false,
    tint: "var(--color-sky)",
  },
  {
    icon: SlidersHorizontal,
    title: "Your units, your pace",
    text: "Set the app up once and read it the way you think.",
    points: ["Celsius or Fahrenheit", "mm, cm or inches for rain and snow", "km/h, mph or m/s for wind", "12 or 24 hour time", "Reduce effects for a still, calm scene"],
    screen: SCREENS.settings,
    scroll: true,
    tint: "var(--color-sun)",
  },
];

export function Features() {
  return (
    <section id="features" className="py-28">
      <div className="shell">
        <Reveal>
          <h2 className="h-section max-w-2xl">Everything you check, in one calm screen</h2>
        </Reveal>
        <div className="mt-20 grid gap-28">
          {ROWS.map((row, index) => (
            <div key={row.title} className="grid items-center gap-12 md:grid-cols-2">
              <Reveal className={index % 2 ? "md:order-2" : ""}>
                <row.icon className="h-9 w-9" style={{ color: row.tint }} aria-hidden="true" />
                <h3 className="mt-5 text-3xl sm:text-4xl">{row.title}</h3>
                <p className="mt-4 max-w-md text-lg text-mist">{row.text}</p>
                <ul className="mt-7 max-w-md">
                  {row.points.map((point) => (
                    <li key={point} className="border-t border-cream/12 py-3">
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.1} className="relative flex justify-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-30"
                  style={{ background: `radial-gradient(closest-side, ${row.tint}, transparent)` }}
                />
                <Phone screen={row.screen} scroll={row.scroll} className="!w-[min(17rem,72vw)]" />
              </Reveal>
            </div>
          ))}
        </div>
        <Reveal className="glass mt-28 flex flex-col gap-5 p-8 sm:flex-row sm:items-center sm:p-10">
          <WifiOff className="h-10 w-10 shrink-0 text-sky" aria-hidden="true" />
          <div>
            <h3 className="text-2xl sm:text-3xl">No signal? Your last forecast is still there</h3>
            <p className="mt-2 text-mist">Weathernest keeps the most recent forecast on your phone, so you can open it offline.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
