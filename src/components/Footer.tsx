import { Code2, Github, Linkedin, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onUnconfiguredLink: (label: string, hint: string) => void;
}

export function Footer({ onNavigate, onUnconfiguredLink }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#f6dcc5]/85 border-t border-[#1d1714]/10">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="font-display text-lg font-bold text-[#1d1714] hover:text-[#c44a22] transition-colors"
          >
            {SITE_CONFIG.name}
          </a>
          <p className="mt-1 text-xs sm:text-sm text-[#5b4e45]">
            {SITE_CONFIG.roleLine}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${SITE_CONFIG.socials.email}`}
            aria-label={`Email ${SITE_CONFIG.socials.email}`}
            className="w-10 h-10 rounded-full bg-white/80 border border-[#1d1714]/10 text-[#1d1714] hover:bg-[#c44a22] hover:text-white flex items-center justify-center transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>

          <a
            href={SITE_CONFIG.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="w-10 h-10 rounded-full bg-white/80 border border-[#1d1714]/10 text-[#1d1714] hover:bg-[#1d1714] hover:text-white flex items-center justify-center transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href={SITE_CONFIG.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode profile"
            className="w-10 h-10 rounded-full bg-white/80 border border-[#1d1714]/10 text-[#1d1714] hover:bg-[#c44a22] hover:text-white flex items-center justify-center transition-colors"
          >
            <Code2 className="w-4 h-4" />
          </a>

          {SITE_CONFIG.socials.linkedin ? (
            <a
              href={SITE_CONFIG.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="w-10 h-10 rounded-full bg-white/80 border border-[#1d1714]/10 text-[#1d1714] hover:bg-[#c44a22] hover:text-white flex items-center justify-center transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() =>
                onUnconfiguredLink(
                  'LinkedIn Profile',
                  'Add your LinkedIn URL in src/data/portfolio.ts under SITE_CONFIG.socials.linkedin.'
                )
              }
              aria-label="Configure LinkedIn profile link"
              className="w-10 h-10 rounded-full bg-white/80 border border-[#1d1714]/10 text-[#1d1714] hover:bg-[#c44a22] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <Linkedin className="w-4 h-4" />
            </button>
          )}

          <span className="ml-2 text-xs text-[#6b5648] whitespace-nowrap">
            © {year}
          </span>
        </div>
      </div>
    </footer>
  );
}
