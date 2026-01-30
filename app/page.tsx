'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Instagram, 
  Mail, 
  MapPin, 
  Phone, 
  Download, 
  ExternalLink,
  Code2,
  Database,
  Globe,
  Cpu,
  Menu,
  X,
  CheckCircle2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Portfolio() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 1500);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setIsDarkMode(!isDarkMode);
      setTimeout(() => setIsTransitioning(false), 500);
    }, 300);
  };

  return (
    <main className="relative min-h-screen overflow-hidden selection:bg-gold/30">
      {/* Custom Luxury Cursor - Hidden on touch devices */}
      <motion.div 
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-gold-500/50 z-[9999] pointer-events-none hidden lg:block"
        animate={{ x: mousePos.x - 16, y: mousePos.y - 16 }}
        transition={{ type: "spring", damping: 30, stiffness: 200, mass: 0.5 }}
      />
      <motion.div 
        className={cn(
          "fixed top-0 left-0 w-1 h-1 rounded-full z-[9999] pointer-events-none hidden lg:block",
          isDarkMode ? "bg-emerald-400" : "bg-gold-500"
        )}
        animate={{ x: mousePos.x - 2, y: mousePos.y - 2 }}
        transition={{ type: "spring", damping: 20, stiffness: 500, mass: 0.1 }}
      />

      {/* Noise Texture */}
      <div className="noise-bg" />

      {/* Cinematic Transition Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 4, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "circOut" }}
            className={cn(
              "fixed top-10 right-10 w-64 h-64 rounded-full z-[100] pointer-events-none blur-3xl",
              !isDarkMode ? "bg-emerald-500/20" : "bg-gold-500/20"
            )}
          />
        )}
      </AnimatePresence>

      {/* Background Effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className={cn(
          "absolute inset-0 transition-colors duration-1000",
          isDarkMode ? "bg-emerald-950" : "bg-gold-50"
        )} />
        
        <div className="aurora-container absolute inset-0">
          <motion.div 
            animate={{ 
              backgroundColor: isDarkMode ? "rgba(16, 185, 129, 0.15)" : "rgba(212, 175, 55, 0.15)",
              x: mousePos.x * 0.05,
              y: mousePos.y * 0.05
            }}
            className="aurora-blob absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full" 
          />
          <motion.div 
            animate={{ 
              backgroundColor: isDarkMode ? "rgba(5, 150, 105, 0.1)" : "rgba(184, 134, 11, 0.1)",
              x: -mousePos.x * 0.03,
              y: -mousePos.y * 0.03
            }}
            className="aurora-blob absolute top-[40%] -right-[10%] w-[50%] h-[50%] rounded-full" 
          />
        </div>
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 md:py-6 flex justify-between items-center backdrop-blur-md border-b border-white/5">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl md:text-2xl font-bold tracking-tighter"
        >
          <span className={isDarkMode ? "text-emerald-400" : "text-gold-600"}>DA</span>
          <span className="text-[10px] ml-2 font-light uppercase tracking-widest opacity-60 hidden sm:inline">Portfolio</span>
        </motion.div>

        <div className="flex items-center gap-4 md:gap-8">
          <div className="hidden md:flex gap-8 text-[10px] font-bold uppercase tracking-[0.3em] opacity-70">
            {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-gold-500 transition-all hover:tracking-[0.4em]">
                {item}
              </a>
            ))}
          </div>
          
          <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 opacity-70"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={cn(
                "absolute top-full left-0 w-full p-8 flex flex-col gap-6 text-center glass-card border-t-0 rounded-b-3xl md:hidden",
                isDarkMode ? "bg-emerald-950/95" : "bg-white/95"
              )}
            >
              {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-bold uppercase tracking-[0.3em]"
                >
                  {item}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative pt-32 pb-20 px-6 flex flex-col items-center text-center min-h-[90vh] justify-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-[10px] md:text-sm uppercase tracking-[0.3em] mb-4 opacity-60 font-medium">
            MERN Stack Developer
          </h2>
          <h1 className={cn(
            "text-5xl sm:text-6xl md:text-8xl font-bold mb-6 tracking-tight leading-[1.1]",
            isDarkMode ? "green-gradient-text" : "gold-gradient-text"
          )}>
            Dawood Ali
          </h1>
          <p className="max-w-2xl mx-auto text-base md:text-xl opacity-80 leading-relaxed mb-10 font-light px-4">
            Crafting high-end digital experiences with technical excellence and luxury design. 
            Specializing in scalable full-stack applications.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 px-6">
            <motion.a
              href="https://photos.app.goo.gl/dupNjJqTn8Yj3NbT6"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                "px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 transition-all shadow-xl w-full sm:w-auto",
                isDarkMode 
                  ? "bg-emerald-500 text-emerald-950 hover:bg-emerald-400" 
                  : "bg-gold-500 text-white hover:bg-gold-600"
              )}
            >
              <Download size={18} /> Download CV
            </motion.a>
            <motion.a
              href="mailto:kamoka1227@gmail.com?subject=Portfolio Inquiry"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                "px-8 py-4 rounded-full font-semibold border transition-all flex items-center justify-center w-full sm:w-auto",
                isDarkMode 
                  ? "border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/10" 
                  : "border-gold-500/50 text-gold-600 hover:bg-gold-500/10"
              )}
            >
              Contact Me
            </motion.a>
          </div>
        </motion.div>
      </motion.section>

      {/* About Section */}
      <motion.section 
        id="about" 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="py-24 px-6 max-w-6xl mx-auto"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative group max-w-md mx-auto lg:max-w-none"
          >
            {/* Luxury Glow Background */}
            <div className={cn(
              "absolute -inset-4 rounded-[2.5rem] blur-3xl opacity-20 transition-opacity group-hover:opacity-40",
              isDarkMode ? "bg-emerald-500" : "bg-gold-500"
            )} />
            
            {/* Image Container */}
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden glass-card p-3 border-2 border-white/10">
              <div className="w-full h-full rounded-[1.5rem] bg-neutral-200 dark:bg-neutral-800 overflow-hidden relative">
                <img 
                  src="https://i.ibb.co/ymmZc5Pm/image.png" // Attempting direct link format from your ImgBB ID
                  alt="Dawood Ali"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  onError={(e) => {
                    // Fallback to a professional placeholder if the direct link fails
                    e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000";
                  }}
                />
                {/* Luxury Gradient Overlay */}
                <div className={cn(
                  "absolute inset-0 opacity-30 group-hover:opacity-10 transition-opacity duration-700",
                  isDarkMode 
                    ? "bg-gradient-to-t from-emerald-950 via-transparent to-transparent" 
                    : "bg-gradient-to-t from-gold-900 via-transparent to-transparent"
                )} />
              </div>
            </div>
            
            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className={cn(
                "absolute -bottom-4 -left-4 px-6 py-3 rounded-2xl glass-card border font-bold tracking-widest text-xs uppercase",
                isDarkMode ? "text-emerald-400 border-emerald-500/30" : "text-gold-600 border-gold-500/30"
              )}
            >
              Available for Hire
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className={cn(
              "text-3xl md:text-4xl font-bold mb-6",
              isDarkMode ? "text-emerald-400" : "text-gold-600"
            )}>About Me</h3>
            <p className="text-lg opacity-80 leading-relaxed mb-6">
              I am a passionate MERN Stack Developer based in Faisalabad, Pakistan. With a deep focus on creating robust and scalable web applications, I blend technical proficiency with a keen eye for premium design.
            </p>
            <p className="text-lg opacity-80 leading-relaxed">
              My approach is centered around trust, excellence, and delivering high-value solutions for founders and premium clients worldwide.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-black/5 dark:bg-white/5">
        <div className="max-w-6xl mx-auto">
          <h3 className={cn(
            "text-3xl font-bold mb-12 text-center",
            isDarkMode ? "text-emerald-400" : "text-gold-600"
          )}>Technical Arsenal</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'MongoDB', icon: <Database className="w-8 h-8" /> },
              { name: 'Express.js', icon: <Cpu className="w-8 h-8" /> },
              { name: 'React.js', icon: <Globe className="w-8 h-8" /> },
              { name: 'Node.js', icon: <Code2 className="w-8 h-8" /> },
            ].map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-card p-8 rounded-2xl flex flex-col items-center gap-4 text-center group"
              >
                <div className={cn(
                  "p-4 rounded-xl transition-colors",
                  isDarkMode ? "bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20" : "bg-gold-500/10 text-gold-600 group-hover:bg-gold-500/20"
                )}>
                  {skill.icon}
                </div>
                <span className="font-semibold tracking-wide">{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
        <h3 className={cn(
          "text-3xl font-bold mb-12",
          isDarkMode ? "text-emerald-400" : "text-gold-600"
        )}>Featured Works</h3>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Project 1 - Projector Platform */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl overflow-hidden group"
          >
            <div className="h-64 relative overflow-hidden">
              <img 
                src="https://b2670330.smushcdn.com/2670330/wp-content/uploads/2018/10/AdobeStock_107228620-Converted.png?lossy=1&strip=1&webp=1" 
                alt="Projector Platform"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <a 
                  href="https://projector3.vercel.app/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-full text-black hover:scale-110 transition-transform"
                >
                  <ExternalLink size={20} />
                </a>
                <button className="p-3 bg-white rounded-full text-black hover:scale-110 transition-transform">
                  <Github size={20} />
                </button>
              </div>
            </div>
            <div className="p-8">
              <h4 className="text-xl font-bold mb-2">Projector AI Platform</h4>
              <p className="opacity-70 mb-6 line-clamp-2">A cutting-edge web application designed for seamless project management and creative visualization.</p>
              <div className="flex gap-2">
                {['Next.js', 'React', 'Tailwind'].map(tag => (
                  <span key={tag} className="text-xs px-3 py-1 rounded-full border border-current opacity-50">{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Project 2 - SaaS Portfolio Builder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl overflow-hidden group"
          >
            <div className="h-64 relative overflow-hidden">
              <img 
                src="https://cdn.prod.website-files.com/6243c3bb3b5a1852803d0c7f/66b25889aa3e05376ae4d7f4_saas-landing-page.jpg" 
                alt="SaaS Portfolio Builder"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <a 
                  href="https://saa-s-portfolio-builder--Dawoodalikamoka.replit.app" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-full text-black hover:scale-110 transition-transform"
                >
                  <ExternalLink size={20} />
                </a>
                <button className="p-3 bg-white rounded-full text-black hover:scale-110 transition-transform">
                  <Github size={20} />
                </button>
              </div>
            </div>
            <div className="p-8">
              <h4 className="text-xl font-bold mb-2">SaaS Portfolio Builder</h4>
              <p className="opacity-70 mb-6 line-clamp-2">A professional-grade SaaS platform designed to help developers build and deploy stunning portfolios instantly.</p>
              <div className="flex gap-2">
                {['MERN', 'SaaS', 'Tailwind'].map(tag => (
                  <span key={tag} className="text-xs px-3 py-1 rounded-full border border-current opacity-50">{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience & Education */}
      <section className="py-24 px-6 bg-black/5 dark:bg-white/5">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h3 className={cn(
              "text-3xl font-bold mb-10",
              isDarkMode ? "text-emerald-400" : "text-gold-600"
            )}>Experience</h3>
            <div className="space-y-8">
              {[
                { title: 'Senior MERN Developer', company: 'Freelance', period: '2022 - Present' },
                { title: 'Full Stack Intern', company: 'Tech Solutions', period: '2021 - 2022' }
              ].map((exp, i) => (
                <div key={i} className="relative pl-8 border-l border-gold-500/30">
                  <div className={cn(
                    "absolute left-[-5px] top-0 w-[9px] h-[9px] rounded-full",
                    isDarkMode ? "bg-emerald-500" : "bg-gold-500"
                  )} />
                  <h4 className="font-bold text-lg">{exp.title}</h4>
                  <p className="opacity-60 text-sm mb-2">{exp.company} | {exp.period}</p>
                  <p className="opacity-80 text-sm">Delivering high-performance web applications for international clients.</p>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className={cn(
              "text-3xl font-bold mb-10",
              isDarkMode ? "text-emerald-400" : "text-gold-600"
            )}>Education</h3>
            <div className="space-y-8">
              {[
                { 
                  degree: 'BS Software Engineering', 
                  school: 'National University Of Modern Language', 
                  period: '2024 - 2028' 
                },
                { 
                  degree: 'MERN Stack Developer', 
                  school: 'Lahza Institute', 
                  period: '2025' 
                }
              ].map((edu, i) => (
                <div key={i} className="glass-card p-6 rounded-2xl transition-transform hover:scale-[1.02]">
                  <h4 className="font-bold text-lg">{edu.degree}</h4>
                  <p className="opacity-60 text-sm">{edu.school}</p>
                  <p className={cn(
                    "text-sm mt-2 font-medium",
                    isDarkMode ? "text-emerald-400" : "text-gold-600"
                  )}>{edu.period}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <motion.section 
        id="contact" 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="py-24 px-6 max-w-6xl mx-auto"
      >
        <div className="glass-card rounded-[2rem] p-6 md:p-16 grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <h3 className={cn(
              "text-3xl md:text-4xl font-bold mb-6",
              isDarkMode ? "text-emerald-400" : "text-gold-600"
            )}>Let's Create Something Extraordinary</h3>
            <p className="opacity-70 mb-10 text-base md:text-lg">Ready to elevate your digital presence? Reach out for collaborations or inquiries.</p>
            
            <div className="space-y-6">
              {[
                { icon: <Mail size={20} />, label: 'Email', value: 'kamoka1227@gmail.com' },
                { icon: <Phone size={20} />, label: 'Contact', value: '+92 304 5232227' },
                { icon: <MapPin size={20} />, label: 'Location', value: 'Faisalabad, Pakistan' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className={cn("p-3 rounded-full shrink-0", isDarkMode ? "bg-emerald-500/10 text-emerald-400" : "bg-gold-500/10 text-gold-600")}>
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] opacity-50 uppercase tracking-widest">{item.label}</p>
                    <p className="font-medium truncate text-sm md:text-base">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4 mt-12">
              {[
                { icon: <Linkedin size={20} />, link: 'https://linkedin.com/in/dawoodalikamoka' },
                { icon: <Instagram size={20} />, link: 'https://instagram.com/dawoodalikamoka' },
                { icon: <Github size={20} />, link: 'https://github.com' }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "p-3 rounded-full border transition-all hover:scale-110",
                    isDarkMode ? "border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10" : "border-gold-500/30 text-gold-600 hover:bg-gold-500/10"
                  )}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest opacity-50 ml-1">Name</label>
                <input required type="text" className="w-full bg-black/5 dark:bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold-500/50 transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest opacity-50 ml-1">Email</label>
                <input required type="email" className="w-full bg-black/5 dark:bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold-500/50 transition-colors" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest opacity-50 ml-1">Message</label>
              <textarea required rows={4} className="w-full bg-black/5 dark:bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold-500/50 transition-colors resize-none" />
            </div>
            <button 
              disabled={formStatus !== 'idle'}
              className={cn(
                "w-full py-4 rounded-xl font-bold tracking-widest uppercase transition-all shadow-lg flex items-center justify-center gap-2",
                isDarkMode ? "bg-emerald-500 text-emerald-950 hover:bg-emerald-400" : "bg-gold-500 text-white hover:bg-gold-600",
                formStatus !== 'idle' && "opacity-70 cursor-not-allowed"
              )}
            >
              {formStatus === 'idle' && "Send Message"}
              {formStatus === 'sending' && (
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="w-5 h-5 border-2 border-current border-t-transparent rounded-full"
                />
              )}
              {formStatus === 'success' && (
                <>
                  <CheckCircle2 size={20} /> Sent Successfully
                </>
              )}
            </button>
          </form>
        </div>
      </motion.section>

      <footer className="py-10 text-center opacity-40 text-sm tracking-widest uppercase">
        © 2024 Dawood Ali • Crafted with Excellence
      </footer>
    </main>
  );
}
