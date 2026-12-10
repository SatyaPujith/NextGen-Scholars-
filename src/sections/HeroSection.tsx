import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { impactStats } from '../data/site';

const features = [
  {
    label: 'Industry\nTraining',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#13294B" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z" />
        <path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
      </svg>
    ),
  },
  {
    label: 'Global\nCertifications',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#5C9026" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="9" r="6" /><path d="M8.5 14 7 22l5-3 5 3-1.5-8" />
      </svg>
    ),
  },
  {
    label: 'Campus\nPartnerships',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#13294B" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" /><path d="M9 10h.01M15 10h.01M12 13h.01" />
      </svg>
    ),
  },
  {
    label: 'Career\nReadiness',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#13294B" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
];

const statIcons = [
  <svg key="c" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="#F5820B" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" />
  </svg>,
  <svg key="u" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="#5C9026" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>,
  <svg key="b" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="#1D7FC4" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="9" r="6" /><path d="M8.5 14 7 22l5-3 5 3-1.5-8" />
  </svg>,
  <svg key="l" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="#F5820B" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 2 8.5 4.5L12 11 3.5 6.5 12 2zM3.5 12 12 16.5 20.5 12M3.5 17.5 12 22l8.5-4.5" />
  </svg>,
];

const HeroSection = () => {
  return (
    <div id="top" className="relative bg-[#F2F7FC]">
      <div className="flex flex-col lg:flex-row">
        {/* Left — content */}
        <div className="relative flex-1 px-4 sm:px-8 lg:pl-12 xl:pl-20 pt-36 sm:pt-44 lg:pt-48 pb-10 lg:pb-24 flex flex-col justify-center">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex w-fit items-center px-4 py-1.5 rounded-full bg-[#E7F4D7] text-[#4E8A10] text-xs font-semibold mb-6"
          >
            Industry-Aligned Education
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
            className="text-3xl sm:text-5xl xl:text-[3.4rem] font-semibold text-[#13294B] leading-[1.15] tracking-tight mb-5"
          >
            Bridging the Gap Between<br />Academia and Industry
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-sm sm:text-base text-stone-600 leading-relaxed max-w-lg mb-8"
          >
            Empowering students with industry-relevant skills, practical training,
            and globally recognized certification opportunities to build successful
            careers in the evolving technology landscape.
          </motion.p>

          {/* Feature icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex items-start gap-4 sm:gap-6 mb-10"
          >
            {features.map((feature, i) => (
              <div key={i} className="flex items-start gap-4 sm:gap-6">
                {i > 0 && <span className="w-px h-10 bg-stone-300 mt-1" />}
                <div className="flex flex-col items-center gap-2 text-center">
                  {feature.icon}
                  <span className="text-[10px] sm:text-[11px] font-medium text-[#13294B] leading-tight whitespace-pre-line">
                    {feature.label}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-[#13294B] rounded-lg hover:bg-[#0E1F3D] transition-colors"
            >
              Explore Programs
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-[#13294B] bg-white border border-stone-300 rounded-lg hover:border-[#13294B] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              Partner With Us
            </Link>
          </motion.div>
        </div>

        {/* Right — photo with diagonal cut and green accents */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="relative flex-1 min-h-[320px] sm:min-h-[420px] lg:min-h-[560px]"
        >
          <div
            className="absolute inset-0"
            style={{ clipPath: 'polygon(12% 0, 100% 0, 100% 100%, 0 100%)' }}
          >
            <img
              src="/images/hero-students.jpg"
              alt="Students training with NextGen Scholars"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Green angular accents */}
          <div className="absolute top-0 right-0 w-28 h-16 sm:w-40 sm:h-24 bg-[#84C225]" style={{ clipPath: 'polygon(35% 0, 100% 0, 100% 100%, 0 100%)' }} />
          <div className="absolute bottom-0 left-0 w-24 h-14 sm:w-32 sm:h-20 bg-[#84C225]" style={{ clipPath: 'polygon(0 0, 100% 0, 65% 100%, 0 100%)' }} />
        </motion.div>
      </div>

      {/* Stats card — overlaps hero bottom */}
      <div className="relative z-10 px-4 sm:px-8 lg:px-12 xl:px-20 -mt-4 lg:-mt-12 pb-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="max-w-6xl mx-auto bg-white rounded-2xl shadow-[0_20px_50px_-20px_rgba(19,41,75,0.18)] px-6 sm:px-10 py-7 grid grid-cols-2 lg:grid-cols-4 gap-y-7"
        >
          {impactStats.map((stat, i) => (
            <div key={stat.label} className="flex items-center justify-center gap-3.5">
              {statIcons[i]}
              <div>
                <div className="text-xl sm:text-2xl font-bold text-[#13294B] tabular-nums leading-none">{stat.value}</div>
                <div className="text-[11px] sm:text-xs text-stone-500 mt-1">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
