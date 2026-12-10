import { Footer } from "@/components/layout/Footer";
import { NavbarDemo } from "@/components/layout/Navbar";
import { Hero } from "@/components/home/Hero";
import { Products } from "@/components/home/Products";
import { Steps } from "@/components/home/Steps";
import { WhyChoose } from "@/components/home/WhyChoose";
import { Testimonials } from "@/components/home/Testimonials";
import { Faqs } from "@/components/home/Faqs";
import { ContactForm } from "@/components/home/ContactForm";
export default function Home() {
  return (
    <main>
      <NavbarDemo />
      <main>
        <Hero />
        <Products />
        <Steps />
        <WhyChoose />
        <Testimonials />
        <Faqs />
        <ContactForm />
      </main>
      <Footer />
    </main>
  );
}
