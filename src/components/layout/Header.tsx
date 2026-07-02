import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

type HeaderProps = {
  activeSection: string;
};

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ activeSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8" aria-label="Primary navigation">
        <Link href="#home" className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.24em] text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-400/10 text-cyan-300">AN</span>
          <span className="hidden sm:inline">Amruta Nikam</span>
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          {links.map((link) => (
            <a key={link.id} href={`#${link.id}`} className={`transition hover:text-cyan-300 ${activeSection === link.id ? 'text-cyan-300' : ''}`}>
              {link.label}
            </a>
          ))}
        </div>
        
        <div className="flex items-center gap-4">
          <a href="/resume/Amruta_Nikam_Resume.pdf" download className="hidden rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-cyan-400/50 hover:text-cyan-300 sm:inline-flex">
            Resume
          </a>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-full border border-slate-700 bg-slate-900/80 p-2 text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-slate-950/95 backdrop-blur-xl md:hidden">
          <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg font-medium transition hover:text-cyan-300 ${activeSection === link.id ? 'text-cyan-300' : 'text-slate-300'}`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/resume/Amruta_Nikam_Resume.pdf"
                download
                className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-cyan-400/50 hover:text-cyan-300"
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
