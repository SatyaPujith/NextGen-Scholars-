import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import ProgramsSection from '../sections/ProgramsSection';
import ResultsSection from '../sections/ResultsSection';
import PartnersSection from '../sections/PartnersSection';
import ContactSection from '../sections/ContactSection';

const HomePage = () => {
  return (
    <div className="bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProgramsSection />
        <ResultsSection />
        <PartnersSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
