import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { domains, programs } from '../data/site';

const ProgramsSection = () => {
  return (
    <section className="bg-background pt-16 pb-16 sm:pt-24 sm:pb-24 border-t border-stone-200 border-dashed">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6"
            >
              Technology Programs
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#172B45]"
            >
              Programs that lead<br />to global certifications
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:max-w-md md:ml-auto"
          >
            <p className="text-stone-600 text-sm md:text-base leading-relaxed mb-4">
              Five domains, one goal — job-ready skills with certification pathways.
              Programs marked with a voucher badge include the official global exam attempt.
            </p>
            <Link
              to="/programs"
              className="text-xs font-mono tracking-widest uppercase text-[#123B70] hover:underline underline-offset-4"
            >
              View complete catalogue →
            </Link>
          </motion.div>
        </div>

        {/* Domain Grid */}
        <div className="border border-stone-200 border-dashed grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 divide-stone-200 divide-dashed">
          {domains.map((domain, index) => {
            const domainPrograms = programs.filter((p) => p.domain === domain.id);
            const isWide = index === 4; // CRT spans wider feel on the last row
            return (
              <motion.div
                key={domain.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className={`group relative p-8 bg-[#fdfcf8] hover:bg-white transition-colors sm:border-r border-stone-200 border-dashed ${index >= 3 ? 'sm:border-t' : ''
                  } ${isWide ? 'lg:col-span-2' : ''}`}
              >
                <div className="flex items-start justify-between mb-8">
                  <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <Link
                    to={`/programs#${domain.id.toLowerCase()}`}
                    aria-label={`Explore ${domain.name}`}
                    className="w-9 h-9 rounded-full border border-[#123B70]/25 flex items-center justify-center text-[#123B70] group-hover:bg-[#123B70] group-hover:text-white transition-all duration-300"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>

                <h3 className="text-2xl font-serif text-[#172B45] mb-3 group-hover:text-[#123B70] transition-colors">
                  {domain.name}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-6">
                  {domain.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {domainPrograms.slice(0, 4).map((p) => (
                    <Link
                      key={p.slug}
                      to={`/programs/${p.slug}`}
                      className="text-[11px] font-medium px-3 py-1.5 rounded-full border border-stone-200 bg-white text-stone-600 hover:border-[#123B70] hover:text-[#123B70] transition-colors"
                    >
                      {p.name}
                    </Link>
                  ))}
                  {domainPrograms.length > 4 && (
                    <span className="text-[11px] px-3 py-1.5 text-stone-400">
                      +{domainPrograms.length - 4} more
                    </span>
                  )}
                </div>

                <Link
                  to={`/programs#${domain.id.toLowerCase()}`}
                  className="text-[11px] font-mono tracking-widest uppercase text-[#123B70] hover:underline underline-offset-4"
                >
                  Explore {domain.id} →
                </Link>
              </motion.div>
            );
          })}

          {/* CTA tile filling the grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="p-8 bg-[#123B70] text-white flex flex-col justify-between sm:border-t border-stone-200 border-dashed"
          >
            <div>
              <span className="text-[10px] font-mono tracking-widest text-white/50 uppercase">For institutions</span>
              <h3 className="text-2xl font-serif mt-6 mb-3">Need a custom program for your college?</h3>
              <p className="text-sm text-white/70 leading-relaxed">
                We design customized training programs based on your college's requirements, academic calendar and student profile.
              </p>
            </div>
            <Link
              to="/for-colleges"
              className="mt-8 inline-flex w-fit items-center gap-2 px-6 py-3 text-[11px] font-bold tracking-widest uppercase font-mono bg-white text-[#123B70] rounded-full hover:bg-[#F2F6FC] transition-colors"
            >
              Request a Proposal →
            </Link>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default ProgramsSection;
