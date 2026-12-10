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
            className="flex items-center gap-2.5 text-xs font-semibold text-[#F5820B] mb-5"
          >
            <span className="w-7 h-[3px] rounded-full bg-[#F5820B]" />
            Contact Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-2xl sm:text-4xl font-semibold text-[#13294B] tracking-tight leading-tight mb-6"
          >
            Let's Plan Your Next Batch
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
              <a href={`mailto:${company.email}`} className="font-medium text-[#1D7FC4] hover:underline underline-offset-4">
                {company.email}
              </a>
            </div>
            <div>
              <p className="text-[10px] font-mono tracking-widest uppercase text-stone-400 mb-1">Phone</p>
              <a href={`tel:${company.phoneHref}`} className="font-medium text-[#13294B]">{company.phone}</a>
            </div>
            <div>
              <p className="text-[10px] font-mono tracking-widest uppercase text-stone-400 mb-1">Office</p>
              <p className="font-medium text-[#13294B]">{company.location}</p>
            </div>
            <div className="flex gap-3 pt-2">
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center px-5 py-2.5 text-xs font-semibold text-white bg-[#25D366] rounded-lg hover:brightness-95 transition-all"
              >
                WhatsApp
              </a>
              <a
                href={company.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center px-5 py-2.5 text-xs font-semibold text-[#13294B] border border-stone-300 bg-white rounded-lg hover:border-[#13294B] transition-all"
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
          <div className="inline-flex bg-white border border-stone-200 rounded-full p-1 mb-6">
            {(['college', 'student'] as const).map((a) => (
              <button
                key={a}
                onClick={() => setAudience(a)}
                className={`px-5 sm:px-6 py-2.5 text-xs font-semibold rounded-full transition-all ${audience === a ? 'bg-[#13294B] text-white' : 'text-stone-500 hover:text-[#13294B]'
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
