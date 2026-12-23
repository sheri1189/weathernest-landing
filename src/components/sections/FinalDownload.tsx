import { LogoMark } from "../Logo";
import { DownloadButton } from "../DownloadButton";
import { Particles } from "../Particles";
import { Reveal } from "../Reveal";

export function FinalDownload() {
  return (
    <section id="download" className="drift relative overflow-hidden py-40 text-center" style={{ backgroundImage: "var(--sky-dusk)" }}>
      <Particles kind="embers" />
      <Reveal className="shell relative flex flex-col items-center">
        <LogoMark className="h-20 w-20" />
        <h2 className="mt-6 max-w-3xl text-[clamp(2.75rem,1.6rem+5vw,5rem)]">Know the sky before you leave the door</h2>
        <p className="mt-5 max-w-md text-lg">Get Weathernest for Android and let your companion tell you what to wear.</p>
        <div className="mt-9">
          <DownloadButton />
        </div>
      </Reveal>
    </section>
  );
}
