import { motion } from 'framer-motion';
import { milestone } from '../data/site';

const MilestoneSection = () => {
  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F2F7FC] overflow-hidden">
      {/* Angular accents */}
      <div className="absolute top-0 right-0 w-40 h-24 bg-[#F5820B]/90" style={{ clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0 100%)' }} />
      <div className="absolute bottom-0 left-0 w-40 h-24 bg-[#13294B]" style={{ clipPath: 'polygon(0 0, 100% 0, 70% 100%, 0 100%)' }} />

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14 items-center">
        {/* Award trophy — glass plaque + gold base + laurels (recreated as UI, not an image) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div className="relative flex items-end">
            {/* Left laurel */}
            <svg className="w-8 h-28 sm:w-10 sm:h-36 text-[#D9A521] mr-2 mb-3" fill="currentColor" viewBox="0 0 24 96">
              <path d="M14 4C8 14 4 28 4 48s4 34 10 44c1 1 2.6.6 2.4-.8C14 82 12 66 12 48s2-34 4.4-43.2C16.6 3.4 15 3 14 4z" />
              <ellipse cx="9" cy="20" rx="5" ry="2.4" transform="rotate(-30 9 20)" />
              <ellipse cx="6" cy="38" rx="5" ry="2.4" transform="rotate(-45 6 38)" />
              <ellipse cx="6" cy="58" rx="5" ry="2.4" transform="rotate(-60 6 58)" />
              <ellipse cx="9" cy="76" rx="5" ry="2.4" transform="rotate(-75 9 76)" />
            </svg>

            <div className="text-center">
              {/* Glass plaque */}
              <div
                className="relative bg-gradient-to-b from-white via-white to-[#EAF3FC] border border-stone-200 px-8 sm:px-10 pt-8 pb-6 shadow-[0_24px_50px_-20px_rgba(19,41,75,0.35)]"
                style={{ clipPath: 'polygon(50% 0, 93% 14%, 88% 100%, 12% 100%, 7% 14%)' }}
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-transparent via-[#F5C84C] to-transparent" />
                <img src="/images/nextgen-logo.png" alt="NextGen Scholars Academy" className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-contain mx-auto mb-3" />
                <p className="text-sm font-semibold text-[#13294B]">NextGen Scholars</p>
                <p className="text-[10px] text-stone-500">Academy Private Limited</p>
              </div>
              {/* Gold base */}
              <div className="mx-auto w-44 sm:w-52 h-4 rounded-b-xl bg-gradient-to-b from-[#F5C84C] to-[#C9930A] shadow-md" />
              <div className="mx-auto w-56 sm:w-64 h-2.5 rounded-full bg-gradient-to-b from-[#F5C84C] to-[#B8860B] mt-1" />
            </div>

            {/* Right laurel */}
            <svg className="w-8 h-28 sm:w-10 sm:h-36 text-[#D9A521] ml-2 mb-3 -scale-x-100" fill="currentColor" viewBox="0 0 24 96">
              <path d="M14 4C8 14 4 28 4 48s4 34 10 44c1 1 2.6.6 2.4-.8C14 82 12 66 12 48s2-34 4.4-43.2C16.6 3.4 15 3 14 4z" />
              <ellipse cx="9" cy="20" rx="5" ry="2.4" transform="rotate(-30 9 20)" />
              <ellipse cx="6" cy="38" rx="5" ry="2.4" transform="rotate(-45 6 38)" />
              <ellipse cx="6" cy="58" rx="5" ry="2.4" transform="rotate(-60 6 58)" />
              <ellipse cx="9" cy="76" rx="5" ry="2.4" transform="rotate(-75 9 76)" />
            </svg>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2"
        >
          <p className="flex items-center gap-2.5 text-xs font-semibold text-[#F5820B] mb-4">
            <span className="w-7 h-[3px] rounded-full bg-[#F5820B]" />
            {milestone.label}
          </p>
          <h2 className="text-xl sm:text-3xl font-semibold text-[#13294B] leading-snug mb-4">
            In 2025, NextGen Scholars is one among{' '}
            <span className="inline-block bg-[#13294B] text-[#F5A623] rounded-lg px-3 py-1">
              {milestone.pill}
            </span>
          </h2>
          <p className="text-sm sm:text-[15px] text-stone-600 leading-relaxed mb-3">
            by the <span className="font-semibold text-[#13294B]">Atal Incubation Centre (AIC)</span>, as a part of
            the Government of India's <span className="font-semibold text-[#F5820B]">Startup India</span> program,
            which supports innovative and high-potential startups with incubation, mentorship and seed
            funding to scale their impact.
          </p>
          <p className="text-sm sm:text-[15px] text-stone-600 leading-relaxed mb-6">
            {milestone.note}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center px-5 py-2.5 rounded-full border-2 border-[#84C225] text-[#4E8A10] text-sm font-semibold bg-white">
              #startupindia
            </span>
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-stone-200 shadow-sm text-sm font-semibold text-[#13294B]">
              <svg className="w-4 h-4 text-[#F5820B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z M22 10v6 M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
              </svg>
              {milestone.badge}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MilestoneSection;
