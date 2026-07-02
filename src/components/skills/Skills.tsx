import { motion } from 'framer-motion';
import { skillGroups, technologies } from '../../data/portfolio';
import { SectionHeading } from '../common/SectionHeading';

export function Skills() {
  return (
    <>
      <section id="skills" className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-16">
        <SectionHeading eyebrow="Technical Skills" title="Versatile across product, frontend, and delivery." />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {skillGroups.map((group, index) => (
            <motion.div key={group.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.05 }} className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-8 backdrop-blur-xl">
              <h3 className="text-lg font-semibold text-white">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {group.skills.map((skill) => <span key={skill} className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-sm text-cyan-200">{skill}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-16">
        <SectionHeading eyebrow="Tech Stack" title="A modern stack tuned for scale and velocity." />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {technologies.map((item) => (
            <motion.div key={item.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">{item.name}</p>
              <p className="mt-3 text-sm leading-7 text-slate-400">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
