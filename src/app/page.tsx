import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Activity from "@/components/Activity";
import { About, ContactSection, Footer } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Activity />
        <About />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
