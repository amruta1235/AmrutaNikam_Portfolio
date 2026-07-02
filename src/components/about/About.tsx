import { motion } from 'framer-motion';
import { Layers3 } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';

const highlights = ['Product-minded engineering', 'Design systems', 'Clean architecture', 'Cross-functional leadership'];
const focusPoints = [
  'End-to-end product development from discovery to production launch.',
  'Responsive, performance-optimized interfaces for complex product workflows.',
  'Secure, maintainable APIs and thoughtful frontend architecture.',
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-16">
      <SectionHeading eyebrow="About Me" title="A senior engineer focused on polished execution and scalable product impact." description="I bring hands-on experience building robust web platforms across fintech, blockchain, commerce, and enterprise product domains. My work centers on thoughtful architecture, product clarity, and reliable delivery." />
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-8 shadow-glow backdrop-blur-xl">
          <p className="text-lg leading-8 text-slate-300">Results-driven engineer with 2.5+ years delivering scalable web applications and high-quality product experiences. My work spans production platforms in payments, trading, crypto, commerce, and corporate web products with a strong focus on performance and maintainability.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {highlights.map((item) => <span key={item} className="rounded-full border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm text-slate-300">{item}</span>)}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} className="rounded-[1.75rem] border border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-950/90 p-8">
          <div className="flex items-center gap-3 text-cyan-300"><Layers3 size={20} /><span className="text-sm font-semibold uppercase tracking-[0.24em]">Core focus</span></div>
          <ul className="mt-6 space-y-4 text-slate-300">
            {focusPoints.map((item) => <li key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4">{item}</li>)}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
