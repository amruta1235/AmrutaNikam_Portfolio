import { motion } from 'framer-motion';
import { BriefcaseBusiness, Code2, GraduationCap } from 'lucide-react';
import { experience } from '../../data/portfolio';
import { SectionHeading } from '../common/SectionHeading';

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-16">
      <SectionHeading eyebrow="Experience Timeline" title="A progression from product delivery to platform ownership." />
      <div className="mt-10 space-y-6">
        {experience.map((role, index) => (
          <motion.article key={role.company} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-8 shadow-glow backdrop-blur-xl">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-300">{index === 0 ? <BriefcaseBusiness size={18} /> : index === 1 ? <Code2 size={18} /> : <GraduationCap size={18} />}</div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">{role.title}</h3>
                    <p className="text-slate-300">{role.company}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm uppercase tracking-[0.24em] text-slate-400">{role.period}</p>
              </div>
              <div className="rounded-full border border-slate-700 bg-slate-950/70 px-3 py-1 text-sm text-slate-300">{role.type}</div>
            </div>
            <ul className="mt-6 space-y-3 text-slate-300">
              {role.highlights.map((highlight) => <li key={highlight} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-400" /><span>{highlight}</span></li>)}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {role.stack.map((tech) => <span key={tech} className="rounded-full border border-slate-700 bg-slate-950/70 px-3 py-1 text-sm text-slate-400">{tech}</span>)}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
