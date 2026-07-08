import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import TrustedBy from '@/components/TrustedBy';
import AboutSection from '@/components/AboutSection';
import CourseModules from '@/components/CourseModules';
import Features from '@/components/Features';
import Showcase from '@/components/Showcase';
import Architecture from '@/components/Architecture';
import DemoPreview from '@/components/DemoPreview';
import Instructor from '@/components/Instructor';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import RegistrationCTA from '@/components/RegistrationCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative bg-[#050505] min-h-screen overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <TrustedBy />
      <div className="section-divider" />
      <AboutSection />
      <div className="section-divider" />
      <CourseModules />
      <div className="section-divider" />
      <Features />
      <div className="section-divider" />
      <Showcase />
      <div className="section-divider" />
      <Architecture />
      <div className="section-divider" />
      <DemoPreview />
      <div className="section-divider" />
      <Instructor />
      <div className="section-divider" />
      <Testimonials />
      <div className="section-divider" />
      <FAQ />
      <RegistrationCTA />
      <Footer />
    </main>
  );
}
