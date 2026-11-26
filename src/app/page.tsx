import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Activity from "@/components/Activity";
import SessionInfo from "@/components/SessionInfo";
import { About, ConsoleSection, Footer } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <SessionInfo />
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
