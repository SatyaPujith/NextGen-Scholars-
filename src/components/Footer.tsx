import Logo from './Logo';
import { company } from '../data/site';

const Footer = () => {
  return (
    <footer className="bg-[#0F2A4A] text-white px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="max-w-sm">
            <a href="#top" className="inline-block mb-5">
              <Logo variant="light" />
            </a>
            <p className="text-sm text-white/60 leading-relaxed">
              {company.tagline}. SAP and Salesforce training for colleges and students across India.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-16 sm:gap-24">
            <div>
              <h3 className="text-[10px] font-mono tracking-widest uppercase text-white/40 mb-4">Explore</h3>
              <ul className="space-y-2.5 text-sm">
                <li><a href="#about" className="text-white/70 hover:text-white transition-colors">About</a></li>
                <li><a href="#programs" className="text-white/70 hover:text-white transition-colors">Programs</a></li>
                <li><a href="#results" className="text-white/70 hover:text-white transition-colors">Results</a></li>
                <li><a href="#partners" className="text-white/70 hover:text-white transition-colors">Partners</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-[10px] font-mono tracking-widest uppercase text-white/40 mb-4">Contact</h3>
              <ul className="space-y-2.5 text-sm">
                <li><a href={`mailto:${company.email}`} className="text-white/70 hover:text-white transition-colors">{company.email}</a></li>
                <li><a href={`tel:${company.phoneHref}`} className="text-white/70 hover:text-white transition-colors">{company.phone}</a></li>
                <li><a href={company.linkedin} target="_blank" rel="noreferrer" className="text-white/70 hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href={company.whatsapp} target="_blank" rel="noreferrer" className="text-white/70 hover:text-white transition-colors">WhatsApp</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p className="text-xs text-white/40">{company.location}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
