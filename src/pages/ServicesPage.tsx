import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TrackCards from '../components/TrackCards';
import { offers, services } from '../data/site';

const offerIcons = [
  <svg key="t" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="#13294B" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z" /><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" /></svg>,
  <svg key="c" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="#1D7FC4" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="9" r="6" /><path d="M8.5 14 7 22l5-3 5 3-1.5-8" /></svg>,
  <svg key="h" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="#5C9026" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="14" rx="2" /><path d="m9 9-2 2 2 2m6-4 2 2-2 2" /></svg>,
  <svg key="e" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="#F5820B" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
  <svg key="p" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="#13294B" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /></svg>,
];

const ServicesPage = () => {
  return (
    <div className="bg-background">
      <Navbar />

      {/* Services hero */}
      <section className="relative pt-36 sm:pt-44 pb-14 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="flex items-center gap-2.5 text-xs font-semibold text-[#F5820B] mb-5">
              <span className="w-7 h-[3px] rounded-full bg-[#F5820B]" />
              Our Services
            </p>
            <h1 className="text-3xl sm:text-5xl font-semibold text-[#13294B] tracking-tight leading-tight mb-5">
              Industry-Aligned Training and{' '}
              <span className="text-[#1D7FC4]">Certification Services</span>
            </h1>
            <p className="text-sm sm:text-[15px] text-stone-600 leading-relaxed max-w-lg">
              We offer industry-relevant training programs, global certification
              opportunities and career-readiness solutions to empower students with the
              skills needed for today's technology careers.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative hidden lg:block"
          >
            {/* Big orange arc sweeping behind the photo — matches the reference design */}
            <div className="absolute -top-14 -right-14 w-72 h-72 rounded-full border-[12px] border-[#F5820B]" />
            <div className="relative rounded-3xl overflow-hidden h-72 shadow-[0_24px_60px_-24px_rgba(19,41,75,0.35)]">
              <img src="/images/services-students.jpg" alt="Students learning together in a training session" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Training & certification programs */}
      <section className="pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 text-xl sm:text-3xl font-semibold text-[#13294B] tracking-tight text-center mb-12"
          >
            <span className="hidden sm:block w-12 h-[3px] rounded-full bg-[#F5820B]" />
            Our Training & Certification Programs
            <span className="hidden sm:block w-12 h-[3px] rounded-full bg-[#F5820B]" />
          </motion.h2>

          <TrackCards />
        </div>
      </section>

      {/* What we offer */}
      <section className="pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl border border-stone-100 shadow-[0_20px_50px_-24px_rgba(19,41,75,0.2)] px-6 sm:px-10 py-10"
          >
            <h2 className="flex items-center justify-center gap-4 text-xl sm:text-2xl font-semibold text-[#13294B] tracking-tight text-center mb-10">
              <span className="hidden sm:block w-10 h-[3px] rounded-full bg-[#F5820B]" />
              What We Offer
              <span className="hidden sm:block w-10 h-[3px] rounded-full bg-[#F5820B]" />
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
              {offers.map((offer, i) => (
                <div key={offer} className="flex flex-col items-center text-center gap-3">
                  <span className="w-14 h-14 rounded-2xl bg-[#F2F7FC] flex items-center justify-center">
                    {offerIcons[i]}
                  </span>
                  <span className="text-xs sm:text-[13px] font-medium text-[#13294B] leading-snug">{offer}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services list */}
      <section className="pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl sm:text-3xl font-semibold text-[#13294B] tracking-tight mb-10">
            Our Services
          </h2>
          <div className="space-y-4">
            {services.map((service, i) => (
              <motion.div
                key={service.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-5 bg-white border border-stone-100 rounded-2xl p-6 sm:p-7 hover:border-[#1D7FC4]/40 hover:shadow-[0_16px_40px_-20px_rgba(19,41,75,0.2)] transition-all"
              >
                <span className="w-10 h-10 rounded-full bg-[#13294B] text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {service.num}
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#13294B] mb-1.5">{service.title}</h3>
                  <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry experts band */}
      <section className="pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="flex items-center gap-2.5 text-xs font-semibold text-[#F5820B] mb-5">
              <span className="w-7 h-[3px] rounded-full bg-[#F5820B]" />
              Expert Trainers
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold text-[#13294B] tracking-tight leading-tight mb-5">
              Training with Real-Time Industry Experts
            </h2>
            <p className="text-sm sm:text-[15px] text-stone-600 leading-relaxed mb-4">
              Learn from experienced professionals working in various{' '}
              <span className="inline-block bg-[#F5820B] text-white text-xs font-semibold rounded px-2 py-0.5">Product-Based</span>{' '}
              and{' '}
              <span className="inline-block bg-[#F5820B] text-white text-xs font-semibold rounded px-2 py-0.5">Service-Based</span>{' '}
              companies.
            </p>
            <p className="text-sm sm:text-[15px] text-stone-600 leading-relaxed">
              Every session is delivered by practitioners who bring live project experience
              into the classroom — not just slides.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative"
          >
            {/* Orange arc behind photo corner */}
            <div className="absolute -top-10 -right-10 w-52 h-52 rounded-full border-[10px] border-[#F5820B]" />
            <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_60px_-24px_rgba(19,41,75,0.35)]">
              <img src="/images/training-classroom.jpg" alt="Industry expert training session" className="w-full h-72 sm:h-80 object-cover" />
            </div>
            <div className="absolute -bottom-5 left-5 right-5 flex gap-3">
              <span className="flex-1 inline-flex items-center justify-center gap-2 bg-white rounded-xl shadow-lg px-3 py-3 text-xs font-semibold text-[#13294B]">
                <svg className="w-4 h-4 text-[#1D7FC4]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><rect x="2" y="4" width="20" height="14" rx="2" /><path d="m9 9-2 2 2 2m6-4 2 2-2 2" /></svg>
                Product-Based Companies
              </span>
              <span className="flex-1 inline-flex items-center justify-center gap-2 bg-white rounded-xl shadow-lg px-3 py-3 text-xs font-semibold text-[#13294B]">
                <svg className="w-4 h-4 text-[#F5820B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                Service-Based Companies
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;
