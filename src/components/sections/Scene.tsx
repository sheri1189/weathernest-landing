export type Outfit = "coat" | "jacket" | "shirt";

const BLADES = Array.from({ length: 70 }, (_, index) => ({
  x: (index * 97) % 800,
  y: 280 + ((index * 53) % 170),
  h: 14 + ((index * 31) % 22),
  lean: ((index * 17) % 11) - 5,
}));

const layer = (show: boolean) => ({ opacity: show ? 1 : 0, transition: "opacity 0.45s ease" });

export function Scene({ outfit, umbrella }: { outfit: Outfit; umbrella: boolean }) {
  const torso = outfit === "coat" ? "var(--coat)" : outfit === "jacket" ? "var(--jacket)" : "var(--shirt)";

  return (
    <div aria-hidden="true" className="absolute inset-0">
      <svg viewBox="0 0 800 450" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[52%] w-full">
      <path d="M0 145Q90 85 190 130T400 120Q500 80 610 125T800 105V215H0Z" fill="var(--land-far)" />
      <path d="M0 175H800V285H0Z" fill="var(--water)" />
      <g stroke="var(--water-line)" strokeWidth="2.5" strokeLinecap="round" opacity="0.55">
        <path d="M60 196h70M210 218h44M520 190h90M660 222h60M350 202h36M118 236h30M590 234h48" />
      </g>
      <path d="M0 258Q200 218 420 248T800 240V450H0Z" fill="var(--grass)" />
      <path d="M0 385Q240 340 480 380T800 368V450H0Z" fill="var(--grass-deep)" />
      <g stroke="var(--blade)" strokeWidth="2.5" strokeLinecap="round" fill="none">
        {BLADES.map((blade) => (
          <path key={`${blade.x}-${blade.y}`} d={`M${blade.x} ${blade.y}q${blade.lean / 2} ${-blade.h / 2} ${blade.lean} ${-blade.h}`} />
        ))}
      </g>
      </svg>
      <svg viewBox="-124 -118 248 250" className="absolute bottom-[9rem] left-[64%] h-[clamp(10.5rem,31svh,19rem)] -translate-x-1/2 sm:left-1/2">
        <ellipse cx="0" cy="124" rx="44" ry="8" fill="black" opacity="0.22" />
        <path d="M-14 68 -18 118M14 68 18 118" stroke="var(--trousers)" strokeWidth="17" strokeLinecap="round" />
        <path d="M-30 122h19M11 122h19" stroke="var(--shoe)" strokeWidth="11" strokeLinecap="round" />
        <path d="M-22 2Q0 -10 22 2L28 76H-28Z" fill={torso} style={{ transition: "fill 0.45s ease" }} />
        <g style={layer(outfit === "coat")}>
          <path d="M-27 40 -34 96H34L27 40Z" fill="var(--coat)" />
          <path d="M-28 38H28M-31 62H31M0 4V94" stroke="var(--coat-deep)" strokeWidth="3" />
        </g>
        <path d="M-22 8Q-40 34 -34 66" stroke={torso} strokeWidth="13" strokeLinecap="round" fill="none" />
        <circle cx="-34" cy="70" r="6" fill="var(--skin)" />
        <g style={layer(!umbrella)}>
          <path d="M22 8Q40 34 34 66" stroke={torso} strokeWidth="13" strokeLinecap="round" fill="none" />
          <circle cx="34" cy="70" r="6" fill="var(--skin)" />
        </g>
        <circle cx="0" cy="-26" r="21" fill="var(--skin)" />
        <path d="M-22 -26c-2-31 46-31 44 0-8-3-13-9-15-15-6 9-17 14-29 15Z" fill="var(--hair)" />
        <circle cx="-7" cy="-23" r="2.4" fill="var(--hair)" />
        <circle cx="9" cy="-23" r="2.4" fill="var(--hair)" />
        <path d="M-4 -13q5 4 10 0" stroke="var(--hair)" strokeWidth="2" fill="none" strokeLinecap="round" />
        <g style={layer(outfit === "coat")}>
          <path d="M-17 -5Q0 6 17 -5" stroke="var(--color-sun)" strokeWidth="11" strokeLinecap="round" fill="none" />
          <path d="M10 0 16 36" stroke="var(--color-sun)" strokeWidth="10" strokeLinecap="round" />
        </g>
        <g style={layer(umbrella)}>
          <path d="M22 8Q48 30 36 30" stroke={torso} strokeWidth="13" strokeLinecap="round" fill="none" />
          <path d="M34 34V-74" stroke="var(--shoe)" strokeWidth="4" strokeLinecap="round" />
          <circle cx="35" cy="30" r="6" fill="var(--skin)" />
          <path d="M-48 -62C-40 -116 108 -116 116 -62Q96 -76 75 -62Q55 -76 34 -62Q14 -76 -7 -62Q-27 -76 -48 -62Z" fill="var(--umbrella)" />
          <path d="M34 -102Q10 -90 -7 -62M34 -102Q58 -90 75 -62" stroke="var(--umbrella-deep)" strokeWidth="2.5" fill="none" />
        </g>
      </svg>
    </div>
  );
}
