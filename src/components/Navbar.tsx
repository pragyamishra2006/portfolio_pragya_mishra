import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS, SITE_CONFIG } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onDownloadResume: () => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  onDownloadResume,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-6xl mx-auto rounded-full px-5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-8 transition-all duration-250 ${
          scrolled
            ? 'bg-[#fffdf9]/90 backdrop-blur-md border border-[#1d1714]/10 shadow-[0_14px_34px_-18px_rgba(72,38,22,0.22)]'
            : 'bg-[#fffdf9]/72 backdrop-blur-sm border border-[#1d1714]/8 shadow-[0_8px_26px_-18px_rgba(72,38,22,0.14)]'
        }`}
      >
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-display text-lg font-bold tracking-tight text-[#1d1714] hover:text-[#c44a22] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c44a22] rounded-sm"
        >
          {SITE_CONFIG.brandLabel}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c44a22] rounded-sm ${
                  isActive
                    ? 'text-[#c44a22]'
                    : 'text-[#5b4e45] hover:text-[#1d1714]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-bar"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[#c44a22]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onDownloadResume}
            className="hidden md:inline-flex items-center justify-center px-5 py-2 text-sm font-medium text-white bg-[#1d1714] hover:bg-[#c44a22] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c44a22] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fcf8f3]"
          >
            Resume
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#1d1714] hover:bg-[#f5ece0] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c44a22]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto md:hidden mt-2 max-w-6xl mx-auto rounded-3xl bg-[#fffdf9]/96 backdrop-blur-xl border border-[#1d1714]/10 shadow-xl p-3 flex flex-col gap-1"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`px-4 py-3 rounded-2xl text-sm font-medium transition-colors min-h-[44px] flex items-center ${
                    isActive
                      ? 'bg-[#fbe8da] text-[#a63a17]'
                      : 'text-[#3f352e] hover:bg-[#f5ece0]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDownloadResume();
              }}
              className="mt-1 px-4 py-3 rounded-2xl text-sm font-medium text-white bg-[#c44a22] hover:bg-[#a63a17] transition-colors min-h-[44px] cursor-pointer"
            >
              Download Resume
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
