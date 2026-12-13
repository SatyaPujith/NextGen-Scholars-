import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PartnerMarquee from '../components/PartnerMarquee';
import TrackCards from '../components/TrackCards';
import HeroSection from '../sections/HeroSection';
import TrustedSection from '../sections/TrustedSection';
import MilestoneSection from '../sections/MilestoneSection';
import TestimonialsSection from '../sections/TestimonialsSection';

const HomePage = () => {
  return (
    <div className="bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <TrustedSection />

        {/* Training programs strip */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center justify-center gap-2.5 text-xs font-semibold text-[#F5820B] mb-5"
              >
                <span className="w-7 h-[3px] rounded-full bg-[#F5820B]" />
                Our Training Programs
                <span className="w-7 h-[3px] rounded-full bg-[#F5820B]" />
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-2xl sm:text-4xl font-semibold text-[#13294B] tracking-tight mb-3"
              >
                Industry-Focused Technology Programs
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
                className="text-sm text-stone-600"
              >
                Gain in-demand skills with expert-led training and globally recognized certifications.
              </motion.p>
            </div>
            <TrackCards />
          </div>
        </section>

        <MilestoneSection />

        {/* Partnered colleges */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="text-center mb-10">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-center gap-2.5 text-xs font-semibold text-[#F5820B] mb-5"
            >
              <span className="w-7 h-[3px] rounded-full bg-[#F5820B]" />
              Partnered Colleges
              <span className="w-7 h-[3px] rounded-full bg-[#F5820B]" />
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-2xl sm:text-4xl font-semibold text-[#13294B] tracking-tight"
            >
              Institutions We Work With
            </motion.h2>
          </div>
          <PartnerMarquee />
          <div className="text-center mt-10">
            <Link
              to="/partner-colleges"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D7FC4] hover:underline underline-offset-4"
            >
              See all partner colleges
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </section>

        {/* CTA strip */}
        <TestimonialsSection />

        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#13294B]">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-4xl font-semibold text-white tracking-tight mb-4"
            >
              Let's Plan Your Next Batch
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-sm sm:text-base text-white/60 mb-8"
            >
              Colleges receive a structured training proposal within two working days.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-[#13294B] bg-white rounded-lg hover:bg-stone-100 transition-colors"
              >
                Enquire Now
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
