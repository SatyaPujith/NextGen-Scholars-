import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, Navigate, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EnquiryForm from '../components/EnquiryForm';
import { getProgram, programs } from '../data/site';

const ProgramDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const program = slug ? getProgram(slug) : undefined;
  const [openModule, setOpenModule] = useState<number | null>(0);

  if (!program) return <Navigate to="/programs" replace />;

  const related = programs.filter((p) => p.domain === program.domain && p.slug !== program.slug).slice(0, 3);

  const meta = [
    { label: 'Duration', value: program.duration },
    { label: 'Training Hours', value: program.hours },
    { label: 'Training Mode', value: program.mode.join(' · ') },
    { label: 'Certification', value: program.includesVoucher ? 'Voucher included' : 'Training only' },
  ];

  return (
    <div className="bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-36 sm:pt-44 pb-16 px-4 sm:px-6 lg:px-8 bg-background border-b border-stone-200 border-dashed overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.35] pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(#e7e2d5 1px, transparent 1px), linear-gradient(90deg, #e7e2d5 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 0%, black, transparent)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 0%, black, transparent)',
          }}
        />
        <div className="relative max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 text-[10px] font-mono tracking-widest uppercase text-stone-400 mb-8"
          >
            <Link to="/programs" className="hover:text-[#123B70] transition-colors">Programs</Link>
            <span>/</span>
            <span className="text-[#123B70]">{program.domain}</span>
          </motion.nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-wrap items-center gap-3 mb-6"
              >
                <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70]">
                  {program.domain}
                </span>
                <span
                  className={`text-[9px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-full border ${program.includesVoucher
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-stone-100 text-stone-500 border-stone-200'
                    }`}
                >
                  {program.includesVoucher ? 'Certification voucher included' : 'Training only'}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#172B45] leading-[1.1] mb-4"
              >
                {program.name}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-lg font-serif italic text-stone-500 mb-6"
              >
                {program.tagline}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-stone-600 leading-relaxed max-w-2xl"
              >
                {program.overview}
              </motion.p>
            </div>

            {/* Meta card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="bg-[#fdfcf8] border border-stone-200 border-dashed rounded-xl p-6 w-full lg:w-80 flex-shrink-0"
            >
              <div className="space-y-4">
                {meta.map((m) => (
                  <div key={m.label} className="flex justify-between items-baseline gap-4 pb-3 border-b border-stone-200 border-dashed last:border-0 last:pb-0">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-stone-400">{m.label}</span>
                    <span className="text-sm font-medium text-[#172B45] text-right">{m.value}</span>
                  </div>
                ))}
              </div>
              <a
                href="#enquire"
                className="mt-6 w-full inline-flex justify-center items-center gap-2 px-6 py-3 text-[11px] font-bold tracking-widest uppercase font-mono text-[#F2F6FC] bg-[#123B70] rounded-full hover:bg-[#0f3159] transition-colors"
              >
                Enquire Now →
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">

          {/* Left column: syllabus + outcomes */}
          <div className="lg:col-span-2 space-y-16">

            {/* Syllabus accordion */}
            <div>
              <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6">Detailed Syllabus</p>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-[#172B45] mb-8">
                What you will learn
              </h2>
              <div className="border-t border-stone-200">
                {program.syllabus.map((module, index) => (
                  <div key={module.title} className="border-b border-stone-200">
                    <button
                      onClick={() => setOpenModule(openModule === index ? null : index)}
                      className="w-full py-5 flex items-center justify-between text-left group"
                    >
                      <div className="flex items-center gap-4">
                        <span className={`text-sm font-mono ${openModule === index ? 'text-[#123B70] font-bold' : 'text-stone-400'}`}>
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className={`text-base sm:text-lg font-medium transition-colors ${openModule === index ? 'text-[#172B45]' : 'text-stone-500 group-hover:text-[#172B45]'}`}>
                          {module.title}
                        </span>
                      </div>
                      <motion.svg
                        animate={{ rotate: openModule === index ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="w-4 h-4 text-stone-400 flex-shrink-0"
                        fill="none" viewBox="0 0 24 24" stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </motion.svg>
                    </button>
                    <AnimatePresence>
                      {openModule === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <ul className="pb-6 pl-12 space-y-2">
                            {module.topics.map((topic) => (
                              <li key={topic} className="text-sm text-stone-600 flex items-start gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#2676D9] mt-1.5 flex-shrink-0" />
                                {topic}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>

            {/* Learning outcomes */}
            <div>
              <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6">Learning Outcomes</p>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-[#172B45] mb-8">
                What you will walk away with
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {program.outcomes.map((outcome, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="bg-[#fdfcf8] border border-stone-200 border-dashed rounded-lg p-5 flex items-start gap-3"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#123B70] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <p className="text-sm text-stone-700 leading-relaxed">{outcome}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: audience, prerequisites, certification */}
          <div className="space-y-10">
            <div>
              <h3 className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-4">Who This Is For</h3>
              <ul className="space-y-3">
                {program.audience.map((a) => (
                  <li key={a} className="text-sm text-stone-600 flex items-start gap-3 pb-3 border-b border-stone-200 border-dashed last:border-0">
                    <span className="text-[#2676D9] mt-0.5">→</span> {a}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-4">Prerequisites</h3>
              <ul className="space-y-3">
                {program.prerequisites.map((p) => (
                  <li key={p} className="text-sm text-stone-600 flex items-start gap-3 pb-3 border-b border-stone-200 border-dashed last:border-0">
                    <span className="text-[#2676D9] mt-0.5">→</span> {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#123B70] text-white rounded-xl p-6">
              <h3 className="text-[10px] font-mono tracking-[0.3em] uppercase text-white/50 mb-4">Certification Pathway</h3>
              <p className="font-serif text-lg leading-snug mb-4">{program.certification}</p>
              <p className="text-xs text-white/60 leading-relaxed">
                {program.includesVoucher
                  ? 'This program includes the official global certification exam voucher for every enrolled student.'
                  : 'This is a training-only program. The certification exam fee is paid separately when you are ready to attempt it.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquire" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-stone-200 border-dashed scroll-mt-24">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6">Enquire About This Program</p>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-[#172B45]">
              Interested in {program.name}?
            </h2>
            <p className="text-stone-600 mt-4 text-sm sm:text-base">
              Tell us whether you are a student or a college — we will take it from there.
            </p>
          </div>
          <EnquiryForm variant="student" defaultProgram={program.name} />
        </div>
      </section>

      {/* Related programs */}
      {related.length > 0 && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-stone-200 border-dashed">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#172B45] mb-8">
              More in {program.domain}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to={`/programs/${p.slug}`}
                  className="group bg-[#fdfcf8] border border-stone-200 border-dashed rounded-xl p-6 hover:bg-white hover:border-[#123B70]/40 transition-all"
                >
                  <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase">{p.duration} · {p.hours}</span>
                  <h3 className="text-lg font-serif text-[#172B45] group-hover:text-[#123B70] transition-colors mt-3 mb-2">{p.name}</h3>
                  <p className="text-sm text-stone-600">{p.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default ProgramDetailPage;
