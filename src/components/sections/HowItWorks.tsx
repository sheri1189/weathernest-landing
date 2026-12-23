"use client";

import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "../Reveal";

const STEPS = [
  { title: "Allow your location", text: "Weathernest uses it to fetch the forecast for where you are. You can search for a city instead." },
  { title: "Watch the scene", text: "Sky, rain, snow and light change to match the weather, and your companion dresses to suit it." },
  { title: "Play the next 12 hours", text: "The timeline runs by itself. Drag the slider to jump to the hour you care about." },
  { title: "Head out prepared", text: "A one line summary tells you what to do, such as taking an umbrella or bundling up." },
];

export function HowItWorks() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });

  return (
    <section id="how" className="py-28">
      <div className="shell grid gap-14 lg:grid-cols-[2fr_3fr]">
        <div>
          <Reveal className="lg:sticky lg:top-32">
            <h2 className="h-section">How it works</h2>
            <p className="mt-5 max-w-sm text-lg text-mist">From opening the app to knowing what to wear, in four steps.</p>
          </Reveal>
        </div>
        <ol ref={ref} className="relative">
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-6 w-px bg-cream/12" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: scrollYProgress }}
            className="absolute top-2 bottom-2 left-6 w-px origin-top bg-gradient-to-b from-sun via-rose to-sky"
          />
          {STEPS.map((step, index) => (
            <li key={step.title} className="relative pb-14 pl-20 last:pb-0">
              <span aria-hidden="true" className="absolute top-0 left-0 grid h-12 w-12 place-items-center rounded-full border border-cream/20 bg-raised font-display text-xl text-sun">
                {index + 1}
              </span>
              <Reveal>
                <h3 className="pt-2 text-2xl sm:text-3xl">{step.title}</h3>
                <p className="mt-3 max-w-md text-lg text-mist">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
