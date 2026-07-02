export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-400 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>© 2026 Amruta Nikam. Built for thoughtful product engineering and enterprise-scale delivery.</p>
        <div className="flex items-center gap-4">
          <a href="#home" className="transition hover:text-cyan-300">Back to top</a>
          <a href="/resume/Amruta_Nikam_Resume.pdf" download className="transition hover:text-cyan-300">Resume</a>
        </div>
      </div>
    </footer>
  );
}
