import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import EnquiryForm from '../components/EnquiryForm';
import { company } from '../data/site';

const ContactPage = () => {
  const [audience, setAudience] = useState<'college' | 'student'>('college');

  const contactCards = [
    {
      label: 'Email',
      value: company.email,
      href: `mailto:${company.email}`,
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      ),
    },
    {
      label: 'Phone',
      value: company.phone,
      href: `tel:${company.phoneHref}`,
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      ),
    },
    {
      label: 'Location',
      value: company.location,
      href: 'https://maps.google.com/?q=Hyderabad,Telangana,India',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      ),
    },
  ];

  return (
    <div className="bg-background">
      <Navbar />

      <PageHero
        label="Contact Us"
        title={
          <>
            Let's talk about your
            <br />
            <span className="font-serif italic text-[#123B70]">training goals</span>
          </>
        }
        description="Reach the NextGen Scholars team for college partnerships, student program enquiries or a meeting with our partnerships team."
      />

      {/* Contact cards */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactCards.map((card) => (
            <a
              key={card.label}
              href={card.href}
              target={card.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="group bg-[#fdfcf8] border border-stone-200 border-dashed rounded-xl p-8 hover:bg-white hover:border-[#123B70]/40 transition-all"
            >
              <div className="w-11 h-11 rounded-full bg-[#123B70]/[0.07] border border-[#123B70]/20 flex items-center justify-center text-[#123B70] mb-6 group-hover:bg-[#123B70] group-hover:text-white transition-all">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  {card.icon}
                </svg>
              </div>
              <p className="text-[10px] font-mono tracking-widest uppercase text-stone-400 mb-2">{card.label}</p>
              <p className="text-lg font-medium text-[#172B45] group-hover:text-[#123B70] transition-colors">{card.value}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Form + side panel */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-stone-200 border-dashed">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            {/* Audience toggle */}
            <div className="inline-flex bg-white border border-stone-200 rounded-full p-1 mb-8">
              {(['college', 'student'] as const).map((a) => (
                <button
                  key={a}
                  onClick={() => setAudience(a)}
                  className={`px-6 py-2.5 text-[11px] font-mono tracking-widest uppercase rounded-full transition-all ${audience === a ? 'bg-[#123B70] text-white' : 'text-stone-500 hover:text-[#172B45]'
                    }`}
                >
                  {a === 'college' ? 'I am a College' : 'I am a Student'}
                </button>
              ))}
            </div>
            <EnquiryForm variant={audience} />
          </div>

          {/* Side panel */}
          <div className="space-y-6">
            {/* WhatsApp */}
            <div className="bg-[#fdfcf8] border border-stone-200 border-dashed rounded-xl p-8">
              <h3 className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-4">Fastest Response</h3>
              <p className="text-sm text-stone-600 leading-relaxed mb-6">
                Message us on WhatsApp for quick questions about programs, batches or partnerships.
              </p>
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-[11px] font-bold tracking-widest uppercase font-mono text-white bg-[#25D366] rounded-full hover:brightness-95 transition-all"
              >
                WhatsApp Us →
              </a>
            </div>

            {/* Meeting */}
            <div className="bg-[#123B70] text-white rounded-xl p-8">
              <h3 className="text-[10px] font-mono tracking-[0.3em] uppercase text-white/50 mb-4">Schedule A Meeting</h3>
              <p className="text-sm text-white/70 leading-relaxed mb-6">
                Prefer to talk it through? Book a call or campus visit with our partnerships team —
                we regularly meet principals, HODs and TPOs across Telangana and AP.
              </p>
              <a
                href={`mailto:${company.email}?subject=Meeting%20Request%20—%20NextGen%20Scholars`}
                className="inline-flex items-center gap-2 px-6 py-3 text-[11px] font-bold tracking-widest uppercase font-mono text-[#123B70] bg-white rounded-full hover:bg-[#F2F6FC] transition-all"
              >
                Request a Meeting →
              </a>
            </div>

            {/* Social */}
            <div className="bg-[#fdfcf8] border border-stone-200 border-dashed rounded-xl p-8">
              <h3 className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-4">Follow Us</h3>
              <a
                href={company.linkedin}
                target="_blank"
                rel="noreferrer"
                className="block text-center px-4 py-3 text-xs font-medium text-stone-600 border border-stone-200 rounded-full hover:border-[#123B70] hover:text-[#123B70] transition-all"
              >
                LinkedIn
              </a>
            </div>

            {/* Office */}
            <div className="bg-[#fdfcf8] border border-stone-200 border-dashed rounded-xl p-8">
              <h3 className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#123B70] mb-4">Office</h3>
              <p className="text-sm font-medium text-[#172B45]">{company.location}</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
