import type { Metadata } from "next";
import { Faq } from "@/components/sections/Faq";
import { Features } from "@/components/sections/Features";
import { FinalDownload } from "@/components/sections/FinalDownload";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Install } from "@/components/sections/Install";
import { MoodSwitcher } from "@/components/sections/MoodSwitcher";
import { Timeline } from "@/components/sections/Timeline";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero />
      <MoodSwitcher />
      <HowItWorks />
      <Features />
      <Timeline />
      <Gallery />
      <Install />
      <Faq />
      <FinalDownload />
    </>
  );
}
