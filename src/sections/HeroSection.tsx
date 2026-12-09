import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { partnerColleges, impactStats } from '../data/site';

const HeroSection = () => {
  return (
    <div className="relative w-full min-h-screen z-10 overflow-hidden bg-[#F5F2EC]">
      {/* ---- Decorative background ---- */}
      {/* Fine grid texture */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(#e9e4d6 1px, transparent 1px), linear-gradient(90deg, #e9e4d6 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 90% 80% at 50% 40%, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 50% 40%, black 30%, transparent 75%)',
        }}
      />
      {/* Soft navy / blue glows */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 -left-32 w-[560px] h-[560px] rounded-full bg-[#123B70]/[0.07] blur-[110px]"
      />
      <motion.div
        animate={{ x: [0, -40, 0], y: [0, 25, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 -right-40 w-[620px] h-[620px] rounded-full bg-[#2676D9]/[0.09] blur-[120px]"
      />
      {/* Thin orbit rings — top right */}
      <div className="absolute -top-40 -right-40 w-[520px] h-[520px] pointer-events-none">
        <div className="absolute inset-0 rounded-full border border-[#123B70]/10" />
        <div className="absolute inset-10 rounded-full border border-dashed border-[#123B70]/[0.14]" />
        <div className="absolute inset-24 rounded-full border border-[#123B70]/[0.08]" />
      </div>

      {/* ---- Content ---- */}
      <div className="relative z-20 flex flex-col items-center justify-between min-h-screen px-4 sm:px-10 pt-32 sm:pt-40 pb-10 sm:pb-14">
        {/* Center block */}
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto my-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 bg-white/70 backdrop-blur-sm border border-stone-200 rounded-full pl-2 pr-4 py-1.5 mb-8 sm:mb-10"
          >
            <img
              src="/images/nextgen-logo.png"
              alt=""
              className="w-6 h-6 rounded-full object-contain bg-white"
            />
            <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.22em] uppercase text-[#172B45]">
              Industry-Aligned Education · India
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.215, 0.61, 0.355, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl font-normal text-[#172B45] leading-[1.08] tracking-tight mb-6 sm:mb-8"
          >
            Bridging the Gap Between
            <br />
            <span className="font-serif italic text-[#123B70]">Academia</span> and{' '}
            <span className="font-serif italic text-[#123B70]">Industry</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm sm:text-base md:text-lg text-stone-600 max-w-2xl leading-relaxed mb-9 sm:mb-11"
          >
            Building industry-ready professionals for tomorrow — through industry-focused
            training, globally recognized certifications and real-world technology skills,
            delivered on campus with our partner colleges.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-10 sm:mb-12"
          >
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-[11px] sm:text-xs font-bold tracking-widest uppercase font-mono text-[#F2F6FC] bg-[#123B70] rounded-full hover:bg-[#0f3159] shadow-[0_8px_24px_-8px_rgba(18,59,112,0.5)] transition-all duration-300 hover:scale-[1.04]"
            >
              Explore Programs
              <span aria-hidden>→</span>
            </Link>
            <Link
              to="/for-colleges"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-[11px] sm:text-xs font-bold tracking-widest uppercase font-mono text-[#172B45] bg-white border border-stone-200 rounded-full hover:border-[#123B70] hover:text-[#123B70] transition-all duration-300 hover:scale-[1.04]"
            >
              Partner With Us
              <span aria-hidden>→</span>
            </Link>
          </motion.div>

          {/* Quick stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center sm:items-center gap-x-6 gap-y-4 sm:gap-x-8"
          >
            {impactStats.map((stat, i) => (
              <div key={i} className="flex items-center justify-center sm:justify-start gap-2.5">
                <span className="text-lg sm:text-xl font-semibold text-[#123B70] tabular-nums">{stat.value}</span>
                <span className="text-[10px] font-mono tracking-wider uppercase text-stone-500 whitespace-pre-line text-left leading-tight">
                  {stat.label}
                </span>
                {i < impactStats.length - 1 && (
                  <span className="hidden sm:block w-px h-6 bg-stone-300 ml-5" />
                )}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom: partner college ticker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="w-full max-w-5xl mt-14"
        >
          <p className="text-[10px] text-stone-500 uppercase tracking-[0.25em] mb-4 sm:mb-6 font-mono text-center">
            Our Institutional Partners
          </p>
          <div
            className="flex justify-center items-center overflow-hidden relative h-10 sm:h-12 w-full"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 25%, black 75%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 25%, black 75%, transparent)',
            }}
          >
            <div className="flex gap-10 sm:gap-16 animate-scroll-logos items-center w-max">
              {[...partnerColleges, ...partnerColleges].map((college, i) => (
                <div key={i} className="flex items-center whitespace-nowrap">
                  <img
                    src={college.logo}
                    alt={college.fullName}
                    className="h-8 sm:h-10 w-auto max-w-[140px] sm:max-w-[170px] object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes scroll-logos {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll-logos {
          animation: scroll-logos 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default HeroSection;
