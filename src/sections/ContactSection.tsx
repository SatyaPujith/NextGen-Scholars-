import { useState } from 'react';
import { motion } from 'framer-motion';
import EnquiryForm from '../components/EnquiryForm';
import { company } from '../data/site';

const ContactSection = () => {
  const [audience, setAudience] = useState<'college' | 'student'>('college');

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
        {/* Left — info */}
        <div className="lg:col-span-2">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 text-[10px] font-mono tracking-[0.3em] uppercase text-[#B08D2E] mb-5"
          >
            <span className="w-8 h-px bg-[#B08D2E]" /> Contact
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-normal tracking-tight text-[#14263F] leading-tight mb-6"
          >
            Let's plan your{' '}
            <span className="font-serif italic text-[#123B70]">next batch</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-sm text-stone-600 leading-relaxed mb-10"
          >
            Colleges receive a structured training proposal within two working days.
            Students get honest guidance on which certification track fits them.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-5 text-sm"
          >
            <div>
              <p className="text-[10px] font-mono tracking-widest uppercase text-stone-400 mb-1">Email</p>
              <a href={`mailto:${company.email}`} className="font-medium text-[#123B70] hover:underline underline-offset-4">
                {company.email}
              </a>
            </div>
            <div>
              <p className="text-[10px] font-mono tracking-widest uppercase text-stone-400 mb-1">Phone</p>
              <a href={`tel:${company.phoneHref}`} className="font-medium text-[#14263F]">{company.phone}</a>
            </div>
            <div>
              <p className="text-[10px] font-mono tracking-widest uppercase text-stone-400 mb-1">Office</p>
              <p className="font-medium text-[#14263F]">{company.location}</p>
            </div>
            <div className="flex gap-3 pt-2">
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center px-5 py-2.5 text-[11px] font-bold tracking-widest uppercase font-mono text-white bg-[#25D366] rounded-full hover:brightness-95 transition-all"
              >
                WhatsApp
              </a>
              <a
                href={company.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center px-5 py-2.5 text-[11px] font-bold tracking-widest uppercase font-mono text-[#14263F] border border-[#E9E4DA] bg-white rounded-full hover:border-[#123B70] hover:text-[#123B70] transition-all"
              >
                LinkedIn
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right — form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="lg:col-span-3"
        >
          <div className="inline-flex bg-white border border-[#E9E4DA] rounded-full p-1 mb-6">
            {(['college', 'student'] as const).map((a) => (
              <button
                key={a}
                onClick={() => setAudience(a)}
                className={`px-5 sm:px-6 py-2.5 text-[11px] font-mono tracking-widest uppercase rounded-full transition-all ${audience === a ? 'bg-[#123B70] text-white' : 'text-stone-500 hover:text-[#14263F]'
                  }`}
              >
                {a === 'college' ? 'I am a College' : 'I am a Student'}
              </button>
            ))}
          </div>
          <EnquiryForm variant={audience} />
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
