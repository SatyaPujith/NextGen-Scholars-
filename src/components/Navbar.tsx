import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink, Link } from 'react-router-dom';
import Logo from './Logo';
import { company } from '../data/site';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Partner Colleges', href: '/partner-colleges' },
    { name: 'Contact Us', href: '/contact' },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      {/* Top info bar */}
      <div className="bg-[#13294B] text-white/85 text-[11px] sm:text-xs">
        <div className="px-4 sm:px-8 py-2 flex items-center justify-center sm:justify-between gap-4">
          <span className="hidden sm:flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {company.location}
          </span>
          <div className="flex items-center gap-5">
            <a href={`mailto:${company.email}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {company.email}
            </a>
            <a href={`tel:${company.phoneHref}`} className="hidden md:flex items-center gap-1.5 hover:text-white transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {company.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className={`transition-all duration-300 ${scrolled || mobileMenuOpen
        ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_16px_rgba(19,41,75,0.08)]'
        : 'bg-white'
        }`}>
        <nav className="px-4 sm:px-8">
          <div className="flex items-center justify-between h-[68px] sm:h-[80px]">
            <Link to="/" className="flex-shrink-0">
              <Logo size="large" />
            </Link>

            {/* Links */}
            <div className="hidden lg:flex items-center space-x-2 h-full">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.href}
                  end={link.href === '/'}
                  className={({ isActive }) =>
                    `text-[13px] font-medium transition-colors px-4 py-2 rounded-full ${isActive
                      ? 'bg-[#1D7FC4] text-white'
                      : 'text-stone-600 hover:text-[#13294B]'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* Right */}
            <div className="flex items-center space-x-3">
              <Link
                to="/contact"
                className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold text-white bg-[#F5820B] rounded-full hover:bg-[#D96F05] transition-colors"
              >
                Enquire Now
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-[#13294B] hover:bg-stone-100 rounded-lg transition-colors"
                aria-label="Toggle menu"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="lg:hidden border-t border-stone-100"
              >
                <div className="py-3 space-y-1">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.name}
                      to={link.href}
                      end={link.href === '/'}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `block px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${isActive ? 'bg-[#1D7FC4] text-white' : 'text-[#13294B] hover:bg-stone-50'
                        }`
                      }
                    >
                      {link.name}
                    </NavLink>
                  ))}
                  <Link
                    to="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block mx-4 mt-2 text-center px-4 py-3 text-xs font-semibold text-white bg-[#F5820B] rounded-full"
                  >
                    Enquire Now →
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </div>
    </motion.header>
  );
};

export default Navbar;
