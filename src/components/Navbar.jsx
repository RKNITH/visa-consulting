import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Menu, X, Phone } from 'lucide-react';

const navLinks = ['Home', 'Visa Services', 'Countries', 'Process', 'Success Stories', 'FAQ', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (link) => {
    setMenuOpen(false);
    const id = link.toLowerCase().replace(/\s+/g, '-');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-amber-100' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-navy-900 to-navy-700 flex items-center justify-center shadow-md">
            <Globe className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <span className={`font-display font-bold text-lg leading-none block ${scrolled ? 'text-navy-950' : 'text-white'}`}>
              GlobalVisa<span className="text-amber-500">Pro</span>
            </span>
            <span className={`text-[9px] font-body tracking-widest uppercase ${scrolled ? 'text-gray-500' : 'text-white/70'}`}>
              Immigration Experts
            </span>
          </div>
        </div>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link}>
              <button
                onClick={() => handleNav(link)}
                className={`px-3 py-2 text-sm font-body font-medium rounded-md transition-all hover:text-amber-500 ${
                  scrolled ? 'text-gray-700 hover:bg-amber-50' : 'text-white/90 hover:text-white'
                }`}
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA + Mobile Menu */}
        <div className="flex items-center gap-3">
          <a href="tel:+911234567890" className={`hidden md:flex items-center gap-1.5 text-sm font-medium transition-colors ${scrolled ? 'text-navy-800' : 'text-white/90'}`}>
            <Phone className="w-4 h-4 text-amber-500" />
            +91 98765 43210
          </a>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleNav('Contact')}
            className="hidden md:block bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow hover:shadow-amber-200 transition-all"
          >
            Free Consultation
          </motion.button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`lg:hidden p-2 rounded-md ${scrolled ? 'text-navy-900' : 'text-white'}`}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 shadow-xl"
          >
            <ul className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => handleNav(link)}
                    className="w-full text-left px-4 py-3 text-sm font-medium text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <button
                  onClick={() => handleNav('Contact')}
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold py-3 rounded-full text-sm"
                >
                  Free Consultation
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
