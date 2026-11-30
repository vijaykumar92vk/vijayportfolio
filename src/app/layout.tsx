import type { Metadata } from "next";
import {
  Space_Grotesk,
  Bebas_Neue,
  JetBrains_Mono,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";
import { WorldProvider } from "@/context/WorldContext";
import { LenisScrollProvider } from "@/components/providers/LenisScrollProvider";
import { Preloader } from "@/components/global/Preloader";
import { CustomCursor } from "@/components/global/CustomCursor";
import { CinematicOverlay } from "@/components/global/CinematicOverlay";
import { Navbar } from "@/components/global/Navbar";
import { CommandPalette } from "@/components/global/CommandPalette";
import { ResumeModal } from "@/components/global/ResumeModal";
import { KonamiEasterEgg } from "@/components/global/KonamiEasterEgg";
import { BuildRobotTransition } from "@/components/global/BuildRobotTransition";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-editorial",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vijay Kumar — Two Worlds, One Site | Builder & Motion Creator",
  description:
    "Animated multi-disciplinary portfolio bridging Full-Stack Engineering (BUILD) and Content Creation & Motion Direction (CREATE).",
  keywords: [
    "Vijay Kumar",
    "Next.js Portfolio",
    "Full-Stack Developer",
    "Motion Designer",
    "Creative Technologist",
    "Video Editor",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-world="dev"
      className={`${spaceGrotesk.variable} ${bebasNeue.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased selection:bg-accent/30">
        <WorldProvider>
          <LenisScrollProvider>
            <Preloader />
            <CustomCursor />
            <CinematicOverlay />
            <Navbar />
            <CommandPalette />
            <ResumeModal />
            <KonamiEasterEgg />
            <BuildRobotTransition />
            {children}
          </LenisScrollProvider>
        </WorldProvider>
      </body>
    </html>
  );
}
