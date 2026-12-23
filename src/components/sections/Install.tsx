import { Download, MapPin, PackageCheck, ShieldCheck } from "lucide-react";
import { DownloadButton } from "../DownloadButton";
import { Reveal } from "../Reveal";

const STEPS = [
  { icon: Download, title: "Download", text: "Tap Download APK on your Android phone and wait for weather.apk to finish." },
  { icon: ShieldCheck, title: "Allow unknown apps", text: "Open the file. If Android asks, choose Settings and allow installs from your browser." },
  { icon: PackageCheck, title: "Install", text: "Go back, tap Install, then open Weathernest." },
  { icon: MapPin, title: "Allow location", text: "Accept the location prompt to see the weather where you are, or search for a city." },
];

export function Install() {
  return (
    <section id="install" className="bg-raised py-28">
      <div className="shell">
        <Reveal>
          <h2 className="h-section max-w-xl">Install it in about a minute</h2>
          <p className="mt-5 max-w-lg text-lg text-mist">
            Weathernest is shared as an APK, so Android asks for one extra permission the first time. You can switch it off again afterwards.
          </p>
        </Reveal>
        <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.title} className="border-t border-cream/20 pt-6">
              <Reveal delay={index * 0.08}>
                <div className="flex items-center justify-between">
                  <step.icon className="h-7 w-7 text-sky" aria-hidden="true" />
                  <span className="font-display text-3xl text-sun" aria-hidden="true">{index + 1}</span>
                </div>
                <h3 className="mt-5 text-2xl">{step.title}</h3>
                <p className="mt-2 text-mist">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-14">
          <DownloadButton />
        </div>
      </div>
    </section>
  );
}
