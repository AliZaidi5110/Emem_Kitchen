import { Contact } from "@/components/Contact";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Menu } from "@/components/Menu";
import { Story } from "@/components/Story";
import { Visit } from "@/components/Visit";

export default function Home() {
  return (
    <>
      <Hero />
      <Story />
      <Visit />
      <Menu />
      <Contact />
      <Gallery />
    </>
  );
}
