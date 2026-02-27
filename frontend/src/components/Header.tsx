import { useState, useEffect } from 'react';
import NavigationDrawer from './NavigationDrawer';
import Overlay from './Overlay';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-surface-1 shadow-[0_2px_20px_rgba(0,0,0,0.6)] border-b border-surface-3'
            : 'bg-transparent'
        }`}
        style={{ backgroundColor: scrolled ? '#0d0d0d' : 'transparent' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#home"
              className="flex items-center gap-2 group"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <div className="flex items-center">
                <span
                  className="font-display text-2xl md:text-3xl font-black tracking-tight leading-none"
                  style={{ color: '#FFD700' }}
                >
                  Quick
                </span>
                <span
                  className="font-display text-2xl md:text-3xl font-black tracking-tight leading-none"
                  style={{ color: '#FF8C42' }}
                >
                  Repair
                </span>
              </div>
              <div
                className="w-1.5 h-1.5 rounded-full mt-1"
                style={{ backgroundColor: '#FF8C42' }}
              />
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {['home', 'services', 'about', 'contact'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white capitalize rounded-lg transition-all duration-200 hover:bg-white/5"
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              ))}
              <a
                href="https://wa.me/8447978940?text=Hi%2C%20I%20want%20to%20become%20a%20mechanic%20at%20QuickRepair"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 hover:scale-105 active:scale-95"
                style={{
                  background: 'linear-gradient(135deg, #FFD700, #FF8C42)',
                  color: '#0d0d0d',
                }}
              >
                Become a Mechanic
              </a>
            </nav>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-200 hover:bg-white/10 active:scale-95"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>
      </header>

      <Overlay isOpen={menuOpen} onClick={closeMenu} />
      <NavigationDrawer isOpen={menuOpen} onClose={closeMenu} />
    </>
  );
}
