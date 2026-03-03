import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProfessionalProfileSection } from "@/components/ProfessionalProfileSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { VideosSection } from "@/components/VideosSection";
import { GallerySection } from "@/components/GallerySection";
import { FAQSection } from "@/components/FAQSection";
import { AppointmentSection } from "@/components/AppointmentSection";
import { ContactSection, Footer } from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Dr. Navita Purohit Vyas | Pain Management &amp; Palliative Care Specialist, Mumbai</title>
        <meta
          name="description"
          content="Dr. Navita Purohit Vyas — Harvard-trained Pain Management and Palliative Care Specialist at Kokilaben Hospital, Mumbai. Expert in PRP therapy, spine pain, cancer pain, USG-guided procedures. Book online."
        />
        <meta
          name="keywords"
          content="dr navita purohit vyas, dr navita vyas, dr navita purohit, pain management specialist mumbai, palliative care mumbai, prp therapy mumbai, kokilaben hospital pain specialist"
        />
      </Helmet>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ProfessionalProfileSection />
        <ServicesSection />
        <TestimonialsSection />
        <VideosSection />
        <GallerySection />
        <AppointmentSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
