import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import CTASection from '../sections/CTASection';
import { partnerColleges } from '../data/site';

const PartnersPage = () => {
  return (
    <div className="bg-background">
      <Navbar />

      <PageHero
        label="Our Partners"
        title={
          <>
            Institutions that trust us
            <br />
            <span className="font-serif italic text-[#123B70]">with their students</span>
          </>
        }
        description="Long-term training and certification partnerships with engineering colleges and universities across Telangana and Andhra Pradesh."
      />

      {/* Partner grid */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-stone-200 border border-stone-200 border-dashed">
            {partnerColleges.map((college, i) => (
              <motion.div
                key={college.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group bg-[#fdfcf8] p-8 hover:bg-white transition-colors"
              >
                <div className="flex items-center gap-4 mb-6 h-14">
                  <img
                    src={college.logo}
                    alt={college.fullName}
                    className="h-12 w-auto max-w-[200px] object-contain object-left"
                    loading="lazy"
                  />
                </div>
                <div className="mb-6 -mt-3">
                  <h3 className="font-serif text-lg text-[#172B45] leading-tight">{college.name}</h3>
                  <p className="text-xs text-stone-500 mt-1">{college.fullName}</p>
                </div>
                <div className="pt-4 border-t border-stone-200 border-dashed">
                  <p className="text-[10px] font-mono tracking-widest uppercase text-stone-400 mb-1">Collaboration</p>
                  <p className="text-sm text-stone-600">{college.highlight}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs text-stone-400 mt-8 text-center"
          >
            Official institutional logos are published with each college's permission.
          </motion.p>
        </div>
      </section>

      {/* Become a partner */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-stone-200 border-dashed">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6">Become A Partner</p>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-[#172B45] mb-6">
                Your college could be on this list next semester
              </h2>
              <p className="text-stone-600 leading-relaxed text-sm sm:text-base mb-8">
                Partnership starts with a single conversation. Share your training goals and
                academic calendar — we will respond with a structured proposal covering programs,
                batch plans, certification pathways and transparent pricing.
              </p>
              <Link
                to="/for-colleges"
                className="inline-flex items-center gap-2 px-8 py-3.5 text-[11px] font-bold tracking-widest uppercase font-mono text-[#F2F6FC] bg-[#123B70] rounded-full hover:bg-[#0f3159] transition-all"
              >
                Request a Training Proposal →
              </Link>
            </div>
            <div className="bg-[#fdfcf8] border border-stone-200 border-dashed rounded-xl p-8">
              <h3 className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6">Every Partnership Includes</h3>
              <ul className="space-y-4">
                {[
                  'A formal institutional MOU with defined outcomes',
                  'Dedicated program coordinator for your campus',
                  'Batch plans fitted to your academic calendar',
                  'Verified certification results reported to your TPO',
                  'Faculty development and co-delivery options',
                ].map((item) => (
                  <li key={item} className="text-sm text-stone-700 flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#123B70] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default PartnersPage;
