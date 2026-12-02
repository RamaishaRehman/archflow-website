import { Cursor } from "@/components/Cursor";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Products } from "@/components/Products";
import { Custom } from "@/components/Custom";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Contact, Footer } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Cursor />
      <Nav />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <Products />
        <Custom />
        <Process />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
