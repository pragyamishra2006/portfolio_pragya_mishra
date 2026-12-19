import { GraduationCap, Heart, Languages } from 'lucide-react';
import { motion } from 'framer-motion';
import { ABOUT_STORY, PERSONAL_EXTRAS, SITE_CONFIG } from '../data/portfolio';
import { ImageWithFallback } from './ImageWithFallback';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 bg-[#fffdf9] border-y border-[#1d1714]/8"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          index="01 · About Me"
          title={ABOUT_STORY.heading}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Editorial Portrait + Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="relative rounded-3xl overflow-hidden bg-[#f5e7da] border border-[#1d1714]/8 shadow-[0_24px_50px_-24px_rgba(92,48,22,0.22)] aspect-square">
              <ImageWithFallback
                src={SITE_CONFIG.portraitUrl}
                alt={SITE_CONFIG.portraitAlt}
                fallbackLabel={SITE_CONFIG.name}
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Education Timeline Card */}
            <div className="editorial-card rounded-2xl p-6 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#fbe8da] text-[#c44a22] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs text-[#b5421c] mb-1 tabular-nums">
                    Education · B.Tech {SITE_CONFIG.education.duration}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#1d1714] leading-snug">
                    {SITE_CONFIG.education.degree}
                  </h3>
                  <p className="text-sm text-[#5b4e45] mt-1">
                    {SITE_CONFIG.education.institution}
                  </p>
                  <p className="text-xs font-medium text-[#3f352e] mt-2">
                    {SITE_CONFIG.education.currentStanding} · CGPA{' '}
                    <span className="font-mono text-[#c44a22]">
                      {SITE_CONFIG.education.cgpa}
                    </span>
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#1d1714]/8 space-y-2 text-xs text-[#5b4e45]">
                {SITE_CONFIG.education.schooling.map((entry) => (
                  <div
                    key={entry.level}
                    className="flex items-center justify-between gap-3"
                  >
                    <span className="font-medium text-[#1d1714]">
                      {entry.level}
                    </span>
                    <span className="font-mono tabular-nums">
                      {entry.score} · {entry.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Narrative + Development Journey */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between gap-10"
          >
            <div className="space-y-6">
              {ABOUT_STORY.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? 'text-lg sm:text-xl text-[#1d1714] leading-relaxed font-medium max-w-[58ch]'
                      : 'text-base text-[#5b4e45] leading-relaxed max-w-[60ch]'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Visual Development Journey Timeline */}
            <div className="rounded-3xl bg-[#fcf6ef] border border-[#1d1714]/8 p-6 sm:p-8">
              <p className="font-mono text-xs text-[#b5421c] mb-6">
                Development Journey
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
                {ABOUT_STORY.journeySteps.map((step) => (
                  <div
                    key={step.index}
                    className="relative pl-4 border-l-0"
                  >
                    <span className="font-mono text-xs font-medium text-[#c44a22] tabular-nums">
                      {step.index}
                    </span>
                    <h3 className="font-display text-base font-semibold text-[#1d1714] mt-1">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#5b4e45] mt-1.5 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* A Little More About Me */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.48, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 rounded-3xl bg-[#fcf6ef] border border-[#1d1714]/10 p-7 sm:p-9 shadow-[0_12px_34px_-24px_rgba(92,48,22,0.16)]"
        >
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1d1714] mb-7">
            {PERSONAL_EXTRAS.heading}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 md:divide-x md:divide-[#1d1714]/10">
            {/* Languages Section */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5 mb-4">
                <Languages
                  className="w-4 h-4 text-[#c44a22]"
                  aria-hidden="true"
                />
                <h4 className="font-display text-sm font-semibold tracking-wide text-[#1d1714]">
                  Languages
                </h4>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {PERSONAL_EXTRAS.languages.map((lang) => (
                  <span
                    key={lang}
                    className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-white text-[#1d1714] border border-[#1d1714]/10 hover:border-[#c44a22]/45 hover:bg-[#fbe8da] hover:text-[#a63a17] transition-all duration-200"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Interests Section */}
            <div className="md:col-span-7 md:pl-10">
              <div className="flex items-center gap-2.5 mb-4">
                <Heart
                  className="w-4 h-4 text-[#c44a22]"
                  aria-hidden="true"
                />
                <h4 className="font-display text-sm font-semibold tracking-wide text-[#1d1714]">
                  Interests
                </h4>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {PERSONAL_EXTRAS.interests.map((interest) => (
                  <span
                    key={interest}
                    className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-white text-[#1d1714] border border-[#1d1714]/10 hover:border-[#c44a22]/45 hover:bg-[#fbe8da] hover:text-[#a63a17] transition-all duration-200"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
