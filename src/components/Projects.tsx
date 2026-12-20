import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolio';
import { ImageWithFallback } from './ImageWithFallback';
import { ProjectArtwork } from './ProjectArtwork';
import { SectionHeading } from './SectionHeading';

interface ProjectsProps {
  onOpenCaseStudy: (project: ProjectCaseStudy) => void;
  onUnconfiguredLink: (label: string, hint: string) => void;
}

export function Projects({
  onOpenCaseStudy,
  onUnconfiguredLink,
}: ProjectsProps) {
  const handleMissingLink = (
    label: string,
    projectName: string,
    fieldKey: 'githubUrl' | 'liveDemoUrl'
  ) => {
    onUnconfiguredLink(
      `${projectName} · ${label}`,
      `No ${label.toLowerCase()} URL is attached yet. Update PROJECTS → ${projectName} → ${fieldKey} in src/data/portfolio.ts to connect your link.`
    );
  };

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 bg-[#fffdf9] border-y border-[#1d1714]/8"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          index="03 · Featured Projects"
          title="Things I've built. Problems I've explored."
          description="Flagship Agentic AI, computer vision, RAG, and authentication analysis builds from my resume and ongoing work. Select any project to open its full case study."
        />

        <div className="space-y-10 sm:space-y-12">
          {PROJECTS.map((project, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group rounded-[2rem] bg-[#fcf6ef] border border-[#1d1714]/8 hover:border-[#c44a22]/30 shadow-[0_18px_46px_-28px_rgba(92,48,22,0.2)] hover:shadow-[0_28px_60px_-26px_rgba(196,74,34,0.24)] transition-all overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                {/* Visual Product Showcase Column */}
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(project)}
                  aria-label={`Open full case study for ${project.name}`}
                  className={`lg:col-span-6 relative bg-[#f7ebde] overflow-hidden cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c44a22] ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <div
                    className={
                      project.screenshotFrame
                        ? 'h-full w-full p-5 sm:p-8 flex items-center justify-center bg-gradient-to-br from-[#f8eee3] via-[#f6e7d7] to-[#f1dcc6]'
                        : 'aspect-[16/10] lg:aspect-auto lg:h-full w-full overflow-hidden'
                    }
                  >
                    {project.artworkVariant ? (
                      <ProjectArtwork
                        variant={project.artworkVariant}
                        title={project.imageAlt}
                      />
                    ) : project.screenshotFrame ? (
                      <div className="w-full rounded-2xl overflow-hidden bg-white border border-[#1d1714]/10 shadow-[0_18px_40px_-20px_rgba(92,48,22,0.32)] transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.015]">
                        <div className="flex items-center gap-1.5 px-3.5 py-2 bg-[#fcf6ef] border-b border-[#1d1714]/8">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#e3b8a6]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#ebd0b8]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#dfd5c9]" />
                          <span className="ml-2 text-[11px] font-mono text-[#7a685b] truncate">
                            {project.liveDemoUrl
                              ? new URL(project.liveDemoUrl).host
                              : `${project.name} · Preview`}
                          </span>
                        </div>
                        <ImageWithFallback
                          src={project.imageUrl || ''}
                          alt={project.imageAlt}
                          fallbackLabel={project.name}
                          className="w-full h-auto block"
                        />
                      </div>
                    ) : (
                      <ImageWithFallback
                        src={project.imageUrl || ''}
                        alt={project.imageAlt}
                        fallbackLabel={project.name}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                </button>

                {/* Editorial Content Column */}
                <div
                  className={`lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between ${
                    reverse ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <span className="font-mono text-sm font-medium text-[#c44a22] tabular-nums">
                        Project {project.number}
                        {project.timeline ? ` · ${project.timeline}` : ''}
                      </span>
                      <span className="text-xs font-medium text-[#6b5d53]">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1d1714]">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-base font-medium text-[#3f352e]">
                      {project.subtitle}
                    </p>
                    <p className="mt-4 text-sm sm:text-base text-[#5b4e45] leading-relaxed">
                      {project.summary}
                    </p>

                    {/* Problem / Solution Preview */}
                    <div className="mt-6 pt-5 border-t border-[#1d1714]/8 space-y-2.5 text-sm">
                      <p className="text-[#5b4e45]">
                        <span className="font-semibold text-[#1d1714]">
                          Problem:
                        </span>{' '}
                        {project.problemStatement}
                      </p>
                    </div>

                    {/* Clean Unboxed Tech Line */}
                    <p className="mt-5 text-xs font-mono text-[#7a685b]">
                      {project.techStack.join(' · ')}
                    </p>
                  </div>

                  {/* Product Card Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(project)}
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1d1714] hover:bg-[#c44a22] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c44a22]"
                    >
                      <span>Open Case Study</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#1d1714] bg-white hover:bg-[#f5e7da] border border-[#1d1714]/12 rounded-full transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                      >
                        <Github className="w-4 h-4" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          handleMissingLink(
                            'GitHub Repository',
                            project.name,
                            'githubUrl'
                          )
                        }
                        className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#1d1714] bg-white hover:bg-[#f5e7da] border border-[#1d1714]/12 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
                      >
                        <Github className="w-4 h-4" aria-hidden="true" />
                        <span>GitHub</span>
                      </button>
                    )}

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-[#5b4e45] hover:text-[#c44a22] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                      >
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
