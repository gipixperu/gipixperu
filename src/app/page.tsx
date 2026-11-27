import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Clients } from "@/components/Clients";
import { Problem, Services, UseCases } from "@/components/Sections";
import { Process } from "@/components/Process";
import { Faq } from "@/components/Faq";
import { ContactCta, Footer, WhatsAppFab } from "@/components/ContactFooter";
import { RevealObserver } from "@/components/RevealObserver";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Services />
        <Clients />
        <UseCases />
        <Process />
        <Faq />
        <ContactCta />
      </main>
      <Footer />
      <WhatsAppFab />
      <RevealObserver />
    </>
  );
}
