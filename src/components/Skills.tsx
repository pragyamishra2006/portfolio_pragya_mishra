import { useState } from 'react';
import { Brain, Cloud, Code2, Cpu, Layers } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SKILL_GROUPS, type SkillGroup } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<SkillGroup['icon'], typeof Code2> = {
  code: Code2,
  cpu: Cpu,
  brain: Brain,
  layers: Layers,
  cloud: Cloud,
};

export function Skills() {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleGroups =
    selectedId === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedId);

  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <SectionHeading
              index="02 · Technical World"
              title="Tools I use to turn ideas into reality."
              description="Interactive categories across programming, computer science fundamentals, AI/ML, development, and cloud."
            />
          </div>

          {/* Interactive Category Filter Control */}
          <div
            role="tablist"
            aria-label="Filter skill categories"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#f4e9dc] border border-[#1d1714]/8 lg:mb-14 self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === 'all'}
              onClick={() => setSelectedId('all')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                selectedId === 'all'
                  ? 'bg-[#1d1714] text-white shadow-sm'
                  : 'text-[#5b4e45] hover:text-[#1d1714]'
              }`}
            >
              All
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selectedId === group.id}
                onClick={() => setSelectedId(group.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedId === group.id
                    ? 'bg-[#c44a22] text-white shadow-sm'
                    : 'text-[#5b4e45] hover:text-[#1d1714]'
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className={`grid gap-6 ${
            visibleGroups.length === 1
              ? 'grid-cols-1 max-w-2xl'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => {
              const Icon = ICON_MAP[group.icon];
              return (
                <motion.article
                  layout
                  key={group.id}
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="editorial-card rounded-3xl p-7 flex flex-col hover:-translate-y-1"
                >
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#fbe8da] text-[#c44a22] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#1d1714]">
                      {group.label}
                    </h3>
                  </div>

                  <p className="text-sm text-[#5b4e45] leading-relaxed mb-6">
                    {group.description}
                  </p>

                  {/* Clean hairline list without fake percentages */}
                  <div className="mt-auto pt-4 border-t border-[#1d1714]/8 flex flex-wrap gap-x-3 gap-y-2 text-sm font-medium text-[#1d1714]">
                    {group.skills.map((skill, idx) => (
                      <span key={skill} className="inline-flex items-center gap-3">
                        <span>{skill}</span>
                        {idx < group.skills.length - 1 && (
                          <span aria-hidden="true" className="text-[#c44a22]/60">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
