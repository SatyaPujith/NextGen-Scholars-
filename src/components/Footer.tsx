import { Link } from 'react-router-dom';
import Logo from './Logo';
import { company, domains, programs } from '../data/site';

const Footer = () => {
  const footerLinks = {
    company: {
      title: 'COMPANY',
      links: [
        { name: 'About Us', href: '/about' },
        { name: 'For Colleges', href: '/for-colleges' },
        { name: 'For Students', href: '/for-students' },
        { name: 'Our Partners', href: '/partners' },
        { name: 'Contact Us', href: '/contact' },
      ],
    },
    programs: {
      title: 'PROGRAMS',
      links: programs
        .filter((p) => p.featured)
        .map((p) => ({ name: p.name, href: `/programs/${p.slug}` }))
        .concat([{ name: 'All Programs', href: '/programs' }]),
    },
    domains: {
      title: 'DOMAINS',
      links: domains.map((d) => ({ name: d.name, href: `/programs#${d.id.toLowerCase()}` })),
    },
    connect: {
      title: 'CONNECT',
      links: [
        { name: 'LinkedIn', href: company.linkedin },
        { name: 'WhatsApp', href: company.whatsapp },
        { name: 'Email Us', href: `mailto:${company.email}` },
      ],
    },
  };

  return (
    <footer
      className="relative z-50 bg-[#0A1F3D] text-white py-12 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/10"
      style={{ backgroundColor: '#0A1F3D', position: 'relative', zIndex: 50 }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-x-8 gap-y-12">
          {/* Logo & Contact */}
          <div className="col-span-2 lg:col-span-2 flex flex-col">
            <Link to="/" className="mb-6">
              <Logo variant="light" />
            </Link>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs mb-8">
              {company.tagline}. Industry-focused training, globally recognized certifications and campus partnerships for colleges and students across India.
            </p>
            <div className="text-sm text-white/70 space-y-2 mt-auto">
              <p>
                <a href={`mailto:${company.email}`} className="hover:text-white transition-colors">{company.email}</a>
              </p>
              <p>
                <a href={`tel:${company.phoneHref}`} className="hover:text-white transition-colors">{company.phone}</a>
              </p>
              <p className="text-white/50">{company.location}</p>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key} className="col-span-1">
              <h3 className="text-[10px] font-mono font-semibold text-white/40 uppercase tracking-widest mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    {link.href.startsWith('http') || link.href.startsWith('mailto') ? (
                      <a
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer"
                        className="text-sm text-white/70 hover:text-white transition-colors"
                      >
                        {link.name}
                      </a>
                    ) : (
                      <Link
                        to={link.href}
                        className="text-sm text-white/70 hover:text-white transition-colors"
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p className="text-[10px] font-mono tracking-widest text-white/30 uppercase">
            {company.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
