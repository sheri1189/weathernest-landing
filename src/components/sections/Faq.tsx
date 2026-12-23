"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { Reveal } from "../Reveal";

const QUESTIONS = [
  { q: "Which phones does it work on?", a: "Weathernest is an Android app. There is no iPhone version." },
  { q: "Why do I have to allow unknown apps?", a: "Android asks this for any app installed from a file. You grant it to the browser you downloaded with, and you can turn it off once the app is installed." },
  { q: "Android showed a safety warning. What should I do?", a: "Android or Play Protect may warn about apps installed outside an app store. Continue only if you downloaded the file from this website." },
  { q: "Why does it ask for my location?", a: "Your location is used only to fetch the weather for where you are. If you prefer not to share it, search for a city instead." },
  { q: "Does it work without internet?", a: "You can open your last saved forecast offline. You need a connection to get new data." },
  { q: "Can I change the units?", a: "Yes. Settings offers °C or °F, mm, cm or inches, km/h, mph or m/s, and 12 or 24 hour time." },
  { q: "The animation is too much for me. Can I calm it down?", a: "Turn on Reduce effects in Settings. It freezes the scene and removes rain, snow and lightning flashes." },
  { q: "How do I update the app?", a: "Download the newest APK from this page and install it over the version you have." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-28">
      <div className="shell grid gap-12 lg:grid-cols-[2fr_3fr]">
        <Reveal>
          <h2 className="h-section">Before you install</h2>
        </Reveal>
        <div>
          {QUESTIONS.map((item, index) => {
            const expanded = open === index;
            return (
              <div key={item.q} className="border-b border-cream/15">
                <h3 className="!font-sans text-lg !leading-snug font-semibold !tracking-normal">
                  <button
                    type="button"
                    id={`faq-q-${index}`}
                    aria-expanded={expanded}
                    aria-controls={`faq-a-${index}`}
                    onClick={() => setOpen(expanded ? null : index)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    {item.q}
                    <Plus className={`h-5 w-5 shrink-0 text-sun transition-transform ${expanded ? "rotate-45" : ""}`} aria-hidden="true" />
                  </button>
                </h3>
                <div id={`faq-a-${index}`} role="region" aria-labelledby={`faq-q-${index}`}>
                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <p className="max-w-xl pb-6 text-mist">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
