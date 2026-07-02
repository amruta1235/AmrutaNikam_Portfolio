import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import Image from 'next/image';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16 overflow-hidden">
      {/* Animated background gradient effects */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-0 left-1/4 w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-cyan-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-0 right-1/4 w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-blue-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, -25, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/2 w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 bg-purple-500/5 rounded-full blur-3xl"
        />
      </div>

      <div className="mx-auto max-w-7xl grid items-center gap-8 lg:gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left order-2 lg:order-1"
        >
          <motion.div variants={itemVariants} className="mb-3 sm:mb-4 lg:mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2 py-2 sm:px-3 sm:py-1.5 lg:px-4 lg:py-2 text-[10px] sm:text-xs lg:text-sm text-cyan-200">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles size={12} className="sm:size-14 lg:size-10" />
            </motion.div>
            <span className="hidden sm:inline">Senior Software Engineer • React • Next.js • Node.js</span>
            <span className="sm:hidden">Senior Software Engineer</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-heading text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            <span className="inline-block">Building premium,</span>{' '}
            <span className="inline-block text-cyan-400">production-grade</span>{' '}
            <span className="inline-block">web systems</span>
            <br className="hidden sm:block" />
            <span className="inline-block">for fintech, blockchain,</span>{' '}
            <span className="inline-block">and SaaS teams.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:mt-6 sm:text-base lg:text-lg"
          >
            I design and ship scalable digital products with strong UX, accessible interfaces, and modern engineering discipline from discovery to launch.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:justify-center lg:justify-start"
          >
            <motion.a 
              href="#projects" 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-5 py-2.5 text-xs font-semibold text-white transition-all hover:shadow-lg hover:shadow-cyan-500/25 sm:px-6 sm:py-3 sm:text-sm lg:px-5 lg:py-2.5"
            >
              Explore Projects 
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight size={14} className="sm:size-16 lg:size-10" />
              </motion.span>
            </motion.a>
            <motion.a 
              href="/resume/Amruta_Nikam_Resume.pdf" 
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-600 bg-slate-900/50 px-5 py-2.5 text-xs font-semibold text-slate-100 backdrop-blur-sm transition-all hover:border-cyan-400/50 hover:bg-slate-800/50 hover:text-cyan-300 sm:px-6 sm:py-3 sm:text-sm lg:px-5 lg:py-2.5"
            >
              Download Resume 
              <ExternalLink size={14} className="sm:size-16 lg:size-10" />
            </motion.a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-6 flex flex-col gap-2 sm:mt-10 sm:flex-row sm:justify-center lg:justify-start"
          >
            <div className="grid grid-cols-3 gap-2 sm:flex sm:gap-3">
              {[
                { href: "https://www.linkedin.com/in/nikamamruta/", icon: Linkedin, label: "LinkedIn" },
                { href: "https://github.com/amruta1235", icon: Github, label: "GitHub" },
                { href: "mailto:amrutanikam1235@gmail.com", icon: Mail, label: "amrutanikam1235@gmail.com" }
              ].map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="group flex items-center justify-center gap-1 sm:gap-3 rounded-full border border-slate-700 bg-slate-900/50 px-2 py-2 sm:px-6 sm:py-3 text-[10px] sm:text-sm text-slate-300 backdrop-blur-sm transition-all hover:border-cyan-400/50 hover:bg-slate-800/50 hover:text-cyan-300"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <social.icon size={12} className="sm:size-18" />
                  </motion.div>
                  <span className="hidden sm:inline">{social.label}</span>
                  <span className="sm:hidden">{social.label === 'amrutanikam1235@gmail.com' ? 'Email' : social.label}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative flex justify-center lg:justify-end order-1 lg:order-2"
        >
          <motion.div
            whileHover={{ scale: 1.03, rotate: 1 }}
            transition={{ duration: 0.4 }}
            className="relative flex flex-col items-center gap-4"
          >
            {/* Animated ring around profile */}
            <div className="relative">
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-400/30"
                style={{
                  width: 'calc(100% + 16px)',
                  height: 'calc(100% + 16px)',
                  left: '-8px',
                  top: '-8px',
                }}
              />
              <motion.div
                animate={{
                  rotate: -360,
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 rounded-full border-2 border-dotted border-blue-400/20"
                style={{
                  width: 'calc(100% + 24px)',
                  height: 'calc(100% + 24px)',
                  left: '-12px',
                  top: '-12px',
                }}
              />
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 rounded-full bg-cyan-400/10 blur-xl"
              />
              
              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative overflow-hidden rounded-full border-4 border-white/10 bg-white/5 shadow-2xl shadow-blue-950/30 backdrop-blur-xl"
              >
                <Image 
                  src="/assets/profile/amruta.jpg" 
                  alt="Amruta Nikam" 
                  width={900} 
                  height={1100} 
                  className="h-[160px] w-[160px] object-cover object-[50%_0%] sm:h-[220px] sm:w-[220px] lg:h-[300px] lg:w-[300px]" 
                  priority 
                />
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/70 p-4 backdrop-blur-xl"
            >
              <div className="text-center">
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="text-xs sm:text-sm text-slate-400"
                >
                  Currently Working At
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.1 }}
                  className="text-sm sm:text-lg font-semibold text-white"
                >
                  Skylith InfoTech Pvt. Ltd
                </motion.p>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 }}
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-xs sm:text-sm text-emerald-300"
              >
                Open to opportunities
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3 }}
                className="text-center"
              >
                <motion.p
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="text-lg sm:text-xl font-bold text-cyan-400"
                >
                  2.9+ Years Experience
                </motion.p>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
