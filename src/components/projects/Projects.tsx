"use client";

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, ExternalLink, Filter, Github, Search } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { projects, Project } from '../../data/portfolio';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Input } from '../ui/input';
import { SectionHeading } from '../common/SectionHeading';

const filterOptions = [
  'All',
  'Skylith',
  'Esert',
  'Tectiq',
  'Blockchain',
  'FinTech',
  'Trading',
  'Gaming',
  'Corporate',
  'Government',
  'E-commerce',
  'Frontend',
  'Full Stack',
] as const;

const statusClasses = {
  Live: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200',
  Development: 'border-amber-400/30 bg-amber-400/10 text-amber-200',
  Private: 'border-slate-700/50 bg-slate-700/10 text-slate-300',
};

type FilterOption = (typeof filterOptions)[number];

export function Projects() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterOption>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const searchTerm = `${project.title} ${project.company} ${project.category} ${project.description} ${project.tags.join(' ')}`.toLowerCase();
      const matchesSearch = searchTerm.includes(search.toLowerCase());
      const matchesFilter =
        filter === 'All' ||
        project.companyTag === filter ||
        project.tags.includes(filter) ||
        project.category.toLowerCase().includes(filter.toLowerCase());
      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  const groupedProjects = useMemo(() => {
    return filteredProjects.reduce<Record<string, Project[]>>((acc, project) => {
      acc[project.company] = acc[project.company] || [];
      acc[project.company].push(project);
      return acc;
    }, {});
  }, [filteredProjects]);

  return (
    <>
      <section id="projects" className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-16">
        <SectionHeading eyebrow="Projects" title="Work shipped across Skylith, Esert, and Tectiq with premium product delivery." />
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400">
          Every project from my experience is included here, grouped by company and surfaced with live previews, status, and the exact role I owned.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <Input
              aria-label="Search projects"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="border-white/10 bg-slate-900/70 pl-11 text-slate-100"
              placeholder="Search by project, company, category, or tech"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Filter size={16} className="text-slate-500" />
            {filterOptions.map((option) => (
              <Button
                key={option}
                variant={filter === option ? 'default' : 'ghost'}
                className={filter === option ? 'bg-cyan-400/10 text-cyan-200' : 'border border-slate-800 bg-slate-900/70 text-slate-300'}
                onClick={() => setFilter(option)}
              >
                {option}
              </Button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {['SkylithInfoTech', 'Esert Software Pvt. Ltd.', 'Tectiq Technology'].map((company) => {
            const count = groupedProjects[company]?.length || 0;
            return (
              <article key={company} className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6 shadow-glow backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">{company}</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{count} Projects</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {company} work, including fintech, blockchain, ecommerce, gaming, and corporate product delivery.
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {Object.entries(groupedProjects).map(([company, companyProjects]) => (
        <section key={company} className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">{company}</p>
              <h2 className="mt-2 text-3xl font-semibold text-white">{companyProjects.length} Projects</h2>
            </div>
            <div className="rounded-full border border-slate-800 bg-slate-900/70 px-4 py-2 text-sm text-slate-300">
              Grouped by company
            </div>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {companyProjects.map((project) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 shadow-[0_20px_80px_rgba(15,23,42,0.35)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_120px_rgba(14,165,233,0.16)]"
              >
                <div className="relative overflow-hidden bg-slate-950/60">
                  {project.thumbnail ? (
                    <Image
                      src={project.thumbnail}
                      alt={`${project.title} screenshot`}
                      width={1200}
                      height={760}
                      className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-64 w-full items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
                      <span className="text-4xl font-bold text-slate-600">{project.title.charAt(0)}</span>
                    </div>
                  )}
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-4 bg-gradient-to-b from-slate-950/80 to-transparent px-5 py-4">
                    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${statusClasses[project.status]}`}>
                      {project.status}
                    </span>
                    <span className="inline-flex rounded-full bg-slate-950/90 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">
                      {project.companyTag}
                    </span>
                  </div>
                </div>
                <div className="space-y-4 p-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">{project.category}</p>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">{project.title}</h3>
                    <p className="mt-2 text-sm leading-5 text-slate-400 line-clamp-2">{project.shortDescription}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="rounded-full border border-slate-700/50 bg-slate-950/50 px-2.5 py-1 text-[10px] uppercase tracking-wider text-slate-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 text-xs font-semibold text-cyan-200 transition hover:border-cyan-300 hover:text-white"
                      >
                        <ExternalLink size={12} /> Live
                      </a>
                    ) : (
                      <span className="inline-flex items-center justify-center rounded-full border border-slate-700/50 bg-slate-950/50 px-3 py-2 text-[10px] text-slate-500">
                        Private
                      </span>
                    )}
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-700/50 bg-slate-950/50 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      ))}

      <AnimatePresence>
        {showBackToTop ? (
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-50 rounded-full border border-cyan-400/30 bg-slate-950/90 p-3 text-cyan-300 shadow-xl backdrop-blur"
          >
            <ArrowUp size={18} />
          </motion.button>
        ) : null}
      </AnimatePresence>

      <Dialog open={Boolean(selectedProject)} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-5xl border-white/10 bg-slate-950 text-slate-100">
          {selectedProject ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl text-white">{selectedProject.title}</DialogTitle>
                <DialogDescription className="text-slate-400">{selectedProject.category} • {selectedProject.company} • {selectedProject.role}</DialogDescription>
              </DialogHeader>
              <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="space-y-6">
                  {selectedProject.screenshots && selectedProject.screenshots.length > 0 ? (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {selectedProject.screenshots.map((src, index) => (
                        <div key={index} className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80">
                          <Image src={src} alt={`${selectedProject.title} screenshot ${index + 1}`} width={1200} height={800} className="h-48 w-full object-cover" />
                        </div>
                      ))}
                    </div>
                  ) : null}
                  <div className="space-y-4 rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-6">
                    <h3 className="text-lg font-semibold text-white">Project overview</h3>
                    <p className="text-sm leading-7 text-slate-400">{selectedProject.description}</p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <h4 className="text-sm uppercase tracking-[0.24em] text-cyan-300">Status</h4>
                        <p className="mt-2 text-sm text-slate-300">{selectedProject.status}</p>
                      </div>
                      <div>
                        <h4 className="text-sm uppercase tracking-[0.24em] text-cyan-300">Company</h4>
                        <p className="mt-2 text-sm text-slate-300">{selectedProject.company}</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-6">
                      <h4 className="text-sm uppercase tracking-[0.24em] text-cyan-300">Responsibilities</h4>
                      <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-400">
                        {selectedProject.responsibilities.map((item) => (
                          <li key={item} className="flex gap-2"><span className="mt-2 h-2 w-2 rounded-full bg-cyan-400" />{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-6">
                      <h4 className="text-sm uppercase tracking-[0.24em] text-cyan-300">Challenges solved</h4>
                      <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-400">
                        {selectedProject.challenges.map((item) => (
                          <li key={item} className="flex gap-2"><span className="mt-2 h-2 w-2 rounded-full bg-cyan-400" />{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <aside className="space-y-6">
                  <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-6">
                    <h4 className="text-sm uppercase tracking-[0.24em] text-cyan-300">Tech Stack</h4>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {selectedProject.techStack.map((tech) => (
                        <span key={tech} className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-6">
                    <h4 className="text-sm uppercase tracking-[0.24em] text-cyan-300">Project actions</h4>
                    <div className="mt-4 flex flex-col gap-3">
                      {selectedProject.liveUrl ? (
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-sm font-semibold text-cyan-200 transition hover:border-cyan-300 hover:text-white"
                        >
                          <ExternalLink size={16} /> Visit Live Website
                        </a>
                      ) : null}
                      {selectedProject.githubUrl ? (
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
                        >
                          <Github size={16} /> GitHub Repository
                        </a>
                      ) : null}
                    </div>
                  </div>
                </aside>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
