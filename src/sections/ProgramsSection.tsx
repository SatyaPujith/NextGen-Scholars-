import { motion } from 'framer-motion';
import { domains, programs, certBrands } from '../data/site';

const ProgramsSection = () => {
  return (
    <section id="programs" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 sm:mb-20">
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 text-[10px] font-mono tracking-[0.3em] uppercase text-[#B08D2E] mb-5"
            >
              <span className="w-8 h-px bg-[#B08D2E]" /> Our Programs
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl font-normal tracking-tight text-[#14263F] leading-tight"
            >
              Two tracks. One goal —{' '}
              <span className="font-serif italic text-[#123B70]">certified</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-sm text-stone-600 leading-relaxed md:max-w-sm"
          >
            Every program includes hands-on labs, weekly assessments, mock exams and the
            official certification exam voucher for every enrolled student.
          </motion.p>
        </div>

        {/* Domain groups */}
        <div className="space-y-16">
          {domains.map((domain) => {
            const domainPrograms = programs.filter((p) => p.domain === domain.id);
            const brand = certBrands.find((b) => b.name === domain.name || (domain.id === 'SAP' && b.name === 'SAP'));
            return (
              <div key={domain.id}>
                {/* Domain header */}
                <div className="flex items-center gap-5 mb-8 pb-6 border-b border-[#E9E4DA]">
                  {brand && <img src={brand.logo} alt={brand.name} className="h-8 sm:h-10 w-auto object-contain" />}
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-normal tracking-tight" style={{ color: domain.color }}>
                      {domain.name}
                    </h3>
                    <p className="text-xs text-stone-500 mt-1">
                      {domain.id === 'SAP'
                        ? 'Technical and functional modules on S/4HANA'
                        : 'Administration and development on the world’s #1 CRM'}
                    </p>
                  </div>
                </div>

                {/* Program cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {domainPrograms.map((program, i) => (
                    <motion.a
                      key={program.slug}
                      href="#contact"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.07 }}
                      className="group flex flex-col bg-white border border-[#E9E4DA] rounded-xl p-6 hover:border-[#123B70]/40 hover:shadow-[0_16px_40px_-20px_rgba(18,59,112,0.25)] transition-all duration-300"
                    >
                      <div className="flex items-center justify-between mb-5">
                        <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase">
                          {program.duration}
                        </span>
                        <span
                          className="text-[9px] font-mono tracking-wider uppercase px-2 py-1 rounded-full"
                          style={{
                            color: program.includesVoucher ? '#1E7A46' : '#78716C',
                            backgroundColor: program.includesVoucher ? '#EAF6EF' : '#F5F4F0',
                          }}
                        >
                          {program.includesVoucher ? 'Voucher included' : 'Training only'}
                        </span>
                      </div>
                      <h4 className="text-lg font-medium text-[#14263F] group-hover:text-[#123B70] transition-colors mb-1.5">
                        {program.name}
                      </h4>
                      <p className="text-[13px] text-stone-500 leading-relaxed mb-4 flex-1">{program.tagline}</p>
                      <div className="pt-4 border-t border-[#F0ECE2]">
                        <p className="text-[10px] font-mono tracking-wider uppercase text-stone-400 mb-1">Leads to</p>
                        <p className="text-xs font-medium" style={{ color: domain.color }}>{program.certification}</p>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
