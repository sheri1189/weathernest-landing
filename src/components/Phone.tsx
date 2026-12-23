"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { PointerEvent } from "react";
import { useCalm } from "@/lib/useCalm";
import type { Screen } from "@/lib/screens";

type Props = {
  screen: Screen;
  scroll?: boolean;
  tilt?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

export function Phone({ screen, scroll = false, tilt = true, priority = false, sizes = "(max-width: 768px) 70vw, 320px", className = "" }: Props) {
  const reduced = useCalm();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(x, { stiffness: 140, damping: 18 });
  const rotateX = useSpring(y, { stiffness: 140, damping: 18 });

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!tilt || reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - box.left) / box.width - 0.5) * 14);
    y.set(-((event.clientY - box.top) / box.height - 0.5) * 10);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className={`phone ${className}`} style={{ perspective: 1200 }} onPointerMove={move} onPointerLeave={reset}>
      <motion.div className="phone-frame" style={{ rotateX, rotateY }}>
        <div className="phone-screen" style={{ background: screen.top }}>
          <span className="phone-camera" aria-hidden="true" />
          <span className="phone-glare" aria-hidden="true" />
          <div className="shrink-0" style={{ height: "10cqw" }} />
          <div className="phone-view">
            <div className="phone-scroll" data-scroll={scroll}>
              <Image
                src={screen.src}
                alt={screen.alt}
                width={screen.width}
                height={screen.height}
                sizes={sizes}
                priority={priority}
                draggable={false}
                className="block h-auto w-full select-none"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
