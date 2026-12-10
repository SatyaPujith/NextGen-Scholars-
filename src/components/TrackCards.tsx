import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { tracks } from '../data/site';

const tints: Record<string, { bg: string; wave: string }> = {
  sap: { bg: '#EAF3FC', wave: '#BFDDF5' },
  aws: { bg: '#FFF4E8', wave: '#FBDCB8' },
  salesforce: { bg: '#EAF3FC', wave: '#BFDDF5' },
  servicenow: { bg: '#EDF7E8', wave: '#CFE8C0' },
  crt: { bg: '#F3EEFB', wave: '#DCCFF3' },
};

/** The 5 tinted program track cards (SAP, AWS, Salesforce, ServiceNow, CRT) */
const TrackCards = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
      {tracks.map((track, i) => {
        const tint = tints[track.id];
        return (
          <motion.div
            key={track.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
          >
            <Link
              to="/services"
              className="relative h-full flex flex-col rounded-2xl border-2 pt-8 pb-10 px-4 text-center overflow-hidden hover:-translate-y-1.5 hover:shadow-[0_20px_44px_-20px_rgba(19,41,75,0.25)] transition-all duration-300"
              style={{ borderColor: track.border, backgroundColor: tint.bg }}
            >
              {/* wave */}
              <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 200 30" preserveAspectRatio="none">
                <path d="M0 20 Q50 5 100 18 T200 14 V30 H0 Z" fill={tint.wave} />
              </svg>
              <div className="relative h-12 flex items-center justify-center mb-4">
                {track.logo ? (
                  <img src={track.logo} alt={track.title} className="h-9 sm:h-10 w-auto object-contain" />
                ) : (
                  <span
                    className="w-11 h-11 rounded-xl flex items-center justify-center shadow-sm"
                    style={{ backgroundColor: track.text }}
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
                    </svg>
                  </span>
                )}
              </div>
              <h3 className="relative text-sm sm:text-base font-semibold text-[#13294B] leading-snug">
                {track.id === 'crt' ? 'CRT' : track.title}
              </h3>
              {track.id === 'crt' && (
                <p className="relative text-[10px] text-stone-500 mt-1">(Campus Recruitment Training)</p>
              )}
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
};

export default TrackCards;
