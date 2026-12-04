import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Experience } from "@/components/site/Experience";
import { Work } from "@/components/site/Work";
import { Architecture } from "@/components/site/Architecture";
import { Journey } from "@/components/site/Journey";
import { Toolkit } from "@/components/site/Toolkit";
import { Proof } from "@/components/site/Proof";
import { Terminal } from "@/components/site/Terminal";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export default function Home() {
  return (
    <main id="top" className="relative min-h-screen overflow-x-clip">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Work />
      <Architecture />
      <Journey />
      <Toolkit />
      <Proof />
      <Terminal />
      <Contact />
      <Footer />
    </main>
  );
}
