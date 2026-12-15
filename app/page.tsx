import { Pixelify_Sans, Ubuntu_Mono } from "next/font/google";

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
      <div className="w-full max-w-md space-y-6">
        <div id="hero" className="space-y-3">
          <h1 className={`text-xl ${pixSans.className}`}>
            What is Cozy Gaming?</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        </div>
        <div id="data_grid" className="grid max-sm:grid-cols-1 max-lg:grid-cols-2 grid-cols-3 gap-4">
        <></>
        <></>
        <></>
        <></>
        <></>
        <></>
        </div>
      </div>
    </main>
  );
}
