import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';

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
    { name: 'ABOUT', href: '#about' },
    { name: 'PROGRAMS', href: '#programs' },
    { name: 'RESULTS', href: '#results' },
    { name: 'PARTNERS', href: '#partners' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || mobileMenuOpen
        ? 'bg-white/90 backdrop-blur-md border-b border-[#E9E4DA] shadow-[0_1px_12px_rgba(20,38,63,0.04)]'
        : 'bg-transparent'
        }`}
    >
      <nav className="w-full px-4 sm:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px]">
          {/* Logo — always visible, follows you while scrolling */}
          <a href="#top" className="flex-shrink-0">
            <Logo />
          </a>

          {/* Center links */}
          <div className="hidden lg:flex items-center space-x-8 h-full absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[11px] font-medium tracking-[0.14em] text-stone-500 hover:text-[#14263F] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <a
              href="tel:+919494670153"
              className="hidden xl:block text-[11px] font-medium tracking-wider text-stone-500 hover:text-[#14263F] transition-colors"
            >
              +91 94946 70153
            </a>
            <a
              href="#contact"
              className="inline-flex items-center px-5 sm:px-6 py-2.5 text-[11px] font-bold tracking-widest text-white bg-[#123B70] rounded-full hover:bg-[#0E2F59] transition-colors uppercase font-mono"
            >
              ENQUIRE NOW
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#14263F] hover:bg-stone-100 rounded-lg transition-colors"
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
              className="lg:hidden border-t border-[#E9E4DA] bg-white/95 backdrop-blur-md"
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-2.5 text-xs font-semibold tracking-wider text-[#14263F] hover:bg-stone-50 rounded-lg transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Navbar;
