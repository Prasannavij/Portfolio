import { useEffect } from "react";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import ExperienceSection from "@/components/ExperienceSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import ProjectsSection from "@/components/ProjectsSection";
import SearchSection from "@/components/SearchSection";
import SkillsSection from "@/components/SkillsSection";
import { profile } from "@/data/profile";

const Index = () => {
  useEffect(() => {
    document.title = `${profile.name} | AI Engineer`;
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <SearchSection />
        <SkillsSection />
        <ExperienceSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
};

export default Index;
