import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import EnquiryForm from '../components/EnquiryForm';
import { programs, testimonials } from '../data/site';

const benefits = [
  {
    num: '01',
    title: 'Learn on real environments',
    desc: 'Practice on live SAP landscapes, AWS accounts, Salesforce orgs and ServiceNow instances — the same tools you will use at work.',
  },
  {
    num: '02',
    title: 'Earn global certifications',
    desc: 'Walk out with credentials from SAP, AWS, Salesforce or ServiceNow that recruiters recognize anywhere in the world.',
  },
  {
    num: '03',
    title: 'Train without leaving campus',
    desc: 'Programs run inside your college, in sync with your academic calendar — no travel, no disruption.',
  },
  {
    num: '04',
    title: 'Get placement-ready',
    desc: 'Aptitude, coding practice, mock interviews and resume support through our campus recruitment training.',
  },
];

const journey = [
  { step: 'Choose', desc: 'Pick a technology track with guidance from our counselors' },
  { step: 'Learn', desc: 'Attend trainer-led sessions and hands-on labs on campus' },
  { step: 'Practice', desc: 'Weekly assessments and mock certification exams' },
  { step: 'Certify', desc: 'Attempt the global exam with an included voucher' },
  { step: 'Succeed', desc: 'Add a verified certification to your placement profile' },
];

const studentQuotes = [testimonials[2], testimonials[4]];

const ForStudentsPage = () => {
  const featuredPrograms = programs.filter((p) => p.featured);

  return (
    <div className="bg-background">
      <Navbar />

      <PageHero
        label="For Students"
        title={
          <>
            Your first global certification
            <br />
            <span className="font-serif italic text-[#123B70]">starts on your own campus</span>
          </>
        }
        description="Join industry-focused training programs in SAP, AWS, Salesforce and ServiceNow — delivered in your college, with hands-on labs, mock exams and certification vouchers."
      >
        <Link
          to="/programs"
          className="inline-flex items-center gap-2 px-8 py-3.5 text-[11px] font-bold tracking-widest uppercase font-mono text-[#F2F6FC] bg-[#123B70] rounded-full hover:bg-[#0f3159] transition-all"
        >
          Explore Programs →
        </Link>
      </PageHero>

      {/* Benefits */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6">Why Students Choose Us</p>
            <h2 className="text-4xl sm:text-5xl font-normal tracking-tight text-[#172B45]">
              Built around your<br />placement season
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-stone-200 border border-stone-200 border-dashed">
            {benefits.map((b, i) => (
              <motion.div
                key={b.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-[#fdfcf8] p-8 sm:p-10"
              >
                <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase">{b.num}</span>
                <h3 className="text-2xl font-serif text-[#172B45] mt-4 mb-3">{b.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certification journey */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-stone-200 border-dashed">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6">Your Journey</p>
            <h2 className="text-4xl sm:text-5xl font-normal tracking-tight text-[#172B45]">
              Five steps to certified
            </h2>
          </div>
          <div className="border border-stone-200 border-dashed grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-stone-200 divide-dashed bg-[#fdfcf8]">
            {journey.map((j, i) => (
              <motion.div
                key={j.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-7"
              >
                <span className="w-8 h-8 rounded-full border border-[#123B70] text-[#123B70] flex items-center justify-center text-[10px] font-mono font-bold mb-5">
                  {i + 1}
                </span>
                <h3 className="text-lg font-serif text-[#172B45] mb-2">{j.step}</h3>
                <p className="text-xs text-stone-600 leading-relaxed">{j.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular programs */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-stone-200 border-dashed">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6">Popular With Students</p>
              <h2 className="text-4xl sm:text-5xl font-normal tracking-tight text-[#172B45]">
                Start with these tracks
              </h2>
            </div>
            <Link to="/programs" className="text-xs font-mono tracking-widest uppercase text-[#123B70] hover:underline underline-offset-4">
              Full catalogue →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPrograms.map((p, i) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  to={`/programs/${p.slug}`}
                  className="group block h-full bg-[#fdfcf8] border border-stone-200 border-dashed rounded-xl p-7 hover:bg-white hover:border-[#123B70]/40 transition-all"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase">{p.domain}</span>
                    {p.includesVoucher && (
                      <span className="text-[9px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Voucher included
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-serif text-[#172B45] group-hover:text-[#123B70] transition-colors mb-2">{p.name}</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{p.tagline}</p>
                  <p className="text-[11px] font-mono tracking-widest uppercase text-stone-400 mt-6">{p.duration} · {p.hours}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Student voices */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-stone-200 border-dashed">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6">Student Voices</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {studentQuotes.map((t, i) => (
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#fdfcf8] border border-stone-200 border-dashed rounded-xl p-8"
              >
                <p className="text-lg font-serif text-[#172B45] leading-relaxed mb-6">"{t.quote}"</p>
                <footer className="text-xs text-stone-500">
                  <span className="font-semibold text-[#172B45]">{t.name}</span> · {t.role} · {t.org}
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Student portal teaser */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-stone-200 border-dashed">
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#0A1F3D] rounded-2xl p-8 sm:p-14 text-white relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
            <div className="relative">
              <span className="text-[9px] font-mono tracking-widest uppercase px-3 py-1.5 rounded-full border border-[#2676D9] text-[#7FB0F0]">
                Coming Soon
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif mt-8 mb-4">The Student Portal</h2>
              <p className="text-white/60 max-w-2xl leading-relaxed text-sm sm:text-base mb-8">
                One login for your enrolled courses, learning materials, recorded sessions, assignments,
                coding practice, progress tracking and certification status. Your certificates and
                achievements, always in one place.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                {['Courses & materials', 'Coding practice', 'Progress tracking', 'Certificates'].map((f) => (
                  <div key={f} className="border border-white/15 border-dashed rounded-lg px-3 py-4 text-xs text-white/70">
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student enquiry */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-stone-200 border-dashed">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6">Student Enquiry</p>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-[#172B45]">
              Not sure which track fits you?
            </h2>
            <p className="text-stone-600 mt-4 text-sm sm:text-base">
              Tell us about yourself and we will help you choose the right program for your branch and goals.
            </p>
          </div>
          <EnquiryForm variant="student" />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ForStudentsPage;
