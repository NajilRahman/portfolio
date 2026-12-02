import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projectsData } from '../../data/portfolioData';
import type { Project } from '../../types/portfolio';
import { IconArrowUpRight, IconGithub } from '../ui/MinimalIcons';
import { SectionOrnament } from '../ui/ArchitecturalDivider';

gsap.registerPlugin(ScrollTrigger);

export const ProjectsShowcaseSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.showcase-project-card');
      gsap.fromTo(
        cards,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 lg:py-28 bg-[#141414] text-white border-t border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="section-boxed-title-dark text-lg sm:text-2xl">PORTFOLIO</h2>
          <SectionOrnament variant="light" />
          <p className="text-[11px] sm:text-sm font-mono uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#A1A1AA] mt-4">
            Production Platforms ({projectsData.length}) &bull; FlumenX &amp; Luvid Technologies
          </p>
        </div>

        {/* Swipeable Tabs on Mobile / Centered on Desktop */}
        <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center border-b border-white/15 mb-8 sm:mb-12 gap-2 sm:gap-6 -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 sm:px-4 py-2.5 sm:py-3 text-xs font-display font-bold tracking-[0.16em] uppercase transition-colors cursor-pointer border-b-2 -mb-[1px] whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'border-[#D94E28] text-white'
                    : 'border-transparent text-[#8F8F96] hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Crisp Architectural Cards with Full-Color UI Previews */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="showcase-project-card group bg-[#1B1B1B] border border-white/15 hover:border-white transition-all flex flex-col justify-between overflow-hidden"
            >
              <div className="relative aspect-[16/10] sm:aspect-auto sm:h-52 w-full overflow-hidden bg-[#0D0D0D]">
                {project.imageUrl && (
                  <img
                    src={project.imageUrl}
                    alt={project.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1B] via-transparent to-transparent opacity-85" />

                {/* Sharp Architectural Tags (Not Rounded Pills) */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider font-bold bg-[#0D0D0D]/90 text-white border border-white/20">
                    {project.company || project.category}
                  </span>
                  {project.stats && project.stats[0] && (
                    <span className="px-2.5 py-1 text-[10px] font-mono font-bold bg-[#D94E28] text-white">
                      {project.stats[0].value}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-mono text-[#E4E4E7] mb-2">
                    {project.tagline}
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mb-2.5 leading-snug">
                    {project.name}
                  </h3>
                  <p className="text-xs text-[#B8B8C0] leading-relaxed mb-5 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.slice(0, 4).map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 text-[10px] font-mono bg-[#111111] text-[#E4E4E7] border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-display font-bold tracking-[0.14em] uppercase text-white hover:text-[#D94E28] flex items-center gap-1.5 cursor-pointer transition-colors"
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
                        className="p-1.5 text-[#A1A1AA] hover:text-white transition-colors"
                      >
                        <IconGithub size={15} />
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            data-lenis-prevent="true"
            data-lenis-prevent-wheel="true"
            data-lenis-prevent-touch="true"
            className="bg-[#161616] border-2 border-white max-w-2xl w-full my-auto shadow-2xl overflow-hidden flex flex-col max-h-[88vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:p-7 border-b border-white/15 flex justify-between items-start gap-3 sm:gap-4 bg-[#0D0D0D]">
              <div>
                <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-[#D94E28] font-bold">
                  {selectedProject.company} &bull; {selectedProject.category}
                </div>
                <h3 className="font-display font-bold text-lg sm:text-2xl text-white mt-1 leading-snug">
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
              className="p-4 sm:p-7 overflow-y-auto space-y-5 sm:space-y-6"
              style={{ overscrollBehavior: 'contain' }}
            >
              <p className="text-sm text-[#E4E4E7] leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="p-4 bg-[#0D0D0D] border-l-4 border-[#16A34A]">
                <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#4ADE80] font-bold mb-1">
                  Verified Production Impact
                </h4>
                <p className="text-sm text-white leading-relaxed">{selectedProject.impact}</p>
              </div>

              {selectedProject.architecturePoints?.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#D4D4D8] font-bold mb-3">
                    Architecture &amp; Engineering Highlights
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.architecturePoints.map((pt, i) => (
                      <li key={i} className="text-xs font-mono text-[#E4E4E7] flex items-start gap-2">
                        <span className="text-[#D94E28] font-bold">&mdash;</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#D4D4D8] font-bold mb-3">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 text-xs font-mono bg-[#0D0D0D] text-white border border-white/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 border-t border-white/15 bg-[#0D0D0D] flex justify-end">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2.5 bg-white text-[#111111] font-display font-bold text-xs tracking-[0.2em] uppercase hover:bg-[#D94E28] hover:text-white transition-colors cursor-pointer"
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
