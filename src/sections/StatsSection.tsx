import { motion, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { impactStats } from '../data/site';

// --- Certification Pathway Badges ---
const Badge = ({ label, sub }: { label: string; sub: string }) => (
  <div className="w-14 h-14 rounded-full border border-stone-300 flex flex-col items-center justify-center bg-[#fdfcf8] p-1 leading-tight text-center">
    <span className="text-[9px] font-bold text-[#123B70]">{label}</span>
    <span className="text-[6px] font-mono text-stone-500 uppercase tracking-wide">{sub}</span>
  </div>
);

// --- Animated Counter ---
const Counter = ({ value }: { value: string }) => {
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));
  const suffix = value.replace(/[0-9.]/g, '');
  const decimals = value.includes('.') ? value.split('.')[1].replace(/[^0-9]/g, '').length : 0;

  const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 });
  const display = useTransform(spring, (current) => {
    if (decimals > 0) return current.toFixed(decimals) + suffix;
    return Math.floor(current).toLocaleString() + suffix;
  });

  return (
    <motion.span
      onViewportEnter={() => spring.set(numericValue)}
      viewport={{ once: true, amount: 0.5 }}
    >
      {display}
    </motion.span>
  );
};

const ecosystems = [
  {
    num: '01',
    name: 'College Ecosystem',
    desc: 'Institutional partnerships, training programs, certification pathways and placement preparation — run inside your campus.',
  },
  {
    num: '02',
    name: 'Student Ecosystem',
    desc: 'Learning, hands-on labs, assessments, global certifications and career readiness for every enrolled student.',
  },
  {
    num: '03',
    name: 'Industry Ecosystem',
    desc: 'Technology partners, practitioner trainers, industry mentors and recruitment connections that close the loop.',
  },
];

const StatsSection = () => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-background mb-16 sm:mb-24">
      <div className="max-w-7xl mx-auto">

        {/* --- PART 1: About NextGen Scholars --- */}
        <div className="mb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6"
          >
            About NextGen Scholars
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#172B45] mb-8 max-w-4xl"
          >
            One platform.<br className="hidden sm:block" /> Three ecosystems.
          </motion.h2>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-stone-600 max-w-xl leading-relaxed"
            >
              NextGen Scholars Academy is an industry training, certification and technology
              skill development partner for colleges and students across India — connecting
              institutions, learners and employers in a single ecosystem.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Link
                to="/about"
                className="inline-block bg-[#123B70] hover:bg-[#0f3159] text-[#F2F6FC] px-6 py-3 rounded-full font-medium text-xs tracking-widest uppercase font-mono transition-colors"
              >
                About Us
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Three Ecosystems Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="my-12"
        >
          <div className="border border-dashed border-stone-300 bg-[#fdfcf8] rounded-sm grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-200 divide-dashed overflow-hidden">
            {ecosystems.map((eco, i) => (
              <motion.div
                key={eco.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="p-8 sm:p-10 hover:bg-white transition-colors group"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase">{eco.num}</span>
                  <span className="w-8 h-8 rounded-full border border-[#123B70]/30 flex items-center justify-center text-[#123B70] group-hover:bg-[#123B70] group-hover:text-white transition-colors">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif text-[#172B45] mb-3">{eco.name}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{eco.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Why institutions choose us + badges */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-8 px-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-semibold text-lg text-[#172B45] mb-2">Industry expertise</h3>
            <p className="text-stone-600 text-sm">Trainers with real project experience</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-semibold text-lg text-[#172B45] mb-2">Structured delivery</h3>
            <p className="text-stone-600 text-sm">Batches planned around your calendar</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="font-semibold text-lg text-[#172B45] mb-2">Verified outcomes</h3>
            <p className="text-stone-600 text-sm">Results reported back to your college</p>
          </motion.div>

          {/* Certification pathway badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-3 md:justify-end"
          >
            <Badge label="SAP" sub="pathways" />
            <Badge label="AWS" sub="certified" />
            <Badge label="SF" sub="salesforce" />
            <Badge label="SN" sub="servicenow" />
          </motion.div>
        </div>

        {/* --- PART 2: Impact numbers --- */}
        <div className="mt-40 mb-20 max-w-4xl mx-auto">
          <div className="mb-16">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6"
            >
              Our Impact
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl font-normal tracking-tight text-[#172B45] mb-6"
            >
              Measured in students<br />who walk away certified
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-stone-600 max-w-lg leading-relaxed text-sm sm:text-base"
            >
              Every program we run is accountable to a number — students trained, certifications earned and batches delivered across our partner campuses.
            </motion.p>
          </div>

          <div className="border-t border-stone-800/10">
            <div className="divide-y divide-stone-800/10 border-b border-stone-800/10">
              {impactStats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="grid grid-cols-1 sm:grid-cols-12 py-8 sm:py-10 items-start sm:items-center gap-4"
                >
                  <div className="sm:col-span-5 text-4xl sm:text-5xl md:text-6xl font-normal text-[#123B70] tracking-tight tabular-nums">
                    <Counter value={stat.value} />
                  </div>
                  <div className="sm:col-span-3 text-xs sm:text-sm font-medium text-stone-500 uppercase tracking-wide whitespace-pre-line">
                    {stat.label}
                  </div>
                  <div className="sm:col-span-4 text-xs sm:text-sm text-stone-500 whitespace-pre-line">
                    {stat.desc}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default StatsSection;
