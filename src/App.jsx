import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  GraduationCap,
  Award,
  Terminal,
  Layout,
  Settings,
  ArrowDown,
  ArrowRight,
  Menu,
  X,
  CheckCircle2,
  Send
} from 'lucide-react';
import Canvas3D from './components/Canvas3D';

const GithubIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeExperience, setActiveExperience] = useState('platform3');
  const [formStatus, setFormStatus] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [stats, setStats] = useState({ exp: 0, vuln: 1200, projects: 0 });

  // Stats counting animation effect
  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 50;
    const stepTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setStats({
        exp: Math.min(3, Math.round((3 / steps) * step * 10) / 10),
        vuln: Math.max(150, Math.round(1200 - ((1200 - 150) / steps) * step)),
        projects: Math.min(5, Math.round((5 / steps) * step))
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormStatus(null), 4000);
    }, 1500);
  };

  const experiences = {
    platform3: {
      role: 'Software Development Engineer 1',
      company: 'Platform 3 Solutions',
      period: 'Nov 2024 – Present',
      bullets: [
        'Architected and implemented a unified HashiCorp Vault configuration system, eliminating configuration duplication across all microservices and significantly securing secrets management.',
        'Upgraded the ETL ingestion framework from a single-threaded Amazon EMR processing system to a fully parallelized ingestion pipeline, incorporating compliance validation, event-distribution, and a dynamic EMR allocation algorithm.',
        'Led a critical Spring Boot platform-wide migration from v2.7 to v3.5.3 across the entire ADS platform, ensuring compatibility with the latest security standards with zero downtime.',
        'Spearheaded a security remediation initiative using dependency tracking tools, successfully reducing critical vulnerabilities by 87.5% (from 1,200 down to 150).',
        'Designed and implemented a Spring Batch framework for heavy background job management (DATA_DELETE, APPLICATION_EXPORT) replacing unstable legacy processing.',
        'Integrated ORC (Optimized Row Columnar) formatter into the ETL pipeline, achieving superior data compression ratios and high-performance Trino query execution.',
        'Built and integrated dependency tracker with Software Bill of Materials (SBOM) generation capabilities and Jaeger tracing portal for real-time microservices monitoring.',
        'Optimized data source creation APIs and implemented partitioning/bucketing strategies in Hadoop layers to optimize analytical query efficiency.'
      ]
    },
    tcs: {
      role: 'Assistant Systems Engineer',
      company: 'Tata Consultancy Services',
      period: 'Feb 2022 – July 2023',
      bullets: [
        'Developed RESTful APIs and maintained a monolithic Spring Boot core application used across multiple internal business units.',
        'Optimized complex database queries and refined exception-handling mechanisms, improving overall application reliability and stability.',
        'Collaborated closely with cross-functional product teams to perform requirement analysis, feature design, bug fixing, and live production support.',
        'Supported releases, testing routines, backend operations, and participated in regular sprint meetings and peer code reviews.'
      ]
    }
  };

  const projects = [
    {
      title: 'Restaurant Billing System (SaaS Backend)',
      tech: ['Spring Boot', 'PostgreSQL', 'Redis', 'JWT', 'Docker', 'Flyway'],
      desc: 'A full-scale multi-tenant SaaS backend for restaurant billing with complete data isolation (RLS-ready), role-based access, and per-restaurant dynamic configuration.',
      features: [
        'JWT Auth with automatic token rotation and tenant context resolution',
        'Offline-first mobile sync with delta updates and conflict resolution',
        'Dynamic feature gates enabling premium modules per tenant',
        'Redis caching, Prometheus metrics, and Flyway database migrations'
      ],
      github: 'https://github.com'
    },
    {
      title: 'Production-Grade S3 Manager',
      tech: ['Spring Boot', 'AWS S3', 'PostgreSQL', 'Jasypt', 'JWT', 'Docker'],
      desc: 'An AWS S3 compatible storage management backend providing multi-credential support, secure object manipulation, and comprehensive bucket analytics.',
      features: [
        'Multi-credential support with AES-256 Jasypt encryption',
        'Brute-force prevention with automatic account lockouts',
        'Analytics engine for object count, size distribution, and history',
        'Detailed audit logging tracking every transaction and validation'
      ],
      github: 'https://github.com'
    },
    {
      title: 'Stock Photo Generator AI',
      tech: ['React.js', 'Spring Boot', 'Spring AI', 'PostgreSQL', 'Tailwind CSS'],
      desc: 'An intuitive and responsive platform where users can generate custom high-resolution stock photos by submitting prompts to an AI-powered Spring Boot backend.',
      features: [
        'Real-time image generation preview for enhanced user experience',
        'RESTful APIs utilizing Spring AI to process complex prompts',
        'Responsive React frontend with modern styled grid galleries'
      ],
      github: 'https://github.com'
    }
  ];

  const skillCategories = [
    {
      title: 'Backend Development',
      icon: <Terminal className="text-indigo-400 w-6 h-6" />,
      skills: ['Java', 'Spring Boot', 'Hibernate', 'Kafka', 'Feign Client', 'Redis', 'Hadoop Ecosystem', 'Trino']
    },
    {
      title: 'Frontend Development',
      icon: <Layout className="text-blue-400 w-6 h-6" />,
      skills: ['React.js', 'Vue.js', 'Vuetify', 'HTML5', 'CSS3', 'Tailwind CSS']
    },
    {
      title: 'Infrastructure & Tools',
      icon: <Settings className="text-cyan-400 w-6 h-6" />,
      skills: ['Docker', 'HashiCorp Vault', 'AWS S3', 'Git', 'REST APIs', 'Dependency Tracker', 'Jaeger', 'PostgreSQL']
    }
  ];

  return (
    <div className="relative min-h-screen text-gray-200 font-sans selection:bg-indigo-500/30 selection:text-white overflow-x-hidden">
      {/* Fixed Ambient Background */}
      <div className="fixed inset-0 -z-50 w-full h-full bg-[#02040a] overflow-hidden pointer-events-none">
        {/* Dark Gradient: black to deep blue */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#02040a] via-[#05112e] to-[#02040a]"></div>
        
        {/* Fixed dot grid backdrop */}
        <div className="absolute inset-0 opacity-40 grid-bg-fixed"></div>
        
        {/* Noise overlay */}
        <div className="absolute inset-0 opacity-[0.015] bg-noise pointer-events-none"></div>

        {/* Ambient radial glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-500/5 blur-[80px]"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-blue-500/5 blur-[100px]"></div>
      </div>

      {/* 3D Background Canvas */}
      <Canvas3D />

      {/* HEADER / NAV */}
      <header className="fixed top-0 left-0 w-full z-50 glass border-b border-white/5 py-4">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 cursor-pointer font-bold text-xl tracking-tight text-white"
            onClick={() => handleScroll('hero')}
          >
            <span className="text-indigo-500 font-mono">&lt;/&gt;</span>
            <span>Ganeshkumar</span>
          </motion.div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            {['About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => handleScroll(item.toLowerCase())}
                className="hover:text-white transition-colors cursor-pointer relative py-1 group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </nav>

          <div className="hidden md:block">
            <button
              onClick={() => handleScroll('contact')}
              className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 border border-indigo-400/20 rounded-full transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(99,102,241,0.2)] hover:shadow-[0_0_20px_rgba(99,102,241,0.4)]"
            >
              Let's Talk
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white hover:text-indigo-400 transition-colors z-50"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-full left-0 w-full glass-light border-b border-white/5 py-6 md:hidden overflow-hidden"
            >
              <div className="flex flex-col items-center gap-5">
                {['About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => handleScroll(item.toLowerCase())}
                    className="text-lg font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                ))}
                <button
                  onClick={() => handleScroll('contact')}
                  className="px-6 py-2 w-[80%] max-w-xs text-center font-medium text-white bg-indigo-600 rounded-full shadow-lg"
                >
                  Let's Talk
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section id="hero" className="min-h-screen flex items-center pt-24 pb-16 relative overflow-hidden">

        {/* Desktop-only: Centered Profile Cutout as absolute background */}
        <div className="hidden lg:flex absolute inset-0 justify-center items-end pointer-events-none z-10 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative w-full h-[90%] max-w-4xl flex justify-center items-end"
          >
            <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[70%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.2)_0%,rgba(59,130,246,0.08)_45%,transparent_70%)] blur-2xl -z-10 pointer-events-none"></div>
            <div className="absolute top-[25%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[70px] -z-10 mix-blend-screen pointer-events-none"></div>
            <div className="absolute top-[35%] left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full bg-cyan-500/8 blur-[55px] -z-10 mix-blend-screen pointer-events-none"></div>
            <motion.img
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              src={`${import.meta.env.BASE_URL}profile.png`}
              alt="Ganeshkumar Moorthy"
              className="h-full w-auto object-contain select-none pointer-events-none drop-shadow-[0_0_50px_rgba(99,102,241,0.3)] filter contrast-[1.05] brightness-[1.02]"
            />
          </motion.div>
        </div>

        {/* ── MOBILE / TABLET layout (below lg) ── */}
        <div className="lg:hidden w-full flex flex-col items-center px-6 sm:px-10 gap-6 relative z-20 py-4">

          {/* Profile image — in-flow, no text overlap */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative w-48 sm:w-64 flex-shrink-0"
          >
            <div className="absolute inset-0 rounded-full bg-indigo-600/20 blur-2xl scale-125 pointer-events-none"></div>
            <img
              src={`${import.meta.env.BASE_URL}profile.png`}
              alt="Ganeshkumar Moorthy"
              className="w-full h-auto object-contain drop-shadow-[0_0_30px_rgba(99,102,241,0.4)] filter contrast-[1.05] brightness-[1.02] relative z-10"
            />
          </motion.div>

          {/* Text content — centred below image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center w-full"
          >
            <h2 className="text-sm sm:text-base font-bold text-indigo-400 tracking-wider mb-2 uppercase font-mono">
              Ganeshkumar Moorthy
            </h2>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.15] mb-4">
              I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Ganeshkumar</span>,<br />
              a Software Developer
            </h1>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-6 max-w-md mx-auto">
              Specialized in architecting high-performance Java &amp; Spring Boot backends, securing enterprise configurations, and engineering scalable ingestion pipelines.
            </p>
            <div className="flex justify-center">
              <button
                onClick={() => handleScroll('about')}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#0052e0] hover:bg-[#0047c2] text-white flex items-center justify-center transition-all duration-300 group cursor-pointer shadow-[0_0_20px_rgba(0,82,224,0.4)] hover:scale-105"
              >
                <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          {/* Sidebar info cards — stacked in grid below text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            <div className="border-l-2 border-indigo-500/50 pl-4 py-2 bg-white/[0.02] rounded-r-lg">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">About Me</h3>
              <p className="mt-1 text-xs text-gray-400 leading-relaxed">Transitioned from Mechanical Engineering via Scaler Academy.</p>
              <button onClick={() => handleScroll('about')} className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-indigo-400 uppercase tracking-wider font-mono cursor-pointer">
                Learn More <ArrowRight size={10} />
              </button>
            </div>
            <div className="border-l-2 border-blue-500/50 pl-4 py-2 bg-white/[0.02] rounded-r-lg">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">My Work</h3>
              <p className="mt-1 text-xs text-gray-400 leading-relaxed">SaaS billing, AWS S3 adapters, and AI photo generators.</p>
              <button onClick={() => handleScroll('projects')} className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-blue-400 uppercase tracking-wider font-mono cursor-pointer">
                Browse Portfolio <ArrowRight size={10} />
              </button>
            </div>
            <div className="border-l-2 border-cyan-500/50 pl-4 py-2 bg-white/[0.02] rounded-r-lg">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Follow Me</h3>
              <div className="mt-2 flex items-center gap-3">
                <a href="https://github.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white border border-white/5 transition-all"><GithubIcon className="w-3.5 h-3.5" /></a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white border border-white/5 transition-all"><LinkedinIcon className="w-3.5 h-3.5" /></a>
                <a href="mailto:ganeshkumarg024@gmail.com" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white border border-white/5 transition-all"><Mail size={14} /></a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── DESKTOP layout (lg+) ── */}
        <div className="hidden lg:flex w-full items-center justify-between relative z-20 px-16">

          {/* Left Column */}
          <div className="w-[38%] flex flex-col justify-center items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-start text-left w-full"
            >
              <div className="w-24 h-1 bg-white mb-8"></div>
              <h2 className="text-xl xl:text-2xl font-bold text-indigo-400 tracking-wider mb-3 uppercase font-mono">
                Ganeshkumar Moorthy
              </h2>
              <h1 className="text-5xl xl:text-6xl font-black text-white tracking-tight leading-[1.1] mb-6">
                I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Ganeshkumar</span>,<br />
                a Software Developer
              </h1>
              <p className="text-gray-400 text-base xl:text-lg max-w-lg leading-relaxed mb-8">
                Specialized in architecting high-performance Java &amp; Spring Boot backends, securing enterprise configurations, and engineering scalable ingestion pipelines.
              </p>
              <div className="flex justify-start">
                <button
                  onClick={() => handleScroll('about')}
                  className="w-16 h-16 rounded-full bg-[#0052e0] hover:bg-[#0047c2] text-white flex items-center justify-center transition-all duration-300 group cursor-pointer shadow-[0_0_20px_rgba(0,82,224,0.4)] hover:scale-105"
                >
                  <ArrowDown className="w-6 h-6 group-hover:translate-y-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Center spacer */}
          <div className="w-[28%] pointer-events-none"></div>

          {/* Right Column */}
          <div className="w-[26%] flex flex-col gap-10 text-left">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="border-l-2 border-indigo-500/50 pl-5">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">About Me</h3>
              <p className="mt-2 text-sm text-gray-400 leading-relaxed">Transitioned from Mechanical Engineering to Software Engineering via Scaler Academy. Focused on secure, scalable enterprise architectures.</p>
              <button onClick={() => handleScroll('about')} className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors uppercase tracking-wider font-mono cursor-pointer">Learn More <ArrowRight size={12} /></button>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="border-l-2 border-blue-500/50 pl-5">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">My Work</h3>
              <p className="mt-2 text-sm text-gray-400 leading-relaxed">Expertise building multi-tenant SaaS billing, AWS S3 storage adapters, and AI stock photo generators.</p>
              <button onClick={() => handleScroll('projects')} className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors uppercase tracking-wider font-mono cursor-pointer">Browse Portfolio <ArrowRight size={12} /></button>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="border-l-2 border-cyan-500/50 pl-5">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Follow Me</h3>
              <div className="mt-3 flex items-center gap-4">
                <a href="https://github.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all border border-white/5"><GithubIcon className="w-4 h-4" /></a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-indigo-600/20 transition-all border border-white/5"><LinkedinIcon className="w-4 h-4" /></a>
                <a href="mailto:ganeshkumarg024@gmail.com" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-indigo-600/20 transition-all border border-white/5"><Mail size={16} /></a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="py-12 border-y border-white/5 glass relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-white">{stats.exp}+</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider font-mono mt-1">Years Experience</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-indigo-400">{stats.vuln}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider font-mono mt-1">Vulnerabilities Solved</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-cyan-400">87.5%</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider font-mono mt-1">Security Remediation</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-white">{stats.projects}+</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider font-mono mt-1">SaaS & AI Systems</div>
          </div>
        </div>
      </section>

      {/* ABOUT ME SECTION */}
      <section id="about" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <span className="text-indigo-400 text-xs font-mono tracking-widest uppercase">/ About Me</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 leading-tight">My Journey & Philosophy</h2>
            
            <div className="mt-8 flex flex-col gap-6">
              <div className="glass-light p-5 rounded-xl border border-white/5">
                <div className="flex items-center gap-3">
                  <GraduationCap className="text-indigo-400 w-5 h-5" />
                  <span className="font-semibold text-white">Fullstack Transition</span>
                </div>
                <p className="mt-2 text-xs text-gray-400">
                  Completed an intensive Fullstack Development curriculum at Scaler Academy (2023-2024) to transition from my Mechanical Engineering background.
                </p>
              </div>

              <div className="glass-light p-5 rounded-xl border border-white/5">
                <div className="flex items-center gap-3">
                  <Award className="text-cyan-400 w-5 h-5" />
                  <span className="font-semibold text-white">Recognition</span>
                </div>
                <p className="mt-2 text-xs text-gray-400">
                  Received the "Team Member Recognition's Award" in 2023 for dedication, speed, and clean code implementation.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col justify-between">
            <div className="space-y-6 text-gray-400 text-base sm:text-lg leading-relaxed">
              <p>
                Hello! I'm Ganeshkumar, a passionate <span className="text-white font-semibold">Software Developer</span> based in Chennai. My expertise lies in backend engine development using Java, Spring Boot, Hibernate, and Kafka, along with a deep familiarity of data processing layers like EMR and Hadoop.
              </p>
              <p>
                I thrive on solving complex, real-world problems. Whether it's refactoring legacy monoliths into robust microservices, securing credentials with Vault, or tuning analytical SQL queries on Trino/Hadoop, I am always focused on quality, speed, and safety.
              </p>
              <p>
                My educational pivot from Mechanical Engineering (B.E. 2021) to Fullstack Software Engineering has given me a unique, disciplined systems-level approach to coding: I build to scale, compress for performance, and decouple for ultimate maintenance.
              </p>
            </div>

            {/* Micro Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 pt-8 border-t border-white/5">
              <div className="flex gap-3">
                <MapPin className="text-indigo-400 flex-shrink-0 w-5 h-5" />
                <div>
                  <h4 className="text-xs font-mono text-gray-500 uppercase">Location</h4>
                  <p className="text-sm font-semibold text-white">Chennai, India</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail className="text-blue-400 flex-shrink-0 w-5 h-5" />
                <div>
                  <h4 className="text-xs font-mono text-gray-500 uppercase">Email</h4>
                  <p className="text-sm font-semibold text-white break-all">ganeshkumarg024@gmail.com</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="text-cyan-400 flex-shrink-0 w-5 h-5" />
                <div>
                  <h4 className="text-xs font-mono text-gray-500 uppercase">Phone</h4>
                  <p className="text-sm font-semibold text-white">+91 6379015821</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="py-24 border-y border-white/5 glass relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-indigo-400 text-xs font-mono tracking-widest uppercase">/ Capabilities</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Technical Toolbelt</h2>
            <p className="text-gray-400 mt-3">From enterprise frameworks to real-time events and data formats</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="glass-light p-8 rounded-2xl border border-white/5 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex items-center gap-3 mb-6">
                  {category.icon}
                  <h3 className="text-lg font-bold text-white">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-3 py-1.5 text-xs font-medium text-gray-300 bg-white/5 border border-white/5 rounded-lg hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <span className="text-indigo-400 text-xs font-mono tracking-widest uppercase">/ Timeline</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Work History</h2>
            <p className="text-gray-400 mt-4 leading-relaxed">
              Professional software developer milestones. Click on a company to review full project implementations and architectural contributions.
            </p>

            <div className="mt-8 flex flex-row lg:flex-col gap-3 overflow-x-auto pb-4 lg:pb-0">
              <button
                onClick={() => setActiveExperience('platform3')}
                className={`px-5 py-3 rounded-xl font-semibold text-sm transition-all text-left flex-shrink-0 cursor-pointer ${
                  activeExperience === 'platform3'
                    ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                Platform 3 Solutions (2024-Present)
              </button>
              <button
                onClick={() => setActiveExperience('tcs')}
                className={`px-5 py-3 rounded-xl font-semibold text-sm transition-all text-left flex-shrink-0 cursor-pointer ${
                  activeExperience === 'tcs'
                    ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                Tata Consultancy Services (2022-2023)
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeExperience}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="glass p-8 rounded-2xl border border-white/5 relative"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">{experiences[activeExperience].role}</h3>
                    <p className="text-indigo-400 font-semibold font-mono text-sm mt-1">
                      {experiences[activeExperience].company}
                    </p>
                  </div>
                  <span className="px-3 py-1 text-xs font-mono text-gray-400 bg-white/5 border border-white/5 rounded-full inline-block">
                    {experiences[activeExperience].period}
                  </span>
                </div>

                <ul className="space-y-4">
                  {experiences[activeExperience].bullets.map((bullet, idx) => (
                    <li key={idx} className="flex gap-3 text-sm sm:text-base text-gray-400 leading-relaxed">
                      <span className="text-indigo-500 font-bold mt-1.5">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* PROJECTS / PORTFOLIO SECTION */}
      <section id="projects" className="py-24 border-t border-white/5 glass relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <div>
              <span className="text-indigo-400 text-xs font-mono tracking-widest uppercase">/ Featured Creations</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Projects Portfolio</h2>
            </div>
            <p className="text-gray-400 max-w-md">
              A showcase of end-to-end backend engineering, multi-tenancy context routing, AWS integrations, and AI models.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="glass-light rounded-2xl border border-white/5 overflow-hidden flex flex-col justify-between"
              >
                <div className="p-8">
                  {/* Category Header */}
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold text-indigo-400 font-mono uppercase">PROD-GRADE BACKEND</span>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      <ExternalLink size={18} />
                    </a>
                  </div>

                  <h3 className="text-xl font-bold text-white leading-snug">{project.title}</h3>
                  <p className="text-gray-400 text-sm mt-3 leading-relaxed">{project.desc}</p>

                  <div className="mt-6 border-t border-white/5 pt-4">
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 font-mono">Key Mechanisms</h4>
                    <ul className="space-y-2">
                      {project.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex gap-2 items-start text-xs text-gray-400 leading-normal">
                          <CheckCircle2 size={12} className="text-indigo-500 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-8 pb-8 pt-4 bg-black/20 border-t border-white/5 flex flex-wrap gap-1.5">
                  {project.tech.map((badge, bIdx) => (
                    <span
                      key={bIdx}
                      className="px-2.5 py-1 text-[10px] font-bold text-gray-400 bg-white/5 rounded font-mono"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 px-6 max-w-5xl mx-auto relative z-10">
        <div className="glass p-8 sm:p-12 rounded-3xl border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[30%] h-[30%] bg-indigo-500/10 blur-[60px] pointer-events-none -z-10"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side details */}
            <div className="lg:col-span-5">
              <span className="text-indigo-400 text-xs font-mono tracking-widest uppercase">/ Connection</span>
              <h2 className="text-3xl font-bold text-white mt-2 leading-tight">Get in Touch</h2>
              <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                Have an architecture question, need assistance with Spring Boot upgrades, or want to discuss a software role? Drop a message.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-indigo-400 border border-white/5">
                    <Mail size={16} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono text-gray-500 uppercase">Direct Email</h4>
                    <p className="text-sm font-semibold text-white">ganeshkumarg024@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-cyan-400 border border-white/5">
                    <Phone size={16} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono text-gray-500 uppercase">Phone Call</h4>
                    <p className="text-sm font-semibold text-white">+91 6379015821</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-blue-400 border border-white/5">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono text-gray-500 uppercase">Current Address</h4>
                    <p className="text-sm font-semibold text-white">Chennai, Tamil Nadu, India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side form */}
            <div className="lg:col-span-7">
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-gray-400 uppercase mb-1">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-indigo-500 focus:outline-none text-white text-sm transition-all focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-gray-400 uppercase mb-1">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-indigo-500 focus:outline-none text-white text-sm transition-all focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono text-gray-400 uppercase mb-1">Message Content</label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hello Ganeshkumar, let's talk about..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-indigo-500 focus:outline-none text-white text-sm transition-all focus:ring-1 focus:ring-indigo-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className="w-full py-3 px-6 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 disabled:opacity-50 shadow-[0_0_15px_rgba(99,102,241,0.2)]"
                >
                  {formStatus === 'sending' ? (
                    'Sending Message...'
                  ) : formStatus === 'success' ? (
                    <>
                      <CheckCircle2 size={16} /> Message Dispatched!
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Shoot Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 border-t border-white/5 glass text-center text-xs text-gray-500 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© 2026 Ganeshkumar Moorthy. Crafted with React, Tailwind v4 & Three.js.</p>
          <div className="flex gap-4">
            <button onClick={() => handleScroll('hero')} className="hover:text-white transition-colors cursor-pointer">
              Back to Top ↑
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
