import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'About', url: '#about', number: '01.' },
  { name: 'Skills', url: '#skills', number: '02.' },
  { name: 'Projects', url: '#projects', number: '03.' },
  { name: 'Experience', url: '#experience', number: '04.' },
  { name: 'Achievements', url: '#achievements', number: '05.' },
  { name: 'Contact', url: '#contact', number: '06.' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-4' : 'bg-transparent py-6'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 z-50"
        >
          {/* <div className="w-8 h-8 rounded bg-primary text-background font-bold flex items-center justify-center text-sm">
            VC
          </div> */}
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded bg-primary text-background font-bold flex items-center justify-center text-sm">
              VC
            </div>

            <img
              src="/iiitl.png"
              alt="IIIT Lucknow"
              className="w-8 h-8 object-contain rounded"
            />
          </div>
          <span className="text-white font-medium hover:text-primary transition-colors cursor-pointer">

          </span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link, i) => (
              <motion.li
                key={link.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
              >
                <a
                  href={link.url}
                  className="text-sm font-medium text-gray-400 hover:text-primary transition-colors flex items-center gap-1.5"
                >
                  <span className="text-primary font-fira-code text-xs">{link.number}</span>
                  {link.name}
                </a>
              </motion.li>
            ))}
          </ul>
          <motion.a
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: navLinks.length * 0.1 }}
            href="https://drive.google.com/file/d/1phFx4mZmYeoib6r3zasiD6ep6PF-C8UE/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded border border-border hover:border-primary/50 text-white text-sm font-medium transition-all hover:bg-primary/5"
          >
            <Download size={16} />
            Resume
          </motion.a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden z-50">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-gray-300 hover:text-white"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed inset-0 bg-background/95 backdrop-blur-md z-40 flex flex-col items-center justify-center gap-8"
          >
            <ul className="flex flex-col items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.url}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-xl font-medium text-gray-300 hover:text-primary transition-colors flex flex-col items-center gap-1"
                  >
                    <span className="text-primary font-fira-code text-sm">{link.number}</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="https://drive.google.com/file/d/1phFx4mZmYeoib6r3zasiD6ep6PF-C8UE/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded border border-primary text-primary text-lg font-medium transition-all hover:bg-primary/10 mt-4"
            >
              <Download size={20} />
              Resume
            </a>
          </motion.div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
