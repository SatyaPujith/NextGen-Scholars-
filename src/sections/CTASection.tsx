import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CTASection = () => {
  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-hidden bg-[#0A1F3D]">
      {/* Background pattern */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1F3D] via-transparent to-[#071730]" />
        {/* Accent glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#2676D9]/20 rounded-full blur-[120px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[10px] sm:text-[11px] font-mono tracking-[0.3em] uppercase text-[#7FB0F0] mb-8"
        >
          Partner · Train · Certify · Place
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight text-white mb-6 leading-tight"
        >
          Let's build industry-ready
          <br />
          <span className="text-white/70">professionals, together</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-white/60 max-w-xl mx-auto mb-12 text-sm sm:text-base leading-relaxed"
        >
          Whether you are a college planning next semester's training calendar or a student
          choosing your first global certification — we would like to talk.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/for-colleges"
            className="inline-flex items-center px-8 py-4 text-[11px] sm:text-xs font-bold tracking-widest uppercase font-mono text-[#0A1F3D] bg-white rounded-full hover:bg-[#F2F6FC] transition-all duration-300 hover:scale-105"
          >
            Partner With Us →
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center px-8 py-4 text-[11px] sm:text-xs font-bold tracking-widest uppercase font-mono text-white border border-white/30 rounded-full hover:bg-white/10 transition-all duration-300"
          >
            Enquire Now
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
