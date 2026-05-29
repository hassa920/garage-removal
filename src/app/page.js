import HeroSection from "./components/sections/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import ContactSection from "./components/sections/ContactSection";
import AppointmentForm from "./components/sections/AppointmentForm";
import ServicesBanner from "./components/sections/ServiceBanner";
import WasteDisposal from "./components/sections/WastedDisposal";
import ServicesGrid from "./components/sections/ServiceGrid";
export default function HomePage() {
  return (
    <>
      <HeroSection />
    <AppointmentForm/>
      <AboutSection />
      <ServicesBanner />
      <WasteDisposal/>
      <ServicesGrid/>
    </>
  );
}