import { Link } from 'react-router-dom';
import Logo from './Logo';
import { company } from '../data/site';

const Footer = () => {
  return (
    <footer className="bg-[#13294B] text-white px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="max-w-sm">
            <Link to="/" className="inline-block mb-5">
              <Logo variant="light" />
            </Link>
            <p className="text-sm text-white/60 leading-relaxed">
              {company.tagline}. Training and certification programs for colleges and students across India.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-16 sm:gap-24">
            <div>
              <h3 className="text-[10px] font-mono tracking-widest uppercase text-white/40 mb-4">Explore</h3>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/" className="text-white/70 hover:text-white transition-colors">Home</Link></li>
                <li><Link to="/about" className="text-white/70 hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/services" className="text-white/70 hover:text-white transition-colors">Services</Link></li>
                <li><Link to="/partner-colleges" className="text-white/70 hover:text-white transition-colors">Partner Colleges</Link></li>
                <li><Link to="/contact" className="text-white/70 hover:text-white transition-colors">Contact Us</Link></li>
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
