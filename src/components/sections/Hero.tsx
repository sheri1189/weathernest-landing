"use client";

import { useRef } from "react";
import { useCalm } from "@/lib/useCalm";
import { motion, useScroll, useTransform } from "framer-motion";
import { DownloadButton } from "../DownloadButton";
import { Particles } from "../Particles";
import { Phone } from "../Phone";
import { SCREENS } from "@/lib/screens";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const front = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -50]);
  const back = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 70]);
  const glow = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 160]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-32 pb-20 lg:min-h-screen lg:pt-36">
      <motion.div
        aria-hidden="true"
        style={{ y: glow }}
        className="absolute top-0 right-[-20%] h-[46rem] w-[60rem] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-sky)_34%,transparent),color-mix(in_srgb,var(--color-rose)_20%,transparent)_55%,transparent)]"
      />
      <Particles kind="motes" />
      <div className="shell relative grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <h1 className="text-[clamp(3rem,1.8rem+4.6vw,5rem)]">See the weather before you step into it</h1>
          <p className="mt-6 max-w-lg text-lg text-mist sm:text-xl">
            Weathernest turns your local forecast into a living scene, with a companion who grabs an umbrella in the rain and a warm coat in the cold.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <DownloadButton />
            <a href="#how" className="font-semibold underline decoration-sky decoration-2 underline-offset-8 hover:text-sky">
              See how it works
            </a>
          </div>
          <p className="mt-5 text-sm text-mist">For Android phones. Installs from an APK file.</p>
        </div>
        <div className="relative mx-auto aspect-[10/11] w-full max-w-[36rem]">
          <motion.div style={{ y: back }} className="absolute top-[11%] left-0 w-[39%]">
            <div className="-rotate-[9deg]">
              <div className="float [animation-delay:-2s]">
                <Phone screen={SCREENS.night} priority sizes="(max-width: 768px) 35vw, 230px" />
              </div>
            </div>
          </motion.div>
          <motion.div style={{ y: back }} className="absolute top-[7%] right-0 w-[39%]">
            <div className="rotate-[9deg]">
              <div className="float [animation-delay:-4.5s]">
                <Phone screen={SCREENS.sunset} priority sizes="(max-width: 768px) 35vw, 230px" />
              </div>
            </div>
          </motion.div>
          <motion.div style={{ y: front }} className="absolute top-0 left-[26%] z-10 w-[48%]">
            <div className="float">
              <Phone screen={SCREENS.rain} priority sizes="(max-width: 768px) 46vw, 280px" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
