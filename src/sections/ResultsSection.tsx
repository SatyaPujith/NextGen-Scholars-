import { motion } from 'framer-motion';
import { highlight, impactStats } from '../data/site';

const ResultsSection = () => {
  return (
    <section id="results" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#0F2A4A] text-white scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Highlight */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 text-[10px] font-mono tracking-[0.3em] uppercase text-[#D9B84A] mb-6"
            >
              <span className="w-8 h-px bg-[#D9B84A]" /> Signature Result
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="text-6xl sm:text-8xl font-light tracking-tight text-white mb-4 tabular-nums">
                {highlight.stat}
              </div>
              <h2 className="text-xl sm:text-2xl font-normal text-white/90 mb-5">
                {highlight.title}
              </h2>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed max-w-lg">
                {highlight.description}
              </p>
            </motion.div>
          </div>

          {/* Numbers */}
          <div className="grid grid-cols-2 gap-px bg-white/10 rounded-xl overflow-hidden border border-white/10">
            {impactStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.08 }}
                className="bg-[#0F2A4A] p-7 sm:p-9"
              >
                <div className="text-3xl sm:text-4xl font-semibold text-white tabular-nums mb-2">{stat.value}</div>
                <div className="text-[10px] font-mono tracking-wider uppercase text-white/50 whitespace-pre-line leading-tight">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
