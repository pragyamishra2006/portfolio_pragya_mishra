import { Compass, Layers, Sparkles, Terminal, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { BEYOND_CODE, type BeyondItem } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<BeyondItem['icon'], typeof Compass> = {
  compass: Compass,
  terminal: Terminal,
  sparkles: Sparkles,
  layers: Layers,
  users: Users,
};

export function BeyondCode() {
  return (
    <section className="py-24 sm:py-32 bg-[#fffdf9] border-y border-[#1d1714]/8">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          index="07 · Beyond the Code"
          title="What motivates how I learn and build."
          description="Engineering is more than syntax. These are the habits and curiosities that keep me moving forward."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BEYOND_CODE.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            const isHeroAccent = idx === 2;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{
                  duration: 0.44,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`rounded-3xl p-7 transition-transform hover:-translate-y-1 ${
                  isHeroAccent
                    ? 'bg-gradient-to-br from-[#fbe6d4] to-[#f4d2b6] border border-[#c44a22]/20'
                    : 'editorial-card'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-5 ${
                    isHeroAccent
                      ? 'bg-white text-[#c44a22] shadow-sm'
                      : 'bg-[#fbe8da] text-[#c44a22]'
                  }`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#1d1714]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#5b4e45] leading-relaxed">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
