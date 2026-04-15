import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'Accueil', href: '#hero' },
    { label: 'Services', href: '#services' },
    { label: 'Boldrew', href: '#boldrew' },
    { label: 'Réalisations', href: '#realisations' },
    { label: 'À propos', href: '#apropos' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top bar */}
      <div className="bg-green-900 text-white text-sm py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <span className="text-green-200">🌲 Votre partenaire Terre & Bois depuis des années</span>
          <div className="flex gap-6 items-center">
            <a href="tel:+33XXXXXXXXX" className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
              <Phone size={14} /> <span>+33 X XX XX XX XX</span>
            </a>
            <a href="mailto:contact@tbs-terrebois.fr" className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
              <Mail size={14} /> <span>contact@tbs-terrebois.fr</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-green-900/98 backdrop-blur-md shadow-xl top-0'
          : 'bg-gradient-to-b from-black/60 to-transparent md:top-[36px] top-0'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center text-white font-black text-lg shadow-lg group-hover:bg-amber-400 transition-colors">
              TBS
            </div>
            <div className="hidden sm:block">
              <div className="font-black text-white text-lg leading-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                TERRE & BOIS
              </div>
              <div className="text-amber-400 text-xs font-semibold tracking-widest uppercase">Solutions</div>
            </div>
          </a>

          {/* Desktop menu */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA + Burger */}
          <div className="flex items-center gap-4">
            <a href="#contact" className="hidden md:inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white font-semibold py-2 px-5 rounded-lg transition-all duration-200 text-sm">
              <Phone size={15} /> Devis gratuit
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="bg-green-900 border-t border-green-700 px-6 pb-6 pt-4 flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/90 hover:text-amber-400 font-medium py-2 border-b border-green-800 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" className="btn-secondary justify-center mt-2">
              <Phone size={16} /> Demander un devis
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
