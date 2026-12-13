import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { company, coreValues } from '../data/site';

const highlights = [
  'Industry-Academia Collaboration',
  'Real-Time Training',
  'Global Certifications',
  'Career Readiness',
  'Student Employability',
];

const highlightIcons = [
  // Industry-Academia Collaboration — handshake
  <svg key="a" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#13294B" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"><path d="M11 17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2h1m8 6 4-4a2.12 2.12 0 0 0-3-3l-5 5m0 0-2 2m2-2 2-2M8 13l6.5-6.5a2.12 2.12 0 0 1 3 3L12 15" /></svg>,
  // Real-Time Training — graduation cap
  <svg key="b" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#1D7FC4" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"><path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z" /><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" /></svg>,
  // Global Certifications — badge
  <svg key="c" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#5C9026" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="9" r="6" /><path d="M8.5 14 7 22l5-3 5 3-1.5-8" /></svg>,
  // Career Readiness — briefcase
  <svg key="d" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#F5820B" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /></svg>,
  // Student Employability — rocket
  <svg key="e" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#1D7FC4" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"><path d="M5 15c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /></svg>,
];

const valueIcons = [
  // Excellence — badge
  <svg key="e" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#F5820B" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="9" r="6" /><path d="M8.5 14 7 22l5-3 5 3-1.5-8" /></svg>,
  // Innovation — rocket
  <svg key="i" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#1D7FC4" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"><path d="M5 15c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /></svg>,
  // Integrity — shield check
  <svg key="t" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#5C9026" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>,
  // Collaboration — handshake
  <svg key="c" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#F5820B" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"><path d="M11 17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2h1m8 6 4-4a2.12 2.12 0 0 0-3-3l-5 5m0 0-2 2m2-2 2-2M8 13l6.5-6.5a2.12 2.12 0 0 1 3 3L12 15" /></svg>,
  // Student Success — graduation cap
  <svg key="s" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#1D7FC4" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"><path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z" /><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" /></svg>,
];

const AboutPage = () => {
  return (
    <div className="bg-background">
      <Navbar />

      {/* Who We Are */}
      <section className="pt-36 sm:pt-44 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="flex items-center gap-2.5 text-xs font-semibold text-[#F5820B] mb-5">
              <span className="w-7 h-[3px] rounded-full bg-[#F5820B]" />
              About Us
            </p>
            <h1 className="text-3xl sm:text-5xl font-semibold text-[#13294B] tracking-tight mb-6">
              Who We Are
            </h1>
            <p className="text-sm sm:text-[15px] text-stone-600 leading-relaxed mb-4">
              {company.name} is a technology-focused training and skilling organization
              committed to bridging the gap between academia and industry.
            </p>
            <p className="text-sm sm:text-[15px] text-stone-600 leading-relaxed mb-4">
              We collaborate with engineering and management institutions across India to
              deliver industry-relevant training programs, hands-on learning experiences
              and globally recognized certification opportunities.
            </p>
            <p className="text-sm sm:text-[15px] text-stone-600 leading-relaxed">
              Our focus is to equip students with the technical skills, practical knowledge
              and industry exposure required to succeed in today's competitive job market.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden border-[3px] border-[#1D7FC4]/60 shadow-[0_24px_60px_-24px_rgba(19,41,75,0.35)]">
              <img src="/images/nextgen.png" alt="NextGen Scholars Academy Private Limited" className="w-full aspect-video object-cover" />
            </div>
            <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-white rounded-full px-3.5 py-1.5 shadow-md">
              <svg className="w-3.5 h-3.5 text-[#F5820B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-[11px] font-semibold text-[#13294B]">{company.location}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative bg-[#FFF4E8] border border-[#F5820B]/25 rounded-2xl p-8 overflow-hidden"
          >
            <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-[#F5820B]/15 to-transparent" />
            <div className="flex items-center gap-4 mb-4">
              <span className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#F5820B" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" fill="#F5820B" />
                </svg>
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold text-[#13294B]">Our Mission</h2>
            </div>
            <p className="relative text-sm text-stone-700 leading-relaxed">
              To empower students with industry-relevant skills, practical experience and
              globally recognized certifications that enhance their employability and prepare
              them for successful careers in the evolving technology landscape.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative bg-[#EAF3FC] border border-[#1D7FC4]/25 rounded-2xl p-8 overflow-hidden"
          >
            <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-[#1D7FC4]/15 to-transparent" />
            <div className="flex items-center gap-4 mb-4">
              <span className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#1D7FC4" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" /><circle cx="12" cy="12" r="3" />
                </svg>
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold text-[#13294B]">Our Vision</h2>
            </div>
            <p className="relative text-sm text-stone-700 leading-relaxed">
              To become a leading training and skilling partner for educational institutions
              across India, creating a future-ready workforce equipped with the knowledge,
              skills and capabilities to meet global industry demands.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-4 text-2xl sm:text-3xl font-semibold text-[#13294B] tracking-tight"
            >
              <span className="w-10 h-[3px] rounded-full bg-[#F5820B]" />
              Our Key Highlights
              <span className="w-10 h-[3px] rounded-full bg-[#F5820B]" />
            </motion.h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-8">
            {highlights.map((highlight, i) => (
              <motion.div
                key={highlight}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex flex-col items-center text-center gap-3"
              >
                <span className="w-14 h-14 rounded-2xl bg-[#F2F7FC] border border-stone-100 flex items-center justify-center">
                  {highlightIcons[i]}
                </span>
                <span className="text-xs sm:text-[13px] font-medium text-[#13294B] leading-snug">
                  {highlight}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-4 text-2xl sm:text-3xl font-semibold text-[#13294B] tracking-tight"
            >
              <span className="w-10 h-[3px] rounded-full bg-[#F5820B]" />
              Our Core Values
              <span className="w-10 h-[3px] rounded-full bg-[#F5820B]" />
            </motion.h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {coreValues.map((value, i) => (
              <motion.div
                key={value.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-white border border-stone-100 rounded-2xl p-6 text-center shadow-[0_10px_30px_-18px_rgba(19,41,75,0.2)] hover:-translate-y-1 transition-transform duration-300"
              >
                <span className="w-12 h-12 rounded-xl bg-[#F2F7FC] flex items-center justify-center mx-auto mb-4">
                  {valueIcons[i]}
                </span>
                <h3 className="text-sm font-semibold text-[#13294B] mb-2">{value.name}</h3>
                <p className="text-[11px] text-stone-500 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
