import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Rocket } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'roadmap', label: 'My Roadmap' },
  { id: 'goals', label: 'Goals' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 180;

      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex flex-col items-center px-4">
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`flex w-full max-w-4xl items-center justify-between rounded-2xl border px-3 py-2 backdrop-blur-xl transition-all duration-300 md:w-auto md:justify-center md:gap-1.5 md:px-4 ${
          scrolled
            ? 'border-[#2c67ed]/45 bg-[#070c1f]/85 shadow-[0_0_32px_rgba(44,103,237,0.32)]'
            : 'border-blue-500/25 bg-[#070c1f]/65 shadow-[0_0_22px_rgba(44,103,237,0.2)]'
        }`}
      >
        {/* Mobile Brand */}
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="flex items-center gap-2 rounded-xl px-2 py-1 text-left md:mr-2"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2c67ed]/20 text-[#5b8ef7] ring-1 ring-[#2c67ed]/50 shadow-[0_0_12px_rgba(44,103,237,0.4)]">
            <Rocket className="h-4 w-4" />
          </span>
          <span className="font-display text-sm font-semibold tracking-wide text-white md:hidden">
            CAREER ORBIT
          </span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-[#2c67ed]/25 ring-1 ring-[#2c67ed]/60 shadow-[0_0_18px_rgba(44,103,237,0.45)]"
                    />
                  )}
                  <motion.span whileHover={{ y: -1 }} className="inline-block">
                    {item.label}
                  </motion.span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-950/40 text-blue-200 transition hover:border-[#2c67ed] hover:text-white md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </motion.nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mt-2 w-full max-w-4xl rounded-2xl border border-[#2c67ed]/40 bg-[#070c1f]/95 p-2 backdrop-blur-xl shadow-[0_0_30px_rgba(44,103,237,0.3)] md:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#2c67ed]/30 text-white ring-1 ring-[#2c67ed]/60'
                        : 'text-slate-300 hover:bg-blue-900/25 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
