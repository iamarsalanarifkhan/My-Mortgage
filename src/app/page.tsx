import { Footer } from "@/components/layout/Footer";
import { NavbarDemo } from "@/components/layout/Navbar";
export default function Home() {
  return (
      <main>
        <NavbarDemo />
        <div className="h-[2000px]" />
        <Footer />
      </main>
  );
}
