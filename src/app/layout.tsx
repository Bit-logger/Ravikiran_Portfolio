import type { Metadata } from "next";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-jb" });

export const metadata: Metadata = {
  metadataBase: new URL("https://bit-logger.github.io"),
  title: "Ravikiran Edaboina — Forward Deployed Engineer × AI",
  description:
    "Ravikiran Edaboina: Forward Deployed Engineer and CSE undergrad building AI products end to end. Dr.Care, Kinetrexa Match, CampusBuzz, Lucy AI and more.",
  openGraph: {
    title: "Ravikiran Edaboina — Forward Deployed Engineer × AI",
    description: "I ship AI that works in the real world.",
    images: ["/Ravikiran_Portfolio/ravi-hd.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${anton.variable} ${inter.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
