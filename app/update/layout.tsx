import { Geist, Geist_Mono } from "next/font/google";
import "./update.css";

// Geist is scoped to /update only; the rest of the site keeps its current fonts.
// update.css refers to the families by name ("Geist", "Geist Mono"); see the note at its top.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export default function UpdateLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="en" className={`upd ${geist.variable} ${geistMono.variable}`}>
      {children}
    </div>
  );
}
