import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import CTASection from '../sections/CTASection';
import { impactStats } from '../data/site';

const values = [
  {
    num: '01',
    title: 'Outcomes over attendance',
    desc: 'We measure every batch by certifications earned and skills demonstrated — never by hours delivered.',
  },
  {
    num: '02',
    title: 'Industry before curriculum',
    desc: 'Our syllabi start from what employers test for, then fit into the academic calendar — not the other way around.',
  },
  {
    num: '03',
    title: 'Partnerships, not transactions',
    desc: 'We sign long-term MOUs with institutions and stay accountable semester after semester.',
  },
  {
    num: '04',
    title: 'Every student counts',
    desc: 'Readiness is tracked per student, so no one reaches the certification exam or interview unprepared.',
  },
];

const timeline = [
  { phase: 'Discover', desc: 'Understand the college, its students and placement goals' },
  { phase: 'Design', desc: 'Build a program plan mapped to the academic calendar' },
  { phase: 'Deliver', desc: 'Trainer-led sessions with labs, assessments and doubt clinics' },
  { phase: 'Certify', desc: 'Mock exams, vouchers and global certification attempts' },
  { phase: 'Report', desc: 'Verified results shared with HODs, TPOs and management' },
];

const AboutPage = () => {
  return (
    <div className="bg-background">
      <Navbar />

      <PageHero
        label="About Us"
        title={
          <>
            An industry training partner
            <br />
            <span className="font-serif italic text-[#123B70]">built for institutions</span>
          </>
        }
        description="NextGen Scholars Academy Private Limited is an EdTech and corporate training company working with universities, engineering colleges and students across India — delivering industry-focused training, global certification pathways and career readiness programs on campus."
      />

      {/* Vision & Mission */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#123B70] text-white rounded-xl p-8 sm:p-12"
          >
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-white/50 mb-6">Our Vision</p>
            <p className="text-2xl sm:text-3xl font-serif leading-snug">
              An India where every engineering graduate leaves campus with an industry-recognized skill and a global certification.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-[#fdfcf8] border border-stone-200 border-dashed rounded-xl p-8 sm:p-12"
          >
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6">Our Mission</p>
            <p className="text-2xl sm:text-3xl font-serif leading-snug text-[#172B45]">
              To bridge the gap between academia and industry by delivering practitioner-led training, verified certifications and placement readiness — inside the colleges that trust us.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Approach — timeline */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-stone-200 border-dashed">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6">Our Approach</p>
            <h2 className="text-4xl sm:text-5xl font-normal tracking-tight text-[#172B45]">
              How every engagement runs
            </h2>
          </div>
          <div className="border border-stone-200 border-dashed grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-stone-200 divide-dashed bg-[#fdfcf8]">
            {timeline.map((step, i) => (
              <motion.div
                key={step.phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 relative"
              >
                <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-xl font-serif text-[#172B45] mt-4 mb-3">{step.phase}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-stone-200 border-dashed">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 items-end">
            <div>
              <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6">What We Stand For</p>
              <h2 className="text-4xl sm:text-5xl font-normal tracking-tight text-[#172B45]">
                Values that shape<br />every batch
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-stone-200 border border-stone-200 border-dashed">
            {values.map((value, i) => (
              <motion.div
                key={value.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-[#fdfcf8] p-8 sm:p-10"
              >
                <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase">{value.num}</span>
                <h3 className="text-2xl font-serif text-[#172B45] mt-4 mb-3">{value.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact strip */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-stone-200 border-dashed">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="text-center lg:text-left"
              >
                <div className="text-4xl sm:text-5xl font-normal text-[#123B70] tabular-nums mb-2">{stat.value}</div>
                <div className="text-xs font-medium text-stone-500 uppercase tracking-wide whitespace-pre-line">{stat.label}</div>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <Link
              to="/partners"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-[11px] font-bold tracking-widest uppercase font-mono text-[#172B45] border border-stone-300 rounded-full hover:border-[#123B70] hover:text-[#123B70] transition-all"
            >
              Meet Our Partner Colleges →
            </Link>
          </motion.div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default AboutPage;
