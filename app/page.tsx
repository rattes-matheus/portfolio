import { Playfair_Display } from "next/font/google";
import { About } from "@/components/sections/about";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

export default function Home() {
  return (
    <>
      <Hero />
      <About className={playfair.variable} />
      <Education className={playfair.variable} />
      <Projects className={playfair.variable} />
      <Certifications className={playfair.variable} />
      <Contact className={playfair.variable} />
    </>
  );
}
