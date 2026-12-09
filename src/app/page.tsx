import { Footer } from "@/components/layout/Footer";
import { NavbarDemo } from "@/components/layout/Navbar";
import { Hero } from "@/components/home/Hero";
import { Products } from "@/components/home/Products";
import { Steps } from "@/components/home/Steps";
export default function Home() {
  return (
    <main>
      <NavbarDemo />
      <main>
        <Hero />
        <Products />
        <Steps />
      </main>
      <Footer />
    </main>
  );
}
