import { Footer } from "@/components/layout/Footer";
import { NavbarDemo } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Products } from "@/components/sections/Products";
export default function Home() {
  return (
    <main>
      <NavbarDemo />
      <main>
        <Hero />
        <Products />
      </main>
      <Footer />
    </main>
  );
}
