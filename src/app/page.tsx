import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeTicker from "@/components/MarqueeTicker";
import ProblemSection from "@/components/ProblemSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import GallerySection from "@/components/GallerySection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero />
        <MarqueeTicker />
        <ProblemSection />
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <WhyChooseUs />
        <GallerySection />
        <MarqueeTicker
          tone="navy"
          items={[
            "Water leak investigation",
            "Wall dampness survey",
            "Ceiling moisture survey",
            "Bathroom moisture survey",
            "Residential thermal survey",
            "Commercial building survey",
          ]}
        />
        <FAQSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
