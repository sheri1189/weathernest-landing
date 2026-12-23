"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { useCalm } from "@/lib/useCalm";
import { Particles } from "../Particles";
import { Scene, type Outfit } from "./Scene";

type Hour = { time: string; temp: number; sky: string; outfit: Outfit; rain: boolean; summary: string };

const HOURS: Hour[] = [
  { time: "6 am", temp: 3, sky: "Sunrise", outfit: "coat", rain: false, summary: "Cold first light. Bundle up." },
  { time: "7 am", temp: 4, sky: "Clear", outfit: "coat", rain: false, summary: "The sun is up but the air is still sharp." },
  { time: "8 am", temp: 6, sky: "Cloudy", outfit: "coat", rain: false, summary: "Clouds roll in. Keep the coat on." },
  { time: "9 am", temp: 8, sky: "Cloudy", outfit: "jacket", rain: false, summary: "Milder now. A jacket will do." },
  { time: "10 am", temp: 9, sky: "Rain", outfit: "jacket", rain: true, summary: "Rain starts. Take an umbrella." },
  { time: "11 am", temp: 9, sky: "Rain", outfit: "jacket", rain: true, summary: "Still raining. Stay under cover." },
  { time: "12 pm", temp: 11, sky: "Rain", outfit: "jacket", rain: true, summary: "Light rain over lunch." },
  { time: "1 pm", temp: 14, sky: "Cloudy", outfit: "jacket", rain: false, summary: "The rain has passed." },
  { time: "2 pm", temp: 17, sky: "Clear", outfit: "shirt", rain: false, summary: "Clear and comfortable outside." },
  { time: "3 pm", temp: 19, sky: "Clear", outfit: "shirt", rain: false, summary: "The warmest hour of the day." },
  { time: "4 pm", temp: 16, sky: "Clear", outfit: "shirt", rain: false, summary: "A good time for a walk." },
  { time: "5 pm", temp: 12, sky: "Sunset", outfit: "jacket", rain: false, summary: "The sun goes down. Grab a layer." },
];

const at = (index: number) => index / (HOURS.length - 1);

export function Timeline() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useCalm();
  const [index, setIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (!reduced) setIndex(Math.round(value * (HOURS.length - 1)));
  });

  const dawn = useTransform(scrollYProgress, [0, at(2)], [1, 0]);
  const morning = useTransform(scrollYProgress, [0, at(1), at(3), at(4)], [0, 1, 1, 0]);
  const wet = useTransform(scrollYProgress, [at(3), at(4), at(6), at(7)], [0, 1, 1, 0]);
  const noon = useTransform(scrollYProgress, [at(6), at(8), at(9), at(11)], [0, 1, 1, 0]);
  const dusk = useTransform(scrollYProgress, [at(9), 1], [0, 1]);
  const sunLeft = useTransform(scrollYProgress, [0, 1], ["8%", "88%"]);
  const sunTop = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], ["52%", "30%", "22%", "30%", "52%"]);

  const hour = HOURS[index];
  const skies = [
    { name: "dawn", opacity: dawn, index: 0 },
    { name: "morning", opacity: morning, index: 2 },
    { name: "rain", opacity: wet, index: 5 },
    { name: "noon", opacity: noon, index: 8 },
    { name: "sunset", opacity: dusk, index: 11 },
  ];
  const still = hour.rain ? "rain" : index === 0 ? "dawn" : index === 11 ? "sunset" : index < 4 ? "morning" : "noon";

  const select = (next: number) => {
    const node = ref.current;
    if (reduced || !node) {
      setIndex(next);
      return;
    }
    const top = node.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + at(next) * (node.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return (
    <section ref={ref} aria-labelledby="timeline-title" className="relative h-[420vh] motion-reduce:h-auto">
      <div className="sticky top-0 flex h-svh min-h-[36rem] flex-col overflow-hidden motion-reduce:relative">
        {skies.map((sky) => (
          <motion.div
            key={sky.name}
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: `var(--day-${sky.name})`, opacity: reduced ? Number(sky.name === still) : sky.opacity }}
          />
        ))}
        <motion.div
          aria-hidden="true"
          className="absolute h-20 w-20 -translate-1/2 rounded-full bg-sun shadow-[0_0_80px_30px_color-mix(in_srgb,var(--color-sun)_45%,transparent)]"
          style={{ left: reduced ? `${8 + at(index) * 80}%` : sunLeft, top: reduced ? "35%" : sunTop, opacity: hour.rain ? 0.15 : 1 }}
        />
        <Scene outfit={hour.outfit} umbrella={hour.rain} />
        {hour.rain && <Particles kind="rain" />}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-night/45 via-transparent via-40% to-night/55" />
        <div className="shell relative flex h-full flex-col justify-between pt-24 pb-6 sm:pt-28">
          <div>
            <h2 id="timeline-title" className="h-section max-w-2xl">Twelve hours, one scroll</h2>
            <p className="mt-3 max-w-md">Scroll to move through a sample day, the way the app plays your real one.</p>
            <div className="mt-5 flex items-end gap-4 [text-shadow:0_2px_14px_rgb(0_0_0/0.45)]">
              <span className="font-display text-7xl leading-none sm:text-8xl">{hour.temp}°</span>
              <span className="pb-1 text-lg font-semibold">
                {hour.time}
                <br />
                {hour.sky}
              </span>
            </div>
          </div>
          <div className="glass !bg-night/55 p-4 sm:p-5">
            <p aria-live="polite" className="text-lg font-semibold">
              {hour.summary}
            </p>
            <div className="relative mt-4 h-1 rounded-full bg-cream/25">
              <span className="absolute inset-y-0 left-0 rounded-full bg-sun transition-[width] duration-300" style={{ width: `${at(index) * 100}%` }} />
            </div>
            <ol className="mt-2 grid grid-cols-12">
              {HOURS.map((item, position) => (
                <li key={item.time}>
                  <button
                    type="button"
                    onClick={() => select(position)}
                    aria-current={position === index ? "time" : undefined}
                    aria-label={`${item.time}, ${item.temp} degrees, ${item.sky}`}
                    className={`w-full rounded-lg py-2 text-center text-xs ${position === index ? "font-bold text-sun" : "text-cream/80"}`}
                  >
                    <span className="hidden md:inline">{item.time}</span>
                    <span className="md:hidden">{item.time.split(" ")[0]}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
