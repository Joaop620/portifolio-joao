import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Boot from "@/components/Boot";
import Projects from "@/components/Projects";
import Activity from "@/components/Activity";
import { About, ConsoleSection, Footer } from "@/components/Sections";
import { Crosshair } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Boot />
      <Crosshair />
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Activity />
        <About />
        <ConsoleSection />
      </main>
      <Footer />
    </>
  );
}
