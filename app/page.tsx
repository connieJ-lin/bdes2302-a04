import { Pixelify_Sans, Ubuntu_Mono } from "next/font/google";

import { SubgenresChart } from "./charts/subgenres";
import { GrowthChart } from "./charts/growth";
import { PlatformsChart } from "./charts/platforms";
import { PopularityChart } from "./charts/popularity";
import { PersonalitiesChart } from "./charts/personalities";
import { MotiveChart } from "./charts/motivations";


const pixSans = Pixelify_Sans({
  weight: "600",
  subsets: ["latin"],
});

const ubuntuMono = Ubuntu_Mono({
  weight: "400",
  style: "normal",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6 text-foreground">
      <div className="w-full max-w-7xl space-y-6">
        <div id="hero" className="flex flex-col items-center gap-10 py-8 lg:flex-row lg:gap-14">
          <div className="flex-1 space-y-5">
            <span
              className={`inline-block rounded bg-foreground/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest ${ubuntuMono.className}`}
            >
              Road to relax
            </span>
            <h1 className={`text-[36pt] ${pixSans.className}`}>
              What is Cozy Gaming?</h1>
            <p className={`text-md ${ubuntuMono.className}`}>
              Cozy gaming is a style of video game built around comfort rather than challenge. Instead of high scores, tight reflexes, or fear of losing, these games give you a gentle, low-pressure space where you can relax. You might tend a farm, decorate a home, run a small café, care for animals, or wander a pretty world just to see what's there.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <img src="cozy.gif" alt="" className="h-auto w-full max-w-xl rounded-2xl" />
            
          </div>
          
      </div>
      <div id="data_grid" className={`grid max-sm:grid-cols-1 max-lg:grid-cols-2 grid-cols-3 gap-4 ${ubuntuMono.className}`}>
        <SubgenresChart />
        <GrowthChart />
        <PlatformsChart />
        <PopularityChart />
        <PersonalitiesChart />
        <MotiveChart />
      </div>
      <div id="footer" className="space-y-3">
        <p className={`text-sm text-center ${ubuntuMono.className}`}>
          Created by Connie Lin & Giorgia Gai</p>
      </div>
    </div>
    </main >
  );
}

