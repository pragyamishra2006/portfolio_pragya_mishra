import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Code2,
  Download,
  Flame,
  Github,
  Linkedin,
  Mail,
  Trophy,
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  HERO_CODE_SNIPPET,
  PROJECTS,
  SITE_CONFIG,
} from '../data/portfolio';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroProps {
  onExploreWork: () => void;
  onDownloadResume: () => void;
  onSelectProject: (projectId: string) => void;
  onContactClick: () => void;
  onUnconfiguredLink: (label: string, hint: string) => void;
}

const TYPING_PHRASES = [
  'Pragya Mishra',
  'a Problem Solver',
  'a Software Developer',
  'an AI & ML Enthusiast',
  'an Agentic AI Builder',
];

function useTypewriter(phrases: string[]) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCharCount(phrases[0].length);
      return;
    }

    const current = phrases[phraseIndex];
    let delay = isDeleting ? 48 : 85;

    if (!isDeleting && charCount === current.length) {
      delay = 1600;
    } else if (isDeleting && charCount === 0) {
      delay = 360;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount === current.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount === 0) {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      } else {
        setCharCount((prev) => prev + (isDeleting ? -1 : 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, phraseIndex, phrases]);

  return phrases[phraseIndex].slice(0, charCount);
}

export function Hero({
  onExploreWork,
  onDownloadResume,
  onSelectProject,
  onContactClick,
  onUnconfiguredLink,
}: HeroProps) {
  const typedText = useTypewriter(TYPING_PHRASES);
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle parallax shifts on floating UI layers
  const editorY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const cardLeftY = useTransform(scrollYProgress, [0, 1], [0, -52]);
  const cardRightY = useTransform(scrollYProgress, [0, 1], [0, 22]);

  const featuredPreview = PROJECTS[0];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden"
    >
      {/* Warm Ivory / Peach Ambient Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#fff7ee] via-[#fcf8f3] to-[#fcf8f3]" />
        <div className="absolute inset-0 bg-warm-dots [mask-image:radial-gradient(ellipse_75%_65%_at_65%_30%,#000_35%,transparent_100%)]" />
        <div className="animate-warm-glow absolute -top-32 right-[4%] w-[620px] h-[560px] rounded-full bg-[#f8d7bc]/70 blur-[110px]" />
        <div className="animate-warm-glow absolute top-32 -left-24 w-[440px] h-[440px] rounded-full bg-[#fae6d5]/65 blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          {/* Left Column: Oversized Editorial Headline & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-[4.5rem] sm:h-[4.5rem] rounded-full overflow-hidden border-2 border-white shadow-[0_10px_24px_-10px_rgba(92,48,22,0.32)] bg-[#f5e7da] shrink-0">
                <ImageWithFallback
                  src={SITE_CONFIG.portraitUrl}
                  alt={SITE_CONFIG.portraitAlt}
                  fallbackLabel={SITE_CONFIG.name}
                  loading="eager"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="text-sm leading-snug">
                <p className="font-display text-base font-semibold text-[#1d1714]">
                  {SITE_CONFIG.name}
                </p>
                <p className="text-[#5b4e45]">
                  {SITE_CONFIG.availability}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-[2.6rem] sm:text-[3.4rem] lg:text-[3.55rem] xl:text-[4rem] font-bold tracking-[-0.03em] text-[#1d1714] leading-[1.08]">
                <span className="block">Hello, I&apos;m</span>
                <span
                  aria-live="polite"
                  className="block text-[#c44a22] min-h-[2.2em] lg:min-h-[2.2em]"
                >
                  {typedText}
                  <span
                    aria-hidden="true"
                    className="animate-cursor-blink inline-block w-[3px] sm:w-[4px] h-[0.84em] bg-[#c44a22] ml-1 align-[-0.08em] rounded-full"
                  />
                </span>
              </h1>
              <p className="font-display text-lg sm:text-xl font-medium text-[#3f352e]">
                {SITE_CONFIG.heroHeadingLead} {SITE_CONFIG.heroHeadingAccent}
              </p>
            </div>

            <p className="text-base sm:text-lg text-[#5b4e45] leading-relaxed max-w-[50ch]">
              {SITE_CONFIG.heroSubtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#c44a22] hover:bg-[#a63a17] rounded-full shadow-[0_14px_30px_-12px_rgba(196,74,34,0.55)] transition-all cursor-pointer whitespace-nowrap shrink-0 min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c44a22] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fcf8f3]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#1d1714] bg-white hover:bg-[#f8ede1] border border-[#1d1714]/12 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c44a22]"
              >
                <Download className="w-4 h-4 text-[#c44a22]" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Clean Social Profile Links */}
            <div className="pt-6 border-t border-[#1d1714]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#5b4e45]">
              <a
                href={SITE_CONFIG.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium hover:text-[#c44a22] transition-colors whitespace-nowrap"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={SITE_CONFIG.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium hover:text-[#c44a22] transition-colors whitespace-nowrap"
              >
                <Code2 className="w-4 h-4" aria-hidden="true" />
                <span>LeetCode</span>
              </a>

              {SITE_CONFIG.socials.linkedin ? (
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium hover:text-[#c44a22] transition-colors whitespace-nowrap"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    onUnconfiguredLink(
                      'LinkedIn Profile',
                      'Add your LinkedIn URL in src/data/portfolio.ts under SITE_CONFIG.socials.linkedin to activate this link.'
                    )
                  }
                  className="inline-flex items-center gap-2 font-medium hover:text-[#c44a22] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </button>
              )}

              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center gap-2 font-medium hover:text-[#c44a22] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Contact</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Layered Art-Directed UI Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[560px] rounded-[2rem] bg-gradient-to-br from-[#fae7d6] via-[#f7dec8] to-[#f4d2b6] border border-[#c44a22]/12 p-5 sm:p-8 shadow-[0_30px_70px_-28px_rgba(122,52,20,0.28)]">
              {/* Soft decorative arc inside stage */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-[1.5rem] border border-white/50 pointer-events-none"
              />

              {/* Layer 1: Floating Code Editor Window */}
              <motion.div
                style={{ y: editorY }}
                initial={{ opacity: 0, y: 24, rotate: -1 }}
                animate={{ opacity: 1, y: 0, rotate: -1 }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 rounded-2xl bg-[#201916] text-[#f7ede4] border border-white/10 shadow-[0_24px_48px_-16px_rgba(29,23,20,0.42)] overflow-hidden"
              >
                <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#e4784d]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#eab676]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#8cb592]" />
                  </div>
                  <span className="font-mono text-[11px] text-[#d5c3b5]">
                    agent_workflow.py
                  </span>
                </div>
                <pre className="p-5 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto">
                  <code>
                    {HERO_CODE_SNIPPET.map((line, idx) => (
                      <span key={line} className="flex gap-4">
                        <span className="text-[#7f6d60] select-none w-3 tabular-nums">
                          {idx + 1}
                        </span>
                        <span
                          className={
                            idx === 0
                              ? 'text-[#f29f75]'
                              : idx === 1
                                ? 'text-[#fde6d2]'
                                : 'text-[#e8d9cc]'
                          }
                        >
                          {line}
                        </span>
                      </span>
                    ))}
                  </code>
                </pre>
                <div className="px-5 py-2.5 bg-white/[0.04] border-t border-white/8 text-[11px] font-mono text-[#d5c3b5] flex flex-wrap gap-x-2">
                  <span>Python</span>
                  <span aria-hidden="true">·</span>
                  <span>C++</span>
                  <span aria-hidden="true">·</span>
                  <span>Agentic AI</span>
                  <span aria-hidden="true">·</span>
                  <span>React</span>
                </div>
              </motion.div>

              {/* Layer 2: Floating Row of Achievement + GitHub + Mini Project Cards */}
              <div className="relative z-20 mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* LeetCode Floating Card */}
                <motion.a
                  href={SITE_CONFIG.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ y: cardLeftY }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="floating-ui animate-soft-float rounded-2xl p-4 flex flex-col justify-between hover:-translate-y-1 transition-transform"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold text-[#1d1714] flex items-center gap-1.5">
                      <Trophy className="w-3.5 h-3.5 text-[#c44a22]" aria-hidden="true" />
                      LeetCode
                    </span>
                    <span className="font-mono text-[11px] text-[#a63a17] tabular-nums">
                      Rank 35,000
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <div>
                      <p className="font-display text-2xl font-bold text-[#1d1714] tabular-nums">
                        1000+
                      </p>
                      <p className="text-[11px] text-[#5b4e45]">Solved</p>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-xl font-bold text-[#c44a22] tabular-nums flex items-center justify-end gap-1">
                        <Flame className="w-4 h-4" aria-hidden="true" />
                        200+
                      </p>
                      <p className="text-[11px] text-[#5b4e45]">Day streak</p>
                    </div>
                  </div>
                </motion.a>

                {/* GitHub Activity Preview Card */}
                <motion.a
                  href={SITE_CONFIG.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ y: cardRightY }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="floating-ui animate-soft-float-delayed rounded-2xl p-4 flex flex-col justify-between hover:-translate-y-1 transition-transform"
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-xs font-semibold text-[#1d1714] flex items-center gap-1.5">
                      <Github className="w-3.5 h-3.5 text-[#1d1714]" aria-hidden="true" />
                      GitHub
                    </span>
                    <span className="font-mono text-[11px] text-[#5b4e45]">
                      @pragyamishra2006
                    </span>
                  </div>
                  <div className="grid grid-cols-7 gap-1 my-1.5" aria-hidden="true">
                    {[
                      1, 2, 3, 2, 1, 3, 2,
                      2, 3, 3, 1, 2, 3, 3,
                    ].map((level, i) => (
                      <span
                        key={i}
                        className={`h-2.5 rounded-[3px] ${
                          level === 3
                            ? 'bg-[#c44a22]'
                            : level === 2
                              ? 'bg-[#e79b79]'
                              : 'bg-[#f4dfd0]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-[11px] text-[#5b4e45] mt-1">
                    5★ HackerRank · 5 AI projects
                  </p>
                </motion.a>
              </div>

              {/* Layer 3: Mini Featured Project Preview Strip */}
              <motion.button
                type="button"
                onClick={() => onSelectProject(featuredPreview.id)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-20 mt-4 w-full floating-ui rounded-2xl p-3 flex items-center gap-3.5 text-left hover:border-[#c44a22]/35 transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c44a22]"
              >
                <div className="w-16 h-12 rounded-xl overflow-hidden shrink-0 bg-[#f5e5d7]">
                  <ImageWithFallback
                    src={featuredPreview.imageUrl || ''}
                    alt={featuredPreview.imageAlt}
                    loading="eager"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-mono text-[#b5421c]">
                    Project {featuredPreview.number} · Featured
                  </p>
                  <p className="font-display text-sm font-semibold text-[#1d1714] truncate">
                    {featuredPreview.name} — Multi-Agent RCA
                  </p>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-[#c44a22] shrink-0 mr-1 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
