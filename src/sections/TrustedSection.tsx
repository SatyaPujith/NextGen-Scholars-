import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { company } from '../data/site';

const pillars = [
  {
    title: 'Our Vision',
    desc: 'To build a skilled and industry-ready talent pool for a global workforce.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="#F5820B" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" fill="#F5820B" />
      </svg>
    ),
  },
  {
    title: 'Our Mission',
    desc: 'To deliver high-quality, industry-aligned training and certifications in collaboration with academic institutions.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="#5C9026" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 15c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      </svg>
    ),
  },
  {
    title: 'Our Approach',
    desc: 'A practical, hands-on and certification-focused learning experience with real-world relevance.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="#F5820B" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2h1m8 6 4-4a2.12 2.12 0 0 0-3-3l-5 5m0 0-2 2m2-2 2-2M8 13l6.5-6.5a2.12 2.12 0 0 1 3 3L12 15" />
      </svg>
    ),
  },
];

const TrustedSection = () => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-10">
        {/* Left — intro */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="flex items-center gap-2.5 text-xs font-semibold text-[#F5820B] mb-5">
            <span className="w-7 h-[3px] rounded-full bg-[#F5820B]" />
            About NextGen Scholars
          </p>
          <h2 className="text-2xl sm:text-4xl font-semibold text-[#13294B] leading-tight tracking-tight mb-5">
            {company.tagline}
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-7">
            {company.positioning}
          </p>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold text-white bg-[#13294B] rounded-lg hover:bg-[#0E1F3D] transition-colors"
          >
            Know More About Us
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>

        {/* Middle — vision / mission / approach */}
        <div className="flex flex-col justify-center gap-7">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-4"
            >
              <span className="w-11 h-11 rounded-xl bg-[#F2F7FC] border border-stone-100 flex items-center justify-center flex-shrink-0">
                {pillar.icon}
              </span>
              <div>
                <h3 className="text-base font-semibold text-[#13294B] mb-1">{pillar.title}</h3>
                <p className="text-[13px] text-stone-600 leading-relaxed">{pillar.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right — campus photo */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="relative"
        >
          <div className="rounded-2xl overflow-hidden shadow-[0_20px_50px_-24px_rgba(19,41,75,0.35)] h-full min-h-[280px]">
            <img
              src="/images/campus-building.jpg"
              alt="Partner campus"
              className="w-full h-full object-cover"
            />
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
  );
};

export default TrustedSection;
