import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Code2, Flame, Github, Star, Trophy } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { CODING_STATS, SITE_CONFIG } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
  formatComma = false,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  formatComma?: boolean;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!isInView) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatComma ? display.toLocaleString('en-US') : display}
      {suffix}
    </span>
  );
}

const PRACTICE_PATTERN = Array.from({ length: 12 }, (_, col) =>
  Array.from({ length: 7 }, (_, row) => {
    const score = (col * 5 + row * 3 + (col % 3) + (row % 2)) % 5;
    return score === 0 ? 1 : score > 3 ? 3 : 2;
  })
);

export function CodingProfiles() {
  return (
    <section id="coding" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          index="04 · Problem Solving"
          title="Consistency is a skill I've built."
          description="Competitive programming milestones across LeetCode and HackerRank—manually curated from my profiles and resume."
        />

        {/* 4-Column Animated KPI Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {CODING_STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`rounded-3xl p-6 ${
                stat.id === 'hackerrank'
                  ? 'bg-gradient-to-br from-[#fbe6d4] to-[#f4d2b6] border border-[#c44a22]/25'
                  : 'editorial-card'
              }`}
            >
              <p className="font-display text-3xl sm:text-4xl font-bold text-[#1d1714] tracking-tight">
                <span className={stat.id === 'streak' || stat.id === 'hackerrank' ? 'text-[#c44a22]' : ''}>
                  <AnimatedCounter
                    target={stat.target}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    formatComma={stat.target >= 10000}
                  />
                </span>
              </p>
              <p className="mt-2 font-display text-base font-semibold text-[#1d1714]">
                {stat.label}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#5b4e45]">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Profile Previews */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LeetCode & HackerRank Highlight Card */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-[2rem] bg-gradient-to-br from-[#fbe8d8] via-[#f8e1ce] to-[#f4d4b9] border border-[#c44a22]/15 p-7 sm:p-9 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-white text-[#c44a22] flex items-center justify-center shadow-sm">
                    <Code2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#1d1714]">
                      LeetCode
                    </h3>
                    <p className="font-mono text-xs text-[#6b4936]">
                      @pragyamishra08 · Rating 1733
                    </p>
                  </div>
                </div>

                <a
                  href={SITE_CONFIG.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#1d1714] hover:bg-[#c44a22] rounded-full transition-colors whitespace-nowrap min-h-[42px]"
                >
                  <span>Visit LeetCode</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-5 text-sm sm:text-base text-[#4d3b31] leading-relaxed max-w-[54ch]">
                Regular competitive programming practice with 1000+ problems
                solved, Rank 35,000, a 200+ day streak, and a contest rating of
                1733—paired with 5-star ratings across Python, C++, SQL, and
                Problem Solving on HackerRank.
              </p>

              {/* Editorial Consistency Visualization */}
              <div className="mt-7 rounded-2xl bg-white/75 border border-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-semibold text-[#1d1714] flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-[#c44a22]" aria-hidden="true" />
                    Illustrative Practice Rhythm
                  </span>
                  <span className="font-mono text-[11px] text-[#7a6456]">
                    200+ day streak summary
                  </span>
                </div>
                <div className="grid grid-cols-12 gap-1.5" aria-hidden="true">
                  {PRACTICE_PATTERN.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-1.5">
                      {week.map((level, dIdx) => (
                        <span
                          key={dIdx}
                          className={`aspect-square rounded-[4px] ${
                            level === 3
                              ? 'bg-[#c44a22]'
                              : level === 2
                                ? 'bg-[#e69873]'
                                : 'bg-[#f4dfd0]'
                          }`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#5c3e2c]">
              <span className="inline-flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-[#c44a22]" aria-hidden="true" />
                Rank 35,000
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-[#c44a22]" aria-hidden="true" />
                5★ HackerRank Coder
              </span>
              <span aria-hidden="true">·</span>
              <span>200+ Day Streak</span>
            </div>
          </motion.article>

          {/* GitHub Preview Card */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.48, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-[2rem] bg-[#201916] text-[#f9f0e8] p-7 sm:p-9 flex flex-col justify-between shadow-[0_24px_50px_-24px_rgba(29,23,20,0.45)]"
          >
            <div>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-white/10 text-white flex items-center justify-center">
                  <Github className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    GitHub
                  </h3>
                  <p className="font-mono text-xs text-[#d6c2b3]">
                    @pragyamishra2006
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm sm:text-base text-[#dccbc0] leading-relaxed">
                Home to my AI, full-stack, computer vision, and distributed
                reliability repositories.
              </p>

              <div className="mt-6 space-y-2.5 pt-5 border-t border-white/10 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-white">RootLens</span>
                  <span className="font-mono text-xs text-[#f29f75]">Multi-Agent RCA</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-white">Averra AI</span>
                  <span className="font-mono text-xs text-[#f29f75]">Satellite ML</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-white">Intervora</span>
                  <span className="font-mono text-xs text-[#f29f75]">RAG Interviews</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-white">TrustForge</span>
                  <span className="font-mono text-xs text-[#f29f75]">Auth Analyzer</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-white">FinAgent</span>
                  <span className="font-mono text-xs text-[#f29f75]">Cloud Cost AI</span>
                </div>
              </div>
            </div>

            <a
              href={SITE_CONFIG.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#1d1714] bg-[#fbe8d8] hover:bg-white rounded-full transition-colors min-h-[44px]"
            >
              <span>Explore GitHub Profile</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
