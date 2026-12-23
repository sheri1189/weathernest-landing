"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { CloudRain, Moon, Pause, Play, Sun, Sunset } from "lucide-react";
import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { useCalm } from "@/lib/useCalm";
import { Particles, type ParticleKind } from "../Particles";
import { Phone } from "../Phone";
import { SCREENS } from "@/lib/screens";

const MOODS: { id: string; label: string; icon: typeof Sun; particles: ParticleKind; screen: (typeof SCREENS)["clear"]; title: string; text: string }[] = [
  { id: "clear", label: "Clear", icon: Sun, particles: "motes", screen: SCREENS.clear, title: "Bright and easy", text: "Blue sky, moving water and a companion in a light shirt. You can leave the coat at home." },
  { id: "rain", label: "Rain", icon: CloudRain, particles: "rain", screen: SCREENS.rain, title: "Umbrella up", text: "Drops fall across the scene, ripples spread on the ground and your companion takes cover." },
  { id: "night", label: "Night", icon: Moon, particles: "stars", screen: SCREENS.night, title: "Quiet and cold", text: "The sky turns deep blue and the coat comes out, so an early start never catches you off guard." },
  { id: "sunset", label: "Sunset", icon: Sunset, particles: "embers", screen: SCREENS.sunset, title: "Golden hour", text: "Clouds glow pink as the day ends, with sunset and sunrise times a short scroll away." },
];

export function MoodSwitcher() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(ref, { amount: 0.35 });
  const reduced = useCalm();
  const running = inView && !paused && !held && !reduced;
  const mood = MOODS[index];

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex((value) => (value + 1) % MOODS.length), 5000);
    return () => window.clearTimeout(timer);
  }, [running, index]);

  const onKey = (event: KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + MOODS.length) % MOODS.length;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <section ref={ref} aria-labelledby="moods-title" className="relative overflow-hidden py-28">
      {MOODS.map((item, position) => (
        <div
          key={item.id}
          aria-hidden="true"
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ background: `var(--sky-${item.id})`, opacity: position === index ? 1 : 0 }}
        />
      ))}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night to-transparent" />
      <Particles key={mood.particles} kind={mood.particles} />
      <div className="shell relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 id="moods-title" className="h-section">The sky in the app follows the sky outside</h2>
          <div
            onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(true)}
            onPointerLeave={() => setHeld(false)}
            onFocus={() => setHeld(true)}
            onBlur={() => setHeld(false)}
          >
            <div className="mt-9 flex items-center gap-2">
              <div role="tablist" aria-label="Weather mood" onKeyDown={onKey} className="glass flex gap-1 !rounded-full p-1.5">
                {MOODS.map((item, position) => (
                  <button
                    key={item.id}
                    ref={(node) => {
                      tabs.current[position] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${item.id}`}
                    aria-selected={position === index}
                    aria-controls="mood-panel"
                    tabIndex={position === index ? 0 : -1}
                    onClick={() => setIndex(position)}
                    className={`relative flex items-center gap-2 rounded-full px-3 py-2.5 text-sm font-semibold sm:px-4 ${position === index ? "text-night" : "text-cream"}`}
                  >
                    {position === index && <motion.span layoutId="mood-pill" className="absolute inset-0 rounded-full bg-cream" />}
                    <item.icon className="relative h-4 w-4" aria-hidden="true" />
                    <span className="relative max-[400px]:sr-only">{item.label}</span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setPaused(!paused)}
                aria-label={paused ? "Play automatic rotation" : "Pause automatic rotation"}
                className="glass grid h-11 w-11 shrink-0 place-items-center !rounded-full motion-reduce:hidden"
              >
                {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
            </div>
            <div id="mood-panel" role="tabpanel" aria-labelledby={`tab-${mood.id}`} className="mt-8 min-h-36 max-w-md">
              <AnimatePresence mode="wait">
                <motion.div key={mood.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
                  <h3 className="text-3xl">{mood.title}</h3>
                  <p className="mt-3 text-lg">{mood.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[18rem]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={mood.id}
              initial={{ opacity: 0, x: 50, rotate: 3 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              exit={{ opacity: 0, x: -50, rotate: -3 }}
              transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <Phone screen={mood.screen} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
