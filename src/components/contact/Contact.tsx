import { Mail, Phone } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { SectionHeading } from '../common/SectionHeading';

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-16">
      <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-glow backdrop-blur-xl lg:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading eyebrow="Contact" title="Let’s build something ambitious together." description="I’m available for senior product engineering roles, full-stack leadership opportunities, and high-impact platform work." />
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="mailto:amrutanikam1235@gmail.com" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-3 font-semibold text-white transition hover:scale-[1.01]"> <Mail size={18} /> Send Email </a>
              <a href="tel:+917385424368" className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950/70 px-6 py-3 font-semibold text-slate-100 transition hover:border-cyan-400/50 hover:text-cyan-300"> <Phone size={18} /> Call Now </a>
            </div>
          </div>
          <Card className="border-white/10 bg-slate-950/70">
            <CardHeader>
              <CardTitle className="text-white">Quick Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <input className="w-full rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 outline-none" placeholder="Your name" />
              <input className="w-full rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 outline-none" placeholder="Your email" />
              <textarea className="min-h-32 w-full rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 outline-none" placeholder="Tell me about your project" />
              <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white">Send Message</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
