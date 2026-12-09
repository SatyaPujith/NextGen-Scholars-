import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HeroSection from '../sections/HeroSection';
import FeaturesSection from '../sections/FeaturesSection';
import StatsSection from '../sections/StatsSection';
import ProgramsSection from '../sections/ProgramsSection';
import TestimonialsSection from '../sections/TestimonialsSection';
import SuccessStoriesSection from '../sections/SuccessStoriesSection';
import CTASection from '../sections/CTASection';

const HomePage = () => {
  return (
    <div className="bg-background">
      <Navbar />

      <main>
        <HeroSection />
      </main>

      <div className="relative bg-[#F5F2EC]">
        <div className="transition-all duration-500 ease-out">
          <FeaturesSection />
        </div>
        <div className="transition-all duration-500 ease-out">
          <ProgramsSection />
        </div>
        <div className="transition-all duration-500 ease-out">
          <StatsSection />
        </div>
        <div className="transition-all duration-500 ease-out">
          <TestimonialsSection />
        </div>
        <div className="transition-all duration-500 ease-out">
          <SuccessStoriesSection />
        </div>
        <div className="transition-all duration-500 ease-out">
          <CTASection />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default HomePage;
