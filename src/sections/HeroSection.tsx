import { motion } from 'framer-motion';
import { certBrands, impactStats } from '../data/site';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.215, 0.61, 0.355, 1] as const },
});

const HeroSection = () => {
  return (
    <div id="top" className="relative w-full min-h-screen overflow-hidden bg-[#FAF7F2]">
      {/* Fine grid texture */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(#ece7db 1px, transparent 1px), linear-gradient(90deg, #ece7db 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 40%, black 25%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 40%, black 25%, transparent 72%)',
        }}
      />
      {/* Restrained glows — navy and SAP blue only */}
      <div className="absolute -top-40 -left-40 w-[540px] h-[540px] rounded-full bg-[#123B70]/[0.06] blur-[110px]" />
      <div className="absolute -bottom-40 -right-40 w-[540px] h-[540px] rounded-full bg-[#0A6ED1]/[0.07] blur-[110px]" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-8 pt-28 pb-14 text-center">
        {/* Emblem */}
        <motion.img
          {...fadeUp(0.05)}
          src="/images/nextgen-logo.png"
          alt="NextGen Scholars Academy"
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-contain bg-white shadow-md mb-6"
        />

        {/* Company name */}
        <motion.p {...fadeUp(0.15)} className="text-[10px] sm:text-[11px] font-mono tracking-[0.35em] uppercase text-[#B08D2E] mb-4">
          NextGen Scholars Academy Pvt. Ltd.
        </motion.p>

        <motion.h1
          {...fadeUp(0.25)}
          className="text-5xl sm:text-7xl md:text-8xl font-normal tracking-tight text-[#14263F] leading-[1.02] mb-6"
        >
          NextGen <span className="font-serif italic text-[#123B70]">Scholars</span>
        </motion.h1>

        {/* What we do — said plainly */}
        <motion.h2
          {...fadeUp(0.35)}
          className="text-lg sm:text-2xl md:text-3xl font-normal text-[#14263F] leading-snug max-w-3xl mb-5"
        >
          Global certification training in{' '}
          <span className="font-semibold text-[#0A6ED1]">SAP</span> and{' '}
          <span className="font-semibold text-[#00A1E0]">Salesforce</span> —
          delivered on your campus.
        </motion.h2>

        <motion.p
          {...fadeUp(0.45)}
          className="text-sm sm:text-base text-stone-600 max-w-xl leading-relaxed mb-10"
        >
          We partner with colleges, bring industry trainers to your classrooms, and prepare
          every batch for globally recognized certification exams.
        </motion.p>

        {/* CTAs */}
        <motion.div {...fadeUp(0.55)} className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-14">
          <a
            href="#programs"
            className="inline-flex items-center gap-2 px-8 py-3.5 text-[11px] font-bold tracking-widest uppercase font-mono text-white bg-[#123B70] rounded-full hover:bg-[#0E2F59] shadow-[0_10px_28px_-10px_rgba(18,59,112,0.45)] transition-all duration-300 hover:scale-[1.03]"
          >
            Explore Programs →
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 text-[11px] font-bold tracking-widest uppercase font-mono text-[#14263F] bg-white border border-[#E9E4DA] rounded-full hover:border-[#123B70] hover:text-[#123B70] transition-all duration-300 hover:scale-[1.03]"
          >
            Partner With Us
          </a>
        </motion.div>

        {/* Certification brands */}
        <motion.div {...fadeUp(0.65)} className="flex items-center justify-center gap-8 sm:gap-12 mb-12">
          {certBrands.map((brand) => (
            <img
              key={brand.name}
              src={brand.logo}
              alt={`${brand.name} global certification`}
              className="h-8 sm:h-11 w-auto object-contain"
            />
          ))}
        </motion.div>

        {/* Stats — simple, static */}
        <motion.div
          {...fadeUp(0.75)}
          className="grid grid-cols-2 sm:grid-cols-4 gap-x-10 gap-y-6 border-t border-[#E9E4DA] pt-8 w-full max-w-3xl"
        >
          {impactStats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-semibold text-[#123B70] tabular-nums">{stat.value}</div>
              <div className="text-[10px] font-mono tracking-wider uppercase text-stone-500 mt-1 whitespace-pre-line leading-tight">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
