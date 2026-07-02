'use client';

import { useEffect, useState } from 'react';
import { About } from '../components/about/About';
import { Contact } from '../components/contact/Contact';
import { Experience } from '../components/experience/Experience';
import { Hero } from '../components/hero/Hero';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Projects } from '../components/projects/Projects';
import { Skills } from '../components/skills/Skills';

export default function HomePage() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = ['home', 'about', 'experience', 'skills', 'projects', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.20),transparent_35%),radial-gradient(circle_at_top_right,_rgba(139,92,246,0.18),transparent_25%),#030712] text-text">
      <Header activeSection={activeSection} />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
