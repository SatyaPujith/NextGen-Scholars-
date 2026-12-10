import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ContactSection from '../sections/ContactSection';

const ContactPage = () => {
  return (
    <div className="bg-background">
      <Navbar />
      <div className="pt-20 sm:pt-24">
        <ContactSection />
      </div>
      <Footer />
    </div>
  );
};

export default ContactPage;
