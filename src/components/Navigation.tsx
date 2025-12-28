import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
const navLinks = [{
  href: '#work',
  label: 'Work'
}, {
  href: '#testimonials',
  label: 'Testimonials'
}, {
  href: '#pricing',
  label: 'Pricing'
}, {
  href: '#contact',
  label: 'Contact'
}];
export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Detect active section
      const scrollPosition = window.scrollY + 100; // Offset for navbar

      let currentSection = '';
      for (const link of navLinks) {
        const sectionId = link.href.substring(1);
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            currentSection = link.href;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update URL when active section changes
  useEffect(() => {
    if (activeSection) {
      window.history.replaceState(null, '', activeSection);
    } else {
      // Clear hash when at top (Hero section)
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, [activeSection]);
  return <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 overflow-hidden ${scrolled ? 'bg-background/90 backdrop-blur-lg border-b border-border' : ''}`}>
    <div className="container-custom">
      <div className="flex items-center justify-between h-20 py-2">
        {/* Logo */}
        <a href="#" className="flex items-center" aria-label="Lyric Video Makers Homepage">
          <img
            src="/image-removebg-preview.png"
            alt="Lyric Video Makers - Professional Music Video Production Logo"
            className="h-16 w-48 object-contain hover:scale-105 transition-transform duration-300"
            width="192"
            height="64"
          />
        </a>

        {/* Center Text */}
        <div className="hidden md:block mx-auto">
          <span className="text-2xl font-black bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Lyric Video Makers
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:flex-row items-center gap-6">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={`transition-colors duration-300 underline-animation font-medium ${activeSection === link.href
                ? 'text-foreground active'
                : 'text-muted-foreground hover:text-foreground'
                }`}
            >
              {link.label}
            </a>
          ))}

        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-foreground" aria-label="Toggle menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </div>

    {/* Mobile Navigation */}
    <AnimatePresence>
      {isOpen && <motion.div initial={{
        opacity: 0,
        height: 0
      }} animate={{
        opacity: 1,
        height: 'auto'
      }} exit={{
        opacity: 0,
        height: 0
      }} className="md:hidden bg-background border-t border-border">
        <div className="container-custom py-6 flex flex-col gap-4">
          {navLinks.map(link => <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="text-lg text-muted-foreground hover:text-foreground transition-colors py-2">
            {link.label}
          </a>)}

        </div>
      </motion.div>}
    </AnimatePresence>
  </nav>;
};