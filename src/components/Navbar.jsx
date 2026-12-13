import { useState, useEffect } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/profile';

export default function Navbar({ onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`no-print fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-panel border-b border-blue-500/20 shadow-lg shadow-black/30'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
      >
        <a
          href="#home"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded-lg px-1 py-0.5"
        >
          <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#22D3EE] p-[1.5px] shadow-md shadow-blue-500/20">
            <span className="w-full h-full rounded-[7px] bg-[#080D1A] flex items-center justify-center font-mono text-sm font-bold text-white group-hover:text-[#22D3EE] transition-colors">
              {PROFILE.initials}
            </span>
          </span>
          <span className="font-display font-bold text-lg tracking-tight text-white">
            {PROFILE.name}
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-sm font-medium text-[#A1A1AA] hover:text-white rounded-lg hover:bg-white/5 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenResume}
            className="ml-3 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:from-[#1D4ED8] hover:to-[#2563EB] shadow-md shadow-blue-600/25 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Resume</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden glass-panel border-b border-blue-500/20 px-4 pt-2 pb-5 space-y-1"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleNavClick}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-[#A1A1AA] hover:text-white hover:bg-white/5 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenResume();
            }}
            className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-[#2563EB] to-[#3B82F6] shadow-md shadow-blue-600/25 cursor-pointer"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Resume</span>
          </button>
        </div>
      )}
    </header>
  );
}
