import { Footer } from "@/components/layout/Footer";
import { NavbarDemo } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
export default function Home() {
  return (
    <main>
      <NavbarDemo />
      <main>
        <Hero />
      </main>
      <Footer />
    </main>
  );
}
