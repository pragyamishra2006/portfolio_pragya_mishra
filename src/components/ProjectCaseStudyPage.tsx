import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolio';
import { ImageWithFallback } from './ImageWithFallback';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectCaseStudyPageProps {
  project: ProjectCaseStudy;
  onBack: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onUnconfiguredLink: (label: string, hint: string) => void;
}

export function ProjectCaseStudyPage({
  project,
  onBack,
  onSelectProject,
  onUnconfiguredLink,
}: ProjectCaseStudyPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack]);

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  const handleMissingLink = (
    label: string,
    fieldKey: 'githubUrl' | 'liveDemoUrl'
  ) => {
    onUnconfiguredLink(
      `${project.name} · ${label}`,
      `No ${label.toLowerCase()} URL is attached yet. Update PROJECTS → ${project.name} → ${fieldKey} in src/data/portfolio.ts to connect your link.`
    );
  };

  return (
    <motion.article
      key={project.id}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-[#fcf8f3] pt-24 pb-24"
    >
      {/* Top Back Navigation Strip */}
      <div className="max-w-5xl mx-auto px-6 mb-10 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#1d1714] bg-white hover:bg-[#f5e8dc] border border-[#1d1714]/12 rounded-full transition-colors cursor-pointer min-h-[42px]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </button>

        <span className="font-mono text-xs font-medium text-[#b5421c] tabular-nums">
          Case Study {project.number} · {project.category}
          {project.timeline ? ` · ${project.timeline}` : ''}
        </span>
      </div>

      <div className="max-w-5xl mx-auto px-6 space-y-14">
        {/* Title & Lead */}
        <header className="space-y-5 max-w-3xl">
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-[#1d1714] leading-[1.04]">
            {project.name}
          </h1>
          <p className="text-xl sm:text-2xl font-display font-medium text-[#c44a22]">
            {project.subtitle}
          </p>
          <p className="text-base sm:text-lg text-[#5b4e45] leading-relaxed">
            {project.summary}
          </p>

          <div className="pt-3 flex flex-wrap items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1d1714] hover:bg-[#c44a22] rounded-full transition-colors min-h-[44px]"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>View Source on GitHub</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handleMissingLink('GitHub Repository', 'githubUrl')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1d1714] hover:bg-[#c44a22] rounded-full transition-colors cursor-pointer min-h-[44px]"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>Configure GitHub URL</span>
              </button>
            )}

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#1d1714] bg-white hover:bg-[#f5e7da] border border-[#1d1714]/12 rounded-full transition-colors min-h-[44px]"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>Open Live Demo</span>
              </a>
            )}
          </div>
        </header>

        {/* Hero Visual Showcase */}
        {project.screenshotFrame ? (
          <div className="rounded-[2rem] border border-[#1d1714]/10 bg-gradient-to-br from-[#f8eee3] via-[#f6e7d7] to-[#f1dcc6] p-4 sm:p-8 shadow-[0_30px_70px_-30px_rgba(92,48,22,0.28)]">
            <div className="rounded-2xl overflow-hidden bg-white border border-[#1d1714]/10 shadow-[0_18px_40px_-22px_rgba(92,48,22,0.28)]">
              <div className="flex items-center gap-1.5 px-4 py-2.5 bg-[#fcf6ef] border-b border-[#1d1714]/8">
                <span className="w-2.5 h-2.5 rounded-full bg-[#e3b8a6]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#ebd0b8]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#dfd5c9]" />
                <span className="ml-2 text-xs font-mono text-[#7a685b] truncate">
                  {project.name} · Preview
                </span>
              </div>
              <ImageWithFallback
                src={project.imageUrl || ''}
                alt={project.imageAlt}
                loading="eager"
                fallbackLabel={project.name}
                className="w-full h-auto block"
              />
            </div>
          </div>
        ) : (
          <div className="rounded-[2rem] overflow-hidden border border-[#1d1714]/10 bg-[#f7ebde] shadow-[0_30px_70px_-30px_rgba(92,48,22,0.28)] aspect-[16/9]">
            {project.artworkVariant ? (
              <ProjectArtwork
                variant={project.artworkVariant}
                title={project.imageAlt}
              />
            ) : (
              <ImageWithFallback
                src={project.imageUrl || ''}
                alt={project.imageAlt}
                loading="eager"
                fallbackLabel={project.name}
                className="w-full h-full object-cover"
              />
            )}
          </div>
        )}

        {/* Problem Statement & Solution Split */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="editorial-card rounded-3xl p-8">
            <p className="font-mono text-xs text-[#b5421c] mb-3">
              The Problem
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#1d1714] mb-3">
              What needed solving
            </h2>
            <p className="text-base text-[#5b4e45] leading-relaxed">
              {project.problemStatement}
            </p>
          </div>

          <div className="editorial-card rounded-3xl p-8">
            <p className="font-mono text-xs text-[#b5421c] mb-3">
              My Solution
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#1d1714] mb-3">
              How {project.name} responds
            </h2>
            <p className="text-base text-[#5b4e45] leading-relaxed">
              {project.solution}
            </p>
          </div>
        </section>

        {/* How It Works Flow */}
        <section className="rounded-[2rem] bg-[#fffdf9] border border-[#1d1714]/8 p-8 sm:p-10">
          <p className="font-mono text-xs text-[#b5421c] mb-3">
            System Workflow
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1d1714] mb-8">
            How the agentic pipeline operates
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.workflowSteps.map((ws) => (
              <div
                key={ws.step}
                className="rounded-2xl bg-[#fcf6ef] border border-[#1d1714]/8 p-6"
              >
                <span className="font-mono text-sm font-medium text-[#c44a22] tabular-nums">
                  {ws.step}
                </span>
                <h3 className="font-display text-lg font-semibold text-[#1d1714] mt-2">
                  {ws.title}
                </h3>
                <p className="text-sm text-[#5b4e45] mt-2 leading-relaxed">
                  {ws.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Key Features & Tech Stack */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 editorial-card rounded-3xl p-8">
            <h2 className="font-display text-2xl font-semibold text-[#1d1714] mb-5">
              Key Features
            </h2>
            <ul className="space-y-3.5">
              {project.keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-base text-[#3f352e] leading-relaxed"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#c44a22] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-[#201916] text-[#fdf4ec] p-8">
            <p className="font-mono text-xs text-[#f29f75] mb-3">
              Technologies Used
            </p>
            <h2 className="font-display text-2xl font-semibold text-white mb-5">
              Stack Overview
            </h2>
            <ul className="space-y-2.5 text-sm font-mono text-[#e8d9cc]">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="py-2 border-b border-white/10 last:border-b-0"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Next Project Navigation Card */}
        <section className="pt-6 border-t border-[#1d1714]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs text-[#b5421c] mb-1">
              Next Case Study · {nextProject.number}
            </p>
            <p className="font-display text-2xl font-semibold text-[#1d1714]">
              {nextProject.name}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#c44a22] hover:bg-[#a63a17] rounded-full transition-colors cursor-pointer self-start sm:self-auto min-h-[46px]"
          >
            <span>Explore {nextProject.name}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </section>
      </div>
    </motion.article>
  );
}
