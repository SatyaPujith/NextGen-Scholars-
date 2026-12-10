import { motion } from 'framer-motion';
import { partnerColleges } from '../data/site';

/** Partnered college logos scrolling left in a limited, masked track */
const PartnerMarquee = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="relative max-w-5xl mx-auto px-4"
    >
      <div
        className="overflow-hidden py-2"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
        }}
      >
        <div className="flex items-center gap-14 sm:gap-20 w-max animate-scroll-left">
          {[...partnerColleges, ...partnerColleges].map((college, i) => (
            <img
              key={i}
              src={college.logo}
              alt={college.fullName}
              title={college.fullName}
              className="h-10 sm:h-12 w-auto max-w-[150px] object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300 flex-shrink-0"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default PartnerMarquee;
