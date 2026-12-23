"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { type KeyboardEvent, type TouchEvent, useEffect, useRef, useState } from "react";
import { Phone } from "../Phone";
import { Reveal } from "../Reveal";
import { GALLERY } from "@/lib/screens";

const round = "glass grid h-12 w-12 shrink-0 place-items-center !rounded-full hover:!bg-cream/20";

export function Gallery() {
  const track = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const shot = active === null ? null : GALLERY[active];

  useEffect(() => {
    const node = dialog.current;
    if (!node || active === null) return;
    if (!node.open) node.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [active]);

  const step = (direction: number) => setActive((value) => (value === null ? null : (value + direction + GALLERY.length) % GALLERY.length));
  const slide = (direction: number) => track.current?.scrollBy({ left: direction * track.current.clientWidth * 0.7, behavior: "smooth" });

  const onKey = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  const onTouchStart = (event: TouchEvent) => {
    touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  };

  const onTouchEnd = (event: TouchEvent) => {
    if (!touch.current) return;
    const dx = event.changedTouches[0].clientX - touch.current.x;
    const dy = event.changedTouches[0].clientY - touch.current.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    touch.current = null;
  };

  return (
    <section id="screens" className="py-28">
      <Reveal className="shell flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="h-section">Inside the app</h2>
          <p className="mt-4 text-lg text-mist">Swipe through, and select a screen to see all of it.</p>
        </div>
        <div className="flex gap-2">
          <button type="button" className={round} onClick={() => slide(-1)} aria-label="Previous screenshots">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" className={round} onClick={() => slide(1)} aria-label="Next screenshots">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </Reveal>
      <ul
        ref={track}
        className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-[max(1.25rem,calc((100vw-72rem)/2))] py-6 [scroll-padding-inline:max(1.25rem,calc((100vw-72rem)/2))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {GALLERY.map((item, index) => (
          <li key={item.id} className="w-[min(15rem,66vw)] shrink-0 snap-start">
            <button type="button" onClick={() => setActive(index)} className="block w-full cursor-zoom-in rounded-[2.5rem] text-left" aria-label={`Open ${item.label} screenshot`}>
              <span className="pointer-events-none block">
                <Phone screen={item} tilt={false} sizes="240px" />
              </span>
              <span className="mt-4 block text-center font-semibold">{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        onClose={() => setActive(null)}
        onKeyDown={onKey}
        aria-label={shot ? `${shot.label} screenshot` : "Screenshot"}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-cream"
      >
        {shot && (
          <div className="flex h-full flex-col items-center gap-3 p-4" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <div className="flex w-full max-w-md items-center justify-between">
              <p className="font-display text-2xl">{shot.label}</p>
              <button type="button" className={round} onClick={() => dialog.current?.close()} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div key={shot.id} tabIndex={0} className="min-h-0 w-full max-w-[22rem] flex-1 overflow-y-auto overscroll-contain rounded-3xl">
              <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="352px" className="h-auto w-full" />
            </div>
            <div className="flex items-center gap-6">
              <button type="button" className={round} onClick={() => step(-1)} aria-label="Previous screenshot">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="text-sm text-mist">
                {(active ?? 0) + 1} of {GALLERY.length}
              </span>
              <button type="button" className={round} onClick={() => step(1)} aria-label="Next screenshot">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
