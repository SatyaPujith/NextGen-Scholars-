import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import CTASection from '../sections/CTASection';
import { domains, programs, type ProgramDomain } from '../data/site';

const filters: { id: ProgramDomain | 'ALL'; label: string }[] = [
  { id: 'ALL', label: 'All Programs' },
  ...domains.map((d) => ({ id: d.id as ProgramDomain | 'ALL', label: d.name })),
];

const ProgramsPage = () => {
  const [activeFilter, setActiveFilter] = useState<ProgramDomain | 'ALL'>('ALL');

  const visible = activeFilter === 'ALL' ? programs : programs.filter((p) => p.domain === activeFilter);

  return (
    <div className="bg-background">
      <Navbar />

      <PageHero
        label="Programs & Certifications"
        title={
          <>
            The complete
            <br />
            <span className="font-serif italic text-[#123B70]">program catalogue</span>
          </>
        }
        description="Industry training across SAP, AWS, Salesforce, ServiceNow and campus recruitment preparation. Programs marked with a voucher badge include the official global certification exam attempt; others are training-only."
      >
        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 text-[11px] font-mono tracking-wider uppercase rounded-full border transition-all ${activeFilter === filter.id
                ? 'bg-[#123B70] text-white border-[#123B70]'
                : 'bg-white/60 text-stone-600 border-stone-200 hover:border-[#123B70] hover:text-[#123B70]'
                }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </PageHero>

      {/* Program cards grouped by domain */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-20"
            >
              {domains
                .filter((d) => activeFilter === 'ALL' || d.id === activeFilter)
                .map((domain) => {
                  const domainPrograms = visible.filter((p) => p.domain === domain.id);
                  if (domainPrograms.length === 0) return null;
                  return (
                    <div key={domain.id} id={domain.id.toLowerCase()} className="scroll-mt-28">
                      {/* Domain header */}
                      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-6 border-b border-stone-200 border-dashed">
                        <div>
                          <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-3">
                            {domain.id}
                          </p>
                          <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-[#172B45]">
                            {domain.name}
                          </h2>
                        </div>
                        <p className="text-sm text-stone-600 max-w-md leading-relaxed">{domain.description}</p>
                      </div>

                      {/* Cards */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {domainPrograms.map((program, i) => (
                          <motion.div
                            key={program.slug}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.06 }}
                          >
                            <Link
                              to={`/programs/${program.slug}`}
                              className="group flex flex-col h-full bg-[#fdfcf8] border border-stone-200 border-dashed rounded-xl p-7 hover:bg-white hover:border-[#123B70]/40 hover:shadow-sm transition-all"
                            >
                              <div className="flex items-center justify-between mb-6">
                                <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase">
                                  {program.duration} · {program.hours}
                                </span>
                                <span
                                  className={`text-[9px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-full border ${program.includesVoucher
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                    : 'bg-stone-100 text-stone-500 border-stone-200'
                                    }`}
                                >
                                  {program.includesVoucher ? 'Voucher included' : 'Training only'}
                                </span>
                              </div>

                              <h3 className="text-xl font-serif text-[#172B45] group-hover:text-[#123B70] transition-colors mb-2">
                                {program.name}
                              </h3>
                              <p className="text-sm text-stone-600 leading-relaxed mb-6 flex-1">
                                {program.tagline}
                              </p>

                              <div className="pt-4 border-t border-stone-200 border-dashed flex items-center justify-between">
                                <span className="text-[11px] font-mono tracking-widest uppercase text-stone-500">
                                  {program.mode.join(' · ')}
                                </span>
                                <span className="w-8 h-8 rounded-full border border-[#123B70]/25 flex items-center justify-center text-[#123B70] group-hover:bg-[#123B70] group-hover:text-white transition-all">
                                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                  </svg>
                                </span>
                              </div>
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  );
                })}
            </motion.div>
          </AnimatePresence>

          {/* Note */}
          <div className="bg-[#fdfcf8] border border-stone-200 border-dashed rounded-xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex-1">
              <h3 className="text-xl font-serif text-[#172B45] mb-2">Certification vouchers, explained</h3>
              <p className="text-sm text-stone-600 leading-relaxed max-w-2xl">
                Voucher-inclusive programs cover the official global certification exam fee for every enrolled
                student. Training-only programs prepare you for the same exams, with the exam fee paid separately.
                Both receive the same instruction, labs and mock-exam cycle.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex w-fit flex-shrink-0 items-center gap-2 px-6 py-3 text-[11px] font-bold tracking-widest uppercase font-mono text-[#F2F6FC] bg-[#123B70] rounded-full hover:bg-[#0f3159] transition-colors"
            >
              Ask Us Anything →
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default ProgramsPage;
