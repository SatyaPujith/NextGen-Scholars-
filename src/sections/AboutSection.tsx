import { motion } from 'framer-motion';

const points = [
  {
    num: '01',
    title: 'We come to your campus',
    desc: 'Industry trainers deliver the full program inside your college, planned around your academic calendar.',
  },
  {
    num: '02',
    title: 'Certification-first training',
    desc: 'Every hour is mapped to the official SAP and Salesforce exam blueprints, with hands-on labs from day one.',
  },
  {
    num: '03',
    title: 'Verified results',
    desc: 'Mock exams until every student is ready, then official vouchers — with results reported back to your placement cell.',
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#E9E4DA] scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-14 sm:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 text-[10px] font-mono tracking-[0.3em] uppercase text-[#B08D2E] mb-5"
          >
            <span className="w-8 h-px bg-[#B08D2E]" /> What We Do
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-normal tracking-tight text-[#14263F] leading-tight"
          >
            Training that ends in a{' '}
            <span className="font-serif italic text-[#123B70]">certificate</span>,
            not just attendance
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-10">
          {points.map((point, i) => (
            <motion.div
              key={point.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="border-t-2 border-[#123B70] pt-6"
            >
              <span className="text-[11px] font-mono tracking-widest text-[#B08D2E]">{point.num}</span>
              <h3 className="text-xl font-medium text-[#14263F] mt-3 mb-3">{point.title}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">{point.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
