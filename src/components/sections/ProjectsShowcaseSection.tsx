import React, { useState, useEffect } from 'react';
import { projectsData } from '../../data/portfolioData';
import type { Project } from '../../types/portfolio';
import { IconArrowUpRight, IconGithub } from '../ui/MinimalIcons';
import { SectionOrnament } from '../ui/ArchitecturalDivider';

export const ProjectsShowcaseSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: 'ALL' },
    { id: 'flumenx', label: 'FLUMENX' },
    { id: 'luvid', label: 'LUVID' },
    { id: 'enterprise', label: 'ENTERPRISE' },
    { id: 'saas', label: 'SAAS & AI' },
    { id: 'fintech', label: 'FINTECH & ECOM' },
  ];

  const filteredProjects =
    activeCategory === 'all'
      ? projectsData
      : activeCategory === 'flumenx'
      ? projectsData.filter((p) => p.company === 'FlumenX')
      : activeCategory === 'luvid'
      ? projectsData.filter((p) => p.company === 'Luvid Technologies')
      : activeCategory === 'fintech'
      ? projectsData.filter((p) => p.category === 'fintech' || p.category === 'ecommerce')
      : projectsData.filter((p) => p.category === activeCategory);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-20 sm:py-28 bg-[#1A1A1A] text-white border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
        {/* Boxed White Portfolio Header */}
        <div className="text-center mb-12">
          <h2 className="section-boxed-title-dark text-xl sm:text-2xl">PORTFOLIO</h2>
          <SectionOrnament variant="light" />
          <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-[#A3A3A3] mt-4">
            Selected Production Platforms ({projectsData.length}) &bull; FlumenX &amp; Luvid
          </p>
        </div>

        {/* Classic Architectural Underline Filter Tabs */}
        <div className="flex flex-wrap justify-center border-b border-white/15 mb-12 gap-2 sm:gap-6">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-3 text-xs font-display font-bold tracking-[0.2em] uppercase transition-colors cursor-pointer border-b-2 -mb-[1px] ${
                  isActive
                    ? 'border-white text-white'
                    : 'border-transparent text-[#8F8F8F] hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* High-Contrast Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group bg-[#111111] border border-white/15 hover:border-white transition-all flex flex-col justify-between overflow-hidden"
            >
              {/* Preview Header */}
              <div className="relative h-48 w-full overflow-hidden bg-[#000000]">
                {project.imageUrl && (
                  <img
                    src={project.imageUrl}
                    alt={project.name}
                    className="w-full h-full object-cover object-top grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider font-bold bg-[#000000]/90 text-white border border-white/25">
                    {project.company || project.category}
                  </span>
                  {project.stats && project.stats[0] && (
                    <span className="px-2.5 py-1 text-[10px] font-mono font-bold bg-white text-[#000000]">
                      {project.stats[0].value}
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-mono text-[#B5B5B5] mb-2">
                    {project.tagline}
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mb-3 leading-snug">
                    {project.name}
                  </h3>
                  <p className="text-xs text-[#CCCCCC] leading-relaxed mb-5 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.slice(0, 4).map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 text-[10px] font-mono bg-[#1D1D1D] text-[#E5E5E5] border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-display font-bold tracking-[0.15em] uppercase text-white hover:text-[#D7D7D7] flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Case Study</span>
                      <IconArrowUpRight size={14} />
                    </button>

                    {project.sourceUrl && (
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.name} repository`}
                        className="p-1.5 text-[#A3A3A3] hover:text-white transition-colors"
                      >
                        <IconGithub size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          data-lenis-prevent="true"
          data-lenis-prevent-wheel="true"
          data-lenis-prevent-touch="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#000000]/85 backdrop-blur-md overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            data-lenis-prevent="true"
            data-lenis-prevent-wheel="true"
            data-lenis-prevent-touch="true"
            className="bg-[#141414] border-2 border-white max-w-2xl w-full my-auto shadow-2xl overflow-hidden flex flex-col max-h-[88vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 sm:p-8 border-b border-white/15 flex justify-between items-start gap-4 bg-[#000000]">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#B5B5B5]">
                  {selectedProject.company} &bull; {selectedProject.category}
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-white mt-1">
                  {selectedProject.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="w-9 h-9 border border-white/30 text-white hover:bg-white hover:text-black flex items-center justify-center font-mono text-sm transition-colors cursor-pointer shrink-0"
                aria-label="Close case study modal"
              >
                &times;
              </button>
            </div>

            <div
              data-lenis-prevent="true"
              data-lenis-prevent-wheel="true"
              data-lenis-prevent-touch="true"
              className="p-6 sm:p-8 overflow-y-auto space-y-6"
              style={{ overscrollBehavior: 'contain' }}
            >
              <p className="text-sm text-[#E5E5E5] leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="p-4 bg-[#1D1D1D] border-l-4 border-white">
                <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#B5B5B5] mb-1">
                  Verified Production Impact
                </h4>
                <p className="text-sm text-white leading-relaxed">{selectedProject.impact}</p>
              </div>

              {selectedProject.architecturePoints?.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#B5B5B5] mb-3">
                    Architecture &amp; Engineering Highlights
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.architecturePoints.map((pt, i) => (
                      <li key={i} className="text-xs font-mono text-[#E5E5E5] flex items-start gap-2">
                        <span className="text-white font-bold">&mdash;</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#B5B5B5] mb-3">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 text-xs font-mono bg-[#000000] text-white border border-white/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 border-t border-white/15 bg-[#000000] flex justify-end">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2.5 bg-white text-[#000000] font-display font-bold text-xs tracking-[0.2em] uppercase hover:bg-[#D7D7D7] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
