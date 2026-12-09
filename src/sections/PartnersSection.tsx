import { motion } from 'framer-motion';
import { partnerColleges, testimonials } from '../data/site';

const PartnersSection = () => {
  return (
    <section id="partners" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#E9E4DA] scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 text-[10px] font-mono tracking-[0.3em] uppercase text-[#B08D2E] mb-5"
          >
            <span className="w-8 h-px bg-[#B08D2E]" /> Partner Colleges <span className="w-8 h-px bg-[#B08D2E]" />
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-normal tracking-tight text-[#14263F] leading-tight"
          >
            Institutions that trust us{' '}
            <span className="font-serif italic text-[#123B70]">with their students</span>
          </motion.h2>
        </div>

        {/* Logo grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 mb-20"
        >
          {partnerColleges.map((college) => (
            <img
              key={college.name}
              src={college.logo}
              alt={college.fullName}
              title={college.fullName}
              className="h-9 sm:h-11 w-auto max-w-[140px] object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              loading="lazy"
            />
          ))}
        </motion.div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-[#FAF7F2] border border-[#E9E4DA] rounded-xl p-7"
            >
              <p className="text-[15px] font-serif text-[#14263F] leading-relaxed mb-6">"{t.quote}"</p>
              <footer className="text-xs text-stone-500">
                <span className="font-semibold text-[#14263F]">{t.role}</span>
                <span className="mx-1.5 text-stone-300">·</span>
                {t.org}
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
