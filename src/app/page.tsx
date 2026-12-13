import SmoothScroll from '@/components/SmoothScroll';
import Navbar from '@/components/Navbar';
import BottomGlassVeil from '@/components/BottomGlassVeil';
import HeroSection from '@/components/HeroSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import ExperienceSection from '@/components/ExperienceSection';
import ServicesSection from '@/components/ServicesSection';
import AchievementsSection from '@/components/AchievementsSection';
import StatsSection from '@/components/StatsSection';
import ExtrasSection from '@/components/ExtrasSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[8px] focus:bg-[var(--btn-primary-bg)] focus:px-4 focus:py-2 focus:text-[13px] focus:font-medium focus:text-[var(--btn-primary-text)] focus:shadow-lg"
      >
        Lewati ke konten utama
      </a>
      <SmoothScroll />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ServicesSection />
        <AchievementsSection />
        <StatsSection />
        <ExtrasSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <BottomGlassVeil />
    </div>
  );
}
