import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import EnquiryForm from '../components/EnquiryForm';
import { partnerColleges } from '../data/site';

const offerings = [
  {
    num: '01',
    title: 'Institutional Training',
    desc: 'Semester-long technology training programs delivered on your campus, planned around your academic calendar and examination schedule.',
  },
  {
    num: '02',
    title: 'Certification Programs',
    desc: 'Global certification pathways for SAP, AWS, Salesforce and ServiceNow — including exam vouchers, mock exams and verified result reporting.',
  },
  {
    num: '03',
    title: 'Campus Recruitment Training',
    desc: 'CRT programs covering aptitude, reasoning, competitive programming and full-stack skills, timed to finish before your placement season.',
  },
  {
    num: '04',
    title: 'Customized Programs',
    desc: 'Programs designed around your college\'s requirements — branch, year, student profile, available hours and budget.',
  },
  {
    num: '05',
    title: 'Faculty Collaboration',
    desc: 'Faculty development programs and co-delivered electives that help your professors stay current with the technologies we teach.',
  },
  {
    num: '06',
    title: 'Strategic Partnerships',
    desc: 'Long-term institutional MOUs with a predictable training roadmap, transparent pricing and dedicated program coordination.',
  },
];

const steps = [
  { phase: 'Enquire', desc: 'Share your requirements through the form below' },
  { phase: 'Proposal', desc: 'Receive a structured training proposal within days' },
  { phase: 'MOU', desc: 'Formalize the partnership with clear outcomes' },
  { phase: 'Deliver', desc: 'We run the program on your campus' },
  { phase: 'Report', desc: 'Verified results reach your TPO and management' },
];

const ForCollegesPage = () => {
  return (
    <div className="bg-background">
      <Navbar />

      <PageHero
        label="For Colleges"
        title={
          <>
            Partner with us to make
            <br />
            <span className="font-serif italic text-[#123B70]">your students industry-ready</span>
          </>
        }
        description="NextGen Scholars works with engineering colleges and universities across India as a long-term training, certification and placement-readiness partner. Tell us what your students need — we will build the program around it."
      />

      {/* Offerings */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6">What We Offer Institutions</p>
            <h2 className="text-4xl sm:text-5xl font-normal tracking-tight text-[#172B45]">
              Six ways we work<br />with your college
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-stone-200 border border-stone-200 border-dashed">
            {offerings.map((offering, i) => (
              <motion.div
                key={offering.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="bg-[#fdfcf8] p-8 hover:bg-white transition-colors"
              >
                <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase">{offering.num}</span>
                <h3 className="text-xl font-serif text-[#172B45] mt-4 mb-3">{offering.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{offering.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement steps */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-stone-200 border-dashed">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6">How It Works</p>
            <h2 className="text-4xl sm:text-5xl font-normal tracking-tight text-[#172B45]">
              From enquiry to verified results
            </h2>
          </div>
          <div className="border border-stone-200 border-dashed grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-stone-200 divide-dashed bg-[#fdfcf8]">
            {steps.map((step, i) => (
              <motion.div
                key={step.phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-7"
              >
                <span className="w-8 h-8 rounded-full bg-[#123B70] text-white flex items-center justify-center text-[10px] font-mono font-bold mb-5">
                  {i + 1}
                </span>
                <h3 className="text-lg font-serif text-[#172B45] mb-2">{step.phase}</h3>
                <p className="text-xs text-stone-600 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Existing partners strip */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-stone-200 border-dashed">
        <div className="max-w-7xl mx-auto">
          <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-stone-400 mb-8 text-center">
            Already partnering with
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-6">
            {partnerColleges.slice(0, 7).map((college) => (
              <img
                key={college.name}
                src={college.logo}
                alt={college.fullName}
                className="h-8 sm:h-10 w-auto max-w-[130px] object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>

      {/* College enquiry form */}
      <section id="enquiry" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-stone-200 border-dashed scroll-mt-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-6">College Enquiry Form</p>
            <h2 className="text-3xl sm:text-5xl font-normal tracking-tight text-[#172B45]">
              Request a training proposal
            </h2>
            <p className="text-stone-600 mt-4 text-sm sm:text-base max-w-xl mx-auto">
              Fill in your institution's details and the program you are considering. Our partnerships
              team will respond with a structured proposal within two working days.
            </p>
          </div>
          <EnquiryForm variant="college" />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ForCollegesPage;
