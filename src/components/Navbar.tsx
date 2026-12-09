import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { domains, programs } from '../data/site';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setProgramsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'ABOUT US', href: '/about' },
    { name: 'FOR COLLEGES', href: '/for-colleges' },
    { name: 'FOR STUDENTS', href: '/for-students' },
    { name: 'PARTNERS', href: '/partners' },
    { name: 'CONTACT', href: '/contact' },
  ];

  // Domain dropdown cards — animated SVG mechanism per domain
  const domainCards = domains.map((domain) => ({
    num: String(domains.indexOf(domain) + 1),
    name: domain.id === 'CRT' ? 'CRT' : domain.name.toUpperCase(),
    desc: domain.id === 'SAP'
      ? 'Enterprise ERP skills'
      : domain.id === 'AWS'
        ? 'Cloud architecture fluency'
        : domain.id === 'Salesforce'
          ? 'CRM platform mastery'
          : domain.id === 'ServiceNow'
            ? 'ITSM platform expertise'
            : 'Placement readiness',
    href: `/programs#${domain.id.toLowerCase()}`,
    items: programs.filter((p) => p.domain === domain.id).slice(0, 3).map((p) => ({ name: p.name, href: `/programs/${p.slug}` })),
  }));

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || mobileMenuOpen
        ? 'bg-white/95 backdrop-blur-md border-b border-border shadow-sm'
        : 'bg-transparent'
        }`}
    >
      <nav className="w-full px-4 sm:px-8 relative">
        <div className="flex items-center justify-between h-16 sm:h-[72px] relative z-50">
          {/* Left - Logo */}
          <Link to="/" className="flex-shrink-0">
            <Logo />
          </Link>

          {/* Center - Navigation Links - Hidden on mobile */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8 h-full absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <button
              onMouseEnter={() => setProgramsOpen(true)}
              className={`group flex items-center space-x-1 text-[11px] font-medium tracking-wider transition-colors h-full outline-none ${programsOpen ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
            >
              <span>PROGRAMS</span>
              <motion.svg
                animate={{ rotate: programsOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="w-3 h-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </motion.svg>
            </button>

            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-[11px] font-medium tracking-wider text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right - CTAs */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-foreground hover:bg-muted rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>
            <a
              href="tel:+919494670153"
              className="hidden xl:flex items-center space-x-2 text-[11px] font-medium tracking-wider text-muted-foreground hover:text-foreground transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>+91 94946 70153</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center px-5 sm:px-6 py-2.5 text-[11px] font-bold tracking-widest text-[#F2F6FC] bg-[#123B70] rounded-full hover:bg-[#0f3159] transition-colors uppercase font-mono"
            >
              ENQUIRE NOW
            </Link>
          </div>
        </div>

        {/* Programs Mega Dropdown — animated SVG mechanisms */}
        <AnimatePresence>
          {programsOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              onMouseLeave={() => setProgramsOpen(false)}
              className="absolute left-0 right-0 top-full pt-0 z-40 hidden lg:block"
            >
              <div className="bg-[#FDFCF8] rounded-b-2xl shadow-[0_40px_60px_-15px_rgba(0,0,0,0.1)] border-x border-b border-stone-100 overflow-hidden w-full">
                <div className="px-8 pb-12 pt-10">
                  <div className="grid grid-cols-3 xl:grid-cols-5 gap-x-12 gap-y-12">
                    {domainCards.map((card, index) => (
                      <motion.div
                        key={card.name}
                        initial="idle"
                        whileHover="hover"
                        className="flex flex-col group cursor-pointer"
                      >
                        {/* Top Section: Animated SVG mechanism */}
                        <div className="h-40 relative flex items-center justify-center mb-6">
                          <motion.svg
                            viewBox="0 0 200 200"
                            className="w-full h-full text-[#172B45]"
                            style={{ overflow: 'visible' }}
                          >
                            {index === 0 && ( // SAP: Rough Polygons
                              <g opacity="0.8">
                                <g transform="translate(100, 80)">
                                  <motion.path
                                    d="M-15,-25 L10,-30 L25,-15 L30,5 L20,25 L-5,30 L-25,20 L-30,-5 Z"
                                    fill="none" stroke="currentColor" strokeWidth="0.5"
                                    variants={{
                                      idle: { rotate: 0, transition: { duration: 0 } },
                                      hover: { rotate: 360 }
                                    }}
                                    transition={{ duration: 6, ease: 'linear', repeat: Infinity }}
                                  />
                                  <path d="M0 -5 V5 M-5 0 H5" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                                </g>
                                <g transform="translate(70, 125)">
                                  <motion.path
                                    d="M-10,-15 L10,-10 L15,5 L10,15 L-5,20 L-15,10 L-20,-5 Z"
                                    fill="none" stroke="currentColor" strokeWidth="0.5"
                                    variants={{
                                      idle: { rotate: 0, transition: { duration: 0 } },
                                      hover: { rotate: -360 }
                                    }}
                                    transition={{ duration: 5, ease: 'linear', repeat: Infinity }}
                                  />
                                  <path d="M0 -5 V5 M-5 0 H5" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                                </g>
                                <g transform="translate(130, 125)">
                                  <motion.path
                                    d="M-5,-20 L15,-15 L20,0 L15,15 L0,20 L-15,10 L-20,-10 Z"
                                    fill="none" stroke="currentColor" strokeWidth="0.5"
                                    variants={{
                                      idle: { rotate: 0, transition: { duration: 0 } },
                                      hover: { rotate: -360 }
                                    }}
                                    transition={{ duration: 5, ease: 'linear', repeat: Infinity }}
                                  />
                                  <path d="M0 -5 V5 M-5 0 H5" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                                </g>
                                <path d="M100 80 L70 125 L130 125 Z" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.1" />
                              </g>
                            )}

                            {index === 1 && ( // AWS: Dashed Circles
                              <g opacity="0.8">
                                <g transform="translate(100, 80)">
                                  <motion.circle
                                    cx="0" cy="0" r="35" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4"
                                    variants={{
                                      idle: { rotate: 0, transition: { duration: 0 } },
                                      hover: { rotate: 360 }
                                    }}
                                    transition={{ duration: 8, ease: 'linear', repeat: Infinity }}
                                  />
                                  <path d="M0 -5 V5 M-5 0 H5" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                                </g>
                                <g transform="translate(75, 120)">
                                  <motion.circle
                                    cx="0" cy="0" r="30" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4"
                                    variants={{
                                      idle: { rotate: 0, transition: { duration: 0 } },
                                      hover: { rotate: -360 }
                                    }}
                                    transition={{ duration: 6, ease: 'linear', repeat: Infinity }}
                                  />
                                  <path d="M0 -5 V5 M-5 0 H5" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                                </g>
                                <g transform="translate(125, 120)">
                                  <motion.circle
                                    cx="0" cy="0" r="30" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4"
                                    variants={{
                                      idle: { rotate: 0, transition: { duration: 0 } },
                                      hover: { rotate: -360 }
                                    }}
                                    transition={{ duration: 6, ease: 'linear', repeat: Infinity }}
                                  />
                                  <path d="M0 -5 V5 M-5 0 H5" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                                </g>
                              </g>
                            )}

                            {index === 2 && ( // SALESFORCE: Gears
                              <g opacity="0.8">
                                <g transform="translate(100, 100)">
                                  <motion.g
                                    variants={{
                                      idle: { rotate: 0, transition: { duration: 0 } },
                                      hover: { rotate: 360 }
                                    }}
                                    transition={{ duration: 5, ease: 'linear', repeat: Infinity }}
                                  >
                                    <circle cx="0" cy="0" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                                    {[...Array(8)].map((_, i) => (
                                      <line
                                        key={i}
                                        x1="0" y1="-40" x2="0" y2="-35"
                                        stroke="currentColor" strokeWidth="1"
                                        transform={`rotate(${i * 45})`}
                                      />
                                    ))}
                                  </motion.g>
                                  <path d="M0 -5 V5 M-5 0 H5" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                                </g>
                                <g transform="translate(145, 70)">
                                  <motion.g
                                    variants={{
                                      idle: { rotate: 0, transition: { duration: 0 } },
                                      hover: { rotate: -360 }
                                    }}
                                    transition={{ duration: 4, ease: 'linear', repeat: Infinity }}
                                  >
                                    <circle cx="0" cy="0" r="18" fill="none" stroke="currentColor" strokeWidth="0.5" />
                                    {[...Array(6)].map((_, i) => (
                                      <line
                                        key={i}
                                        x1="0" y1="-18" x2="0" y2="-14"
                                        stroke="currentColor" strokeWidth="1"
                                        transform={`rotate(${i * 60})`}
                                      />
                                    ))}
                                  </motion.g>
                                  <path d="M0 -5 V5 M-5 0 H5" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                                </g>
                                <g transform="translate(100, 155)">
                                  <motion.g
                                    variants={{
                                      idle: { rotate: 0, transition: { duration: 0 } },
                                      hover: { rotate: -360 }
                                    }}
                                    transition={{ duration: 4, ease: 'linear', repeat: Infinity }}
                                  >
                                    <circle cx="0" cy="0" r="15" fill="none" stroke="currentColor" strokeWidth="0.5" />
                                    <line x1="0" y1="-15" x2="0" y2="-11" stroke="currentColor" strokeWidth="1" />
                                    <line x1="0" y1="15" x2="0" y2="11" stroke="currentColor" strokeWidth="1" />
                                    <line x1="-15" y1="0" x2="-11" y2="0" stroke="currentColor" strokeWidth="1" />
                                    <line x1="15" y1="0" x2="11" y2="0" stroke="currentColor" strokeWidth="1" />
                                  </motion.g>
                                  <path d="M0 -5 V5 M-5 0 H5" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                                </g>
                              </g>
                            )}

                            {index === 3 && ( // SERVICENOW: Concentric Rings
                              <g opacity="0.8">
                                <g transform="translate(100, 100)">
                                  <motion.circle
                                    cx="0" cy="0" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="8 4"
                                    variants={{
                                      idle: { rotate: 0, transition: { duration: 0 } },
                                      hover: { rotate: 360 }
                                    }}
                                    transition={{ duration: 10, ease: 'linear', repeat: Infinity }}
                                  />
                                  <motion.circle
                                    cx="0" cy="0" r="28" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2"
                                    variants={{
                                      idle: { rotate: 0, transition: { duration: 0 } },
                                      hover: { rotate: -360 }
                                    }}
                                    transition={{ duration: 8, ease: 'linear', repeat: Infinity }}
                                  />
                                  <path d="M0 -5 V5 M-5 0 H5" stroke="currentColor" strokeWidth="1" />
                                  <motion.g
                                    variants={{
                                      idle: { rotate: 0, transition: { duration: 0 } },
                                      hover: { rotate: 360 }
                                    }}
                                    transition={{ duration: 5, ease: 'linear', repeat: Infinity }}
                                  >
                                    <circle cx="0" cy="-40" r="12" fill="white" stroke="currentColor" strokeWidth="0.5" />
                                    <path d="M0 -45 V-35 M-5 -40 H5" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                                  </motion.g>
                                </g>
                                <g transform="translate(55, 140)">
                                  <motion.circle
                                    cx="0" cy="0" r="15" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2"
                                    variants={{
                                      idle: { rotate: 0, transition: { duration: 0 } },
                                      hover: { rotate: -360 }
                                    }}
                                    transition={{ duration: 4, ease: 'linear', repeat: Infinity }}
                                  />
                                  <path d="M0 -5 V5 M-5 0 H5" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                                </g>
                              </g>
                            )}

                            {index === 4 && ( // CRT: Ascending bars + rotating dashed square
                              <g opacity="0.8">
                                <g transform="translate(100, 105)">
                                  <motion.rect
                                    x="-42" y="-42" width="84" height="84"
                                    fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="6 4"
                                    variants={{
                                      idle: { rotate: 0, transition: { duration: 0 } },
                                      hover: { rotate: 360 }
                                    }}
                                    transition={{ duration: 10, ease: 'linear', repeat: Infinity }}
                                  />
                                  {/* Ascending bars */}
                                  <rect x="-28" y="6" width="12" height="22" fill="none" stroke="currentColor" strokeWidth="1" />
                                  <rect x="-6" y="-8" width="12" height="36" fill="none" stroke="currentColor" strokeWidth="1" />
                                  <rect x="16" y="-24" width="12" height="52" fill="none" stroke="currentColor" strokeWidth="1" />
                                  {/* Baseline */}
                                  <line x1="-34" y1="28" x2="34" y2="28" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                                </g>
                                {/* Orbiting arrow marker */}
                                <g transform="translate(100, 105)">
                                  <motion.g
                                    variants={{
                                      idle: { rotate: 0, transition: { duration: 0 } },
                                      hover: { rotate: 360 }
                                    }}
                                    transition={{ duration: 6, ease: 'linear', repeat: Infinity }}
                                  >
                                    <circle cx="0" cy="-58" r="10" fill="white" stroke="currentColor" strokeWidth="0.5" />
                                    <path d="M-3 -55 L3 -61 M3 -61 L3 -57 M3 -61 L-1 -61" stroke="currentColor" strokeWidth="1" fill="none" />
                                  </motion.g>
                                </g>
                                {/* Small satellite */}
                                <g transform="translate(150, 155)">
                                  <motion.circle
                                    cx="0" cy="0" r="13" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3"
                                    variants={{
                                      idle: { rotate: 0, transition: { duration: 0 } },
                                      hover: { rotate: -360 }
                                    }}
                                    transition={{ duration: 5, ease: 'linear', repeat: Infinity }}
                                  />
                                  <path d="M0 -5 V5 M-5 0 H5" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                                </g>
                              </g>
                            )}

                            {/* Number badge + domain name */}
                            <g transform="translate(150, 40)">
                              <circle cx="0" cy="0" r="12" fill="#FDFCF8" stroke="#E7E2D4" strokeWidth="1" />
                              <text x="0" y="4" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#123B70" fontWeight="bold">
                                {card.num}
                              </text>
                            </g>
                            <text x="170" y="45" textAnchor="start" fontSize="9" fontFamily="monospace" fill="#A8A29E" fontWeight="bold" letterSpacing="1">
                              {card.name}
                            </text>
                          </motion.svg>
                        </div>

                        {/* Bottom Section: Content */}
                        <div className="border-t border-dashed border-stone-200 pt-6">
                          <h4 className="text-[10px] font-mono tracking-widest text-[#123B70] uppercase mb-3">
                            {card.name}
                          </h4>
                          <p className="text-2xl font-serif text-[#172B45] leading-tight mb-6">
                            {card.desc}
                          </p>
                          <div className="flex flex-col space-y-2">
                            {card.items.map((item) => (
                              <Link
                                key={item.name}
                                to={item.href}
                                className="text-sm text-stone-600 hover:text-[#123B70] transition-colors font-medium hover:underline decoration-1 underline-offset-4"
                              >
                                {item.name}
                              </Link>
                            ))}
                            <Link
                              to={card.href}
                              className="text-[11px] font-mono tracking-wider text-stone-400 hover:text-[#123B70] uppercase pt-1"
                            >
                              View all →
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden border-t border-border bg-white/95 backdrop-blur-md"
            >
              <div className="px-4 py-4 space-y-1 max-h-[75vh] overflow-y-auto">
                <Link to="/programs" className="block px-4 py-2.5 text-xs font-semibold tracking-wider text-[#123B70]">
                  PROGRAMS
                </Link>
                <div className="pl-6 pb-2 space-y-1">
                  {programs.slice(0, 6).map((p) => (
                    <Link
                      key={p.slug}
                      to={`/programs/${p.slug}`}
                      className="block px-4 py-1.5 text-sm text-stone-600 hover:text-foreground"
                    >
                      {p.name}
                    </Link>
                  ))}
                  <Link
                    to="/programs"
                    className="block px-4 py-1.5 text-[11px] font-mono tracking-wider uppercase text-stone-400 hover:text-[#123B70]"
                  >
                    View all programs →
                  </Link>
                </div>
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="block px-4 py-2.5 text-xs font-semibold tracking-wider text-foreground hover:bg-muted rounded-lg transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-3 mt-3 border-t border-stone-200 flex items-center gap-3">
                  <a
                    href="tel:+919494670153"
                    className="flex-1 inline-flex justify-center items-center gap-2 px-4 py-3 text-[11px] font-bold tracking-widest uppercase font-mono text-[#172B45] border border-stone-200 rounded-full"
                  >
                    Call Us
                  </a>
                  <Link
                    to="/contact"
                    className="flex-1 inline-flex justify-center items-center px-4 py-3 text-[11px] font-bold tracking-widest uppercase font-mono text-[#F2F6FC] bg-[#123B70] rounded-full"
                  >
                    Enquire Now
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Navbar;
