import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Comparison, Problem, Services, UseCases } from "@/components/Sections";
import { Process } from "@/components/Process";
import { Faq } from "@/components/Faq";
import { ContactCta, Footer, WhatsAppFab } from "@/components/ContactFooter";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Services />
        <Comparison />
        <Process />
        <UseCases />
        <Faq />
        <ContactCta />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
