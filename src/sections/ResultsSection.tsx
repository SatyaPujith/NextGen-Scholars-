import { motion } from 'framer-motion';
import { highlight, impactStats } from '../data/site';

const ResultsSection = () => {
  return (
    <section id="results" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#13294B] text-white scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-14">
          {/* Highlight text */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2.5 text-xs font-semibold text-[#F5820B] mb-6"
            >
              <span className="w-7 h-[3px] rounded-full bg-[#F5820B]" />
              Our Impact
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="text-6xl sm:text-7xl font-bold tracking-tight text-white mb-4 tabular-nums">
                {highlight.stat}
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-white/95 mb-4 leading-snug">
                {highlight.title}
              </h2>
              <p className="text-sm text-white/60 leading-relaxed max-w-lg">
                {highlight.description}
              </p>
            </motion.div>
          </div>

          {/* Demo image slot — replace with a real batch photo */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/campus-training.jpg"
                alt="Training classroom at a partner campus"
                className="w-full h-72 sm:h-80 object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 w-24 h-14 bg-[#84C225] rounded-lg" style={{ clipPath: 'polygon(0 0, 100% 0, 70% 100%, 0 100%)' }} />
            <div className="absolute bottom-4 right-4 bg-white rounded-full px-4 py-1.5 shadow-md">
              <span className="text-[11px] font-semibold text-[#13294B]">On-campus delivery</span>
            </div>
          </motion.div>
        </div>

        {/* Numbers */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
          {impactStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-[#13294B] p-7 sm:p-8 text-center"
            >
              <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums mb-1.5">{stat.value}</div>
              <div className="text-[11px] font-medium text-white/50">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
