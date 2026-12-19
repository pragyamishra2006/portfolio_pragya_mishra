import {
  Award,
  Briefcase,
  Code2,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import { motion } from 'framer-motion';
import {
  ACHIEVEMENTS,
  EXPERIENCE_LIST,
  type AchievementEntry,
} from '../data/portfolio';
import { ImageWithFallback } from './ImageWithFallback';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<AchievementEntry['icon'], typeof Award> = {
  award: Award,
  briefcase: Briefcase,
  trophy: Trophy,
  sparkles: Sparkles,
  code: Code2,
  star: Star,
};

export function Achievements() {
  const hclSpotlight = EXPERIENCE_LIST.find((e) => e.featured);
  const otherExperiences = EXPERIENCE_LIST.filter((e) => !e.featured);

  return (
    <section
      id="achievements"
      className="py-24 sm:py-32 bg-[#fffdf9] border-y border-[#1d1714]/8"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          index="05 · Experience & Achievements"
          title="Milestones along the way."
          description="Internships, campus ambassador leadership, national hackathon selections, and competitive programming highlights."
        />

        {/* Featured HCLTech Campus Ambassador Spotlight with Real Photo */}
        {hclSpotlight && (
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 rounded-[2rem] bg-gradient-to-br from-[#fbe8d8] via-[#f7dfd0] to-[#f4d4b9] border border-[#c44a22]/20 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-[0_24px_56px_-28px_rgba(122,52,20,0.28)]"
          >
            <div className="lg:col-span-5 relative bg-[#f2dcc9] aspect-[4/4] lg:aspect-auto lg:min-h-[340px]">
              <ImageWithFallback
                src={hclSpotlight.photoUrl || ''}
                alt={hclSpotlight.photoAlt || hclSpotlight.organization}
                fallbackLabel="HCLTech Campus Ambassador"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="font-mono text-xs font-medium text-[#a63a17] mb-3">
                Featured Highlight · {hclSpotlight.meta}
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#1d1714] tracking-tight">
                {hclSpotlight.organization} {hclSpotlight.role}
              </h3>
              <p className="mt-4 text-base text-[#4d3b31] leading-relaxed max-w-[54ch]">
                {hclSpotlight.description}
              </p>
            </div>
          </motion.article>
        )}

        {/* Additional Experience Cards (EduFutura 6-Month Intern & SmartED Ambassador) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {otherExperiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="editorial-card rounded-3xl p-7 flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#fbe8da] text-[#c44a22] flex items-center justify-center shrink-0">
                {exp.id === 'edufutura' ? (
                  <Briefcase className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Award className="w-5 h-5" aria-hidden="true" />
                )}
              </div>
              <div>
                <p className="font-mono text-xs text-[#b5421c] mb-1">
                  Experience · {exp.meta}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#1d1714]">
                  {exp.role} — {exp.organization}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#5b4e45] leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Achievements & Hackathons Editorial Timeline */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[22px] top-4 bottom-4 w-px bg-[#1d1714]/10"
          />

          <div className="space-y-4">
            {ACHIEVEMENTS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-70px' }}
                  transition={{
                    duration: 0.45,
                    delay: (idx % 4) * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative md:pl-16"
                >
                  <div className="hidden md:flex absolute left-0 top-5 w-11 h-11 rounded-full bg-[#fbe8da] border border-[#c44a22]/25 text-[#c44a22] items-center justify-center shadow-sm">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>

                  <div className="editorial-card rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:-translate-y-0.5">
                    <div className="flex items-start gap-4">
                      <div className="md:hidden w-10 h-10 rounded-xl bg-[#fbe8da] text-[#c44a22] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-mono text-xs text-[#b5421c] mb-1">
                          {item.category}
                          {item.highlight ? ` · ${item.highlight}` : ''}
                        </p>
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-[#1d1714]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#5b4e45] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <span className="font-mono text-xs text-[#a59385] tabular-nums self-start sm:self-center shrink-0">
                      0{idx + 1}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
