import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PartnerMarquee from '../components/PartnerMarquee';
import ResultsSection from '../sections/ResultsSection';
import TestimonialsSection from '../sections/TestimonialsSection';
import { partnerColleges, testimonials } from '../data/site';

const PartnerCollegesPage = () => {
  return (
    <div className="bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-36 sm:pt-44 pb-14 px-4 sm:px-6 lg:px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-2.5 text-xs font-semibold text-[#F5820B] mb-5"
        >
          <span className="w-7 h-[3px] rounded-full bg-[#F5820B]" />
          Partner Colleges
          <span className="w-7 h-[3px] rounded-full bg-[#F5820B]" />
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-semibold text-[#13294B] tracking-tight mb-4"
        >
          Institutions We Work With
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-sm sm:text-base text-stone-600 max-w-xl mx-auto"
        >
          Long-term training and certification partnerships with engineering and
          management institutions across India.
        </motion.p>
      </section>

      {/* Marquee */}
      <section className="pb-16">
        <PartnerMarquee />
      </section>

      {/* Logo grid */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
          {partnerColleges.map((college, i) => (
            <motion.div
              key={college.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-white border border-stone-100 rounded-2xl p-6 sm:p-7 flex flex-col items-center justify-center text-center gap-3 shadow-[0_10px_30px_-18px_rgba(19,41,75,0.18)] hover:-translate-y-1 transition-transform duration-300"
            >
              <img src={college.logo} alt={college.fullName} className="h-11 sm:h-12 w-auto max-w-[170px] object-contain" loading="lazy" />
              <p className="text-[11px] text-stone-500 leading-snug">{college.fullName}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <ResultsSection />

      {/* Campus stories */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-4 text-2xl sm:text-3xl font-semibold text-[#13294B] tracking-tight"
            >
              <span className="w-10 h-[3px] rounded-full bg-[#F5820B]" />
              From Our Campuses
              <span className="w-10 h-[3px] rounded-full bg-[#F5820B]" />
            </motion.h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden shadow-md h-64 sm:h-72"
            >
              <img src="/images/lab-session.jpg" alt="Hands-on lab session" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </motion.div>
            <motion.blockquote
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="bg-[#F2F7FC] border border-stone-100 rounded-2xl p-7 flex flex-col justify-between h-64 sm:h-72"
            >
              <p className="text-[15px] text-[#13294B] leading-relaxed">"{testimonials[0].quote}"</p>
              <footer className="text-xs text-stone-500 mt-4">
                <span className="font-semibold text-[#13294B]">{testimonials[0].role}</span>
                <span className="mx-1.5 text-stone-300">·</span>
                {testimonials[0].org}
              </footer>
            </motion.blockquote>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12 }}
              className="rounded-2xl overflow-hidden shadow-md h-64 sm:h-72"
            >
              <img src="/images/seminar.jpg" alt="Seminar at a partner campus" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </motion.div>
            <motion.blockquote
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.16 }}
              className="bg-[#13294B] text-white rounded-2xl p-7 flex flex-col justify-between h-64 sm:h-72"
            >
              <p className="text-[15px] text-white/90 leading-relaxed">"{testimonials[1].quote}"</p>
              <footer className="text-xs text-white/50 mt-4">
                <span className="font-semibold text-white">{testimonials[1].role}</span>
                <span className="mx-1.5 text-white/30">·</span>
                {testimonials[1].org}
              </footer>
            </motion.blockquote>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl overflow-hidden shadow-md h-64 sm:h-72"
            >
              <img src="/images/workshop.jpg" alt="Group workshop" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </motion.div>
            <motion.blockquote
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.24 }}
              className="bg-[#F2F7FC] border border-stone-100 rounded-2xl p-7 flex flex-col justify-between h-64 sm:h-72"
            >
              <p className="text-[15px] text-[#13294B] leading-relaxed">"{testimonials[2].quote}"</p>
              <footer className="text-xs text-stone-500 mt-4">
                <span className="font-semibold text-[#13294B]">{testimonials[2].role}</span>
                <span className="mx-1.5 text-stone-300">·</span>
                {testimonials[2].org}
              </footer>
            </motion.blockquote>
          </div>
        </div>
      </section>

      <TestimonialsSection />

      <Footer />
    </div>
  );
};

export default PartnerCollegesPage;
