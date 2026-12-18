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
      <div id="data_grid" className={`grid grid-cols-1 gap-4 lg:grid-cols-3 lg:auto-rows-[minmax(220px,auto)] ${ubuntuMono.className}`}>
       <div className="[&>*]:h-full">
            <SubgenresChart />
          </div>
          <div className="lg:col-span-2 [&>*]:h-full">
            <GrowthChart />
          </div>
         <section className="flex flex-col justify-center space-y-3 rounded-2xl bg-foreground/5 p-8 lg:col-span-3">
            <h2 className={`text-2xl ${pixSans.className}`}>Who plays cozy games? </h2>
            <p className="text-md">
              Cozy games attract a surprisingly diverse and largely adult audience with an average player age in the mid-30s to early 40s and a nearly even gender split. They also serve as a welcoming entry point for people who wouldn't normally call themselves gamers, from stressed professionals unwinding after work to older adults looking for relaxing, low-pressure play.</p>
          </section>

           <div className="lg:col-span-2 lg:row-span-2 [&>*]:h-full">
            <PlatformsChart />
          </div>
          <img
            src="cute.png"
            className="h-100 w-auto max-w-full self-end justify-self-end rounded-2xl object-contain lg:row-span-2"
          />
          <div className="lg:col-span-3">
            <PersonalitiesChart />
          </div>

          <section className="flex flex-col justify-center space-y-3 rounded-2xl bg-foreground/5 p-8 lg:row-span-2">
            <h2 className={`text-2xl ${pixSans.className}`}>Why we play?</h2>
            <p className="text-md">
              People play cozy games because they offer a rare kind of low-stakes control—a safe space to unwind, restore order to a small corner of a world, and enjoy simple routines without the fear of failing or falling behind. After a draining day, they deliver the quiet satisfaction of progress and comfort, letting players disconnect from real-world stress while staying gently engaged.            </p>
          </section>
          <div className="lg:col-span-2 lg:row-span-2 [&>*]:h-full">
            <PopularityChart />
          </div>

          <div className="lg:col-span-2 [&>*]:h-full">
            <MotiveChart />
          </div>
         <section className="flex flex-col justify-center space-y-3 rounded-2xl bg-foreground/5 p-8 lg:px-6">
            <h2 className={`text-2xl ${pixSans.className}`}>Why cozy games?</h2>
            <p className="text-md">
             We chose this topic because we are cozy gamers ourselves and genuinely love winding down with games like Stardew Valley and Pokopia.
            </p>
          </section>
      </div>
      <div id="footer" className="space-y-3">

        <img
            src="cozy-2.png"
            className="h-auto w-full max-w-[200px] self-center justify-self-center rounded-2xl lg:row-span-2"
          />
          <p className={`text-sm text-center ${ubuntuMono.className}`}>Thank you for reading!</p>
        <p className={`text-sm text-center ${ubuntuMono.className}`}>
          Created by Connie Lin & Giorgia Gai</p>
      </div>
    </div>
    </main >
  );
}

