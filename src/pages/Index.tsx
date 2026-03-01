import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
// import ArticlesSection from "@/components/ArticlesSection";
import ProfilesSection from "@/components/ProfilesSection";
import ContactSection from "@/components/ContactSection";
import SocialLinks from "@/components/SocialLinks";
import GradientBlurs from "@/components/GradientBlurs";
import ParticlesBackground from "@/components/ParticlesBackground";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden hide-scrollbar">
      <GradientBlurs />
      <ParticlesBackground />
      <Navigation />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        {/* <ArticlesSection /> */}
        <ProfilesSection />
        <ContactSection />
      </main>
      <SocialLinks />
    </div>
  );
};

export default Index;
