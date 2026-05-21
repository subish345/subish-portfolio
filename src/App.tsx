import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { 
  Terminal as TerminalIcon, Code, Database, Monitor, GraduationCap, 
  Award, Phone, Mail, MapPin, Sparkles, Menu, X, ArrowUp, 
  ExternalLink, Github, Linkedin, Eye, Cpu, Radio, ShieldCheck
} from 'lucide-react';

// Components
import CustomCursor from './components/CustomCursor';
import MatrixRain from './components/MatrixRain';
import Terminal from './components/Terminal';
import SkillTree from './components/SkillTree';
import ProjectArcade from './components/ProjectArcade';
import ResumeViewer from './components/ResumeViewer';
import CyberTimeline from './components/CyberTimeline';
import ContactForm from './components/ContactForm';

export default function App() {
  const [matrixActive, setMatrixActive] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [typedRole, setTypedRole] = useState('');
  
  // Typing effect variables
  const roles = [
    'Application Developer',
    'Linux Customizer',
    'AI Tech Enthusiast',
    'System Problem Solver'
  ];
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Handle typing effect
  useEffect(() => {
    const currentRole = roles[roleIdx];
    let timer: number;

    if (isDeleting) {
      timer = window.setTimeout(() => {
        setTypedRole(currentRole.substring(0, charIdx - 1));
        setCharIdx(prev => prev - 1);
      }, 50);
    } else {
      timer = window.setTimeout(() => {
        setTypedRole(currentRole.substring(0, charIdx + 1));
        setCharIdx(prev => prev + 1);
      }, 100);
    }

    if (!isDeleting && charIdx === currentRole.length) {
      // Pause at full text
      timer = window.setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && charIdx === 0) {
      setIsDeleting(false);
      setRoleIdx(prev => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [charIdx, isDeleting, roleIdx]);

  // Handle scroll events (active section highlight & scroll-to-top button)
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);

      const sections = ['home', 'terminal', 'skills', 'projects', 'experience', 'resume', 'contact'];
      const scrollPosition = window.scrollY + 250;

      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sec);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'terminal', label: 'Shell' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Arcade' },
    { id: 'experience', label: 'Capabilities' },
    { id: 'resume', label: 'Resume' },
    { id: 'contact', label: 'Secure Link' }
  ];

  return (
    <div className="min-h-screen bg-cyber-bg text-gray-300 font-sans relative overflow-x-hidden scanlines selection:bg-neon-magenta selection:text-black">
      {/* Custom Neon Cursor */}
      <CustomCursor />

      {/* Matrix Rain Canvas Background */}
      <MatrixRain active={matrixActive} />

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-neon-cyan via-neon-magenta to-neon-purple z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Sticky Neon Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-cyber-bg/80 backdrop-blur-md border-b border-gray-900/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <div 
              onClick={() => scrollToSection('home')} 
              className="flex items-center gap-2 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-black border border-neon-cyan/40 flex items-center justify-center shadow-[0_0_10px_rgba(0,240,255,0.2)] group-hover:border-neon-cyan group-hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all duration-300">
                <span className="font-orbitron font-black text-neon-cyan text-lg select-none">S</span>
              </div>
              <div className="flex flex-col text-left">
                <span className="font-orbitron font-black tracking-widest text-white text-sm group-hover:text-neon-cyan transition-colors">
                  S.P. SUBISH
                </span>
                <span className="text-[9px] font-mono tracking-wider text-neon-magenta animate-pulse">
                  SYSTEMS_ENG_v1.0
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3.5 py-2 rounded-lg font-orbitron text-xs font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                    activeSection === item.id
                      ? 'text-neon-cyan bg-neon-cyan/5 border-b border-neon-cyan shadow-[inset_0_-1px_0_var(--color-neon-cyan)]'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              {/* Matrix Rain Toggle */}
              <button
                onClick={() => setMatrixActive(!matrixActive)}
                className={`ml-4 p-2 rounded-lg border transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
                  matrixActive
                    ? 'border-neon-green text-neon-green bg-neon-green/10 shadow-[0_0_10px_rgba(57,255,20,0.3)]'
                    : 'border-gray-800 text-gray-500 hover:border-gray-700 hover:text-gray-300'
                }`}
                title="Toggle Matrix Rain Effect"
              >
                <Radio className={`w-4 h-4 ${matrixActive ? 'animate-pulse' : ''}`} />
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider">Matrix</span>
              </button>
            </div>

            {/* Mobile Menu Buttons */}
            <div className="flex items-center gap-3 lg:hidden">
              {/* Mobile Matrix Toggle */}
              <button
                onClick={() => setMatrixActive(!matrixActive)}
                className={`p-2 rounded-lg border transition-all duration-300 cursor-pointer ${
                  matrixActive
                    ? 'border-neon-green text-neon-green bg-neon-green/10'
                    : 'border-gray-800 text-gray-500'
                }`}
              >
                <Radio className="w-4 h-4" />
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg border border-gray-800 text-gray-400 hover:text-white hover:border-gray-700 cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-gray-900 bg-cyber-bg/95 backdrop-blur-lg"
            >
              <div className="px-4 py-4 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`block w-full text-left px-4 py-3 rounded-xl font-orbitron text-xs font-bold tracking-widest uppercase transition-all ${
                      activeSection === item.id
                        ? 'text-neon-cyan bg-neon-cyan/10 border-l-2 border-neon-cyan'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Container */}
      <main className="relative z-10 pt-16 md:pt-20">
        
        {/* SECTION 1: HERO */}
        <section id="home" className="min-h-[calc(100vh-80px)] flex flex-col justify-center relative py-12 md:py-20">
          {/* Glowing Background Orbs */}
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-neon-cyan/5 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-neon-magenta/5 rounded-full blur-[120px] animate-pulse" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Details */}
            <div className="lg:col-span-7 text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-neon-cyan/5 border border-neon-cyan/20 rounded-full text-neon-cyan font-mono text-xs tracking-wider">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>ONLINE PORTFOLIO NODE CONNECTED</span>
              </div>

              <div className="space-y-2">
                <h1 className="font-orbitron text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-none">
                  S.P. <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-neon-magenta to-neon-purple animate-pulse">SUBISH</span>
                </h1>
                <div className="h-8 md:h-10 flex items-center font-mono text-base sm:text-xl lg:text-2xl text-gray-400">
                  <span>&gt; I am a&nbsp;</span>
                  <span className="text-neon-cyan font-bold underline decoration-neon-magenta/40 decoration-2">
                    {typedRole}
                  </span>
                  <span className="w-2 h-5 bg-neon-cyan ml-1 animate-pulse" />
                </div>
              </div>

              <p className="text-sm sm:text-base text-gray-400 max-w-xl leading-relaxed">
                Passionate and self-driven tech enthusiast specializing in high-performance application development, system troubleshooting, and AI-driven automation. Let's explore my custom build setups and projects.
              </p>

              {/* Hero Call to Actions */}
              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="px-6 py-3.5 bg-neon-cyan text-black font-orbitron text-xs md:text-sm font-black tracking-widest rounded-xl shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.5)] hover:scale-105 transition-all duration-300 cursor-pointer flex items-center gap-2"
                >
                  <Code className="w-4 h-4 stroke-[3px]" /> EXPLORE PROJECTS
                </button>
                <button
                  onClick={() => scrollToSection('terminal')}
                  className="px-6 py-3.5 bg-black/60 border border-neon-magenta hover:border-neon-magenta/80 text-neon-magenta font-orbitron text-xs md:text-sm font-black tracking-widest rounded-xl shadow-[0_0_12px_rgba(255,0,127,0.15)] hover:shadow-[0_0_20px_rgba(255,0,127,0.3)] hover:scale-105 transition-all duration-300 cursor-pointer flex items-center gap-2"
                >
                  <TerminalIcon className="w-4 h-4" /> LAUNCH RETRO SHELL
                </button>
              </div>
            </div>

            {/* Right Hero Custom Graphic (Glow Avatar) */}
            <div className="lg:col-span-5 flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative w-72 h-72 sm:w-85 sm:h-85 rounded-3xl p-1.5 bg-gradient-to-tr from-neon-cyan via-neon-purple to-neon-magenta shadow-[0_0_30px_rgba(0,240,255,0.2)] animate-float"
              >
                <div className="w-full h-full rounded-[20px] bg-cyber-bg overflow-hidden relative border border-gray-950">
                  {/* Grid lines inside avatar */}
                  <div className="absolute inset-0 bg-grid-cyan opacity-20 pointer-events-none" />
                  
                  {/* Generated Avatar */}
                  <img
                    src="/images/avatar.png"
                    alt="S.P. Subish Cyber Avatar"
                    className="w-full h-full object-cover relative z-10"
                  />
                  
                  {/* HUD Scan Ring */}
                  <div className="absolute top-4 left-4 w-12 h-12 rounded-full border border-neon-cyan/40 border-dashed animate-spin z-20" />
                  <div className="absolute bottom-4 right-4 font-mono text-[9px] text-neon-magenta tracking-widest z-20 bg-black/60 px-2 py-0.5 rounded border border-neon-magenta/20">
                    SYS_OK // TEMP_36C
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>


        {/* SECTION 2: INTERACTIVE RETRO SHELL */}
        <section id="terminal" className="py-20 relative bg-black/30 border-y border-gray-950">
          <div className="absolute inset-0 bg-grid-cyberpunk opacity-10 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 text-neon-cyan font-mono text-xs tracking-wider">
                <TerminalIcon className="w-4 h-4 animate-pulse" />
                <span>INTERACTIVE CLI EMULATOR</span>
              </div>
              <h2 className="font-orbitron text-2xl sm:text-4xl font-black text-white tracking-widest uppercase">
                Subish Shell <span className="text-neon-cyan">v1.0</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 max-w-lg mx-auto font-mono">
                For Linux power users. Query database records, fetch specs, toggle environmental ricing, or compile programs.
              </p>
            </div>

            <Terminal onTriggerMatrix={() => setMatrixActive(!matrixActive)} />
          </div>
        </section>


        {/* SECTION 3: TECHNICAL SKILL TREE */}
        <section id="skills" className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 text-neon-magenta font-mono text-xs tracking-wider">
                <Code className="w-4 h-4" />
                <span>SKILLS BLUEPRINT & STACK</span>
              </div>
              <h2 className="font-orbitron text-2xl sm:text-4xl font-black text-white tracking-widest uppercase">
                Technical <span className="text-neon-magenta">Capabilities</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 max-w-lg mx-auto font-sans">
                Explore individual operating systems, languages, databases, and development tools with visual gauges and usage logs.
              </p>
            </div>

            <SkillTree />
          </div>
        </section>


        {/* SECTION 4: PROJECT ARCADE EMULATOR */}
        <section id="projects" className="py-20 relative bg-black/30 border-y border-gray-950">
          <div className="absolute inset-0 bg-grid-cyberpunk opacity-10 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 text-neon-green font-mono text-xs tracking-wider">
                <Cpu className="w-4 h-4 animate-spin" />
                <span>NEON EMULATION DECK</span>
              </div>
              <h2 className="font-orbitron text-2xl sm:text-4xl font-black text-white tracking-widest uppercase">
                Project <span className="text-neon-green">Arcade</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 max-w-lg mx-auto font-sans">
                Interact with fully functional mockups and operational code utilities designed by S.P. Subish. Run calculators, play music, or approve admissions.
              </p>
            </div>

            <ProjectArcade />
          </div>
        </section>


        {/* SECTION 5: CAPABILITIES TIMELINE */}
        <section id="experience" className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 text-neon-purple font-mono text-xs tracking-wider">
                <Award className="w-4 h-4" />
                <span>ACHIEVEMENTS & MILESTONES</span>
              </div>
              <h2 className="font-orbitron text-2xl sm:text-4xl font-black text-white tracking-widest uppercase">
                Experience & <span className="text-neon-purple">Capabilities</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 max-w-lg mx-auto font-sans">
                A core log of troubleshooting expertise, logical problem solving, and engineering achievements verified by SXCCE.
              </p>
            </div>

            <CyberTimeline />
          </div>
        </section>


        {/* SECTION 6: RESUME SCANNER */}
        <section id="resume" className="py-20 relative bg-black/30 border-y border-gray-950">
          <div className="absolute inset-0 bg-grid-cyberpunk opacity-10 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 text-neon-cyan font-mono text-xs tracking-wider">
                <Eye className="w-4 h-4" />
                <span>DOCUMENT SCANNERS</span>
              </div>
              <h2 className="font-orbitron text-2xl sm:text-4xl font-black text-white tracking-widest uppercase">
                Resume <span className="text-neon-cyan">Viewer</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 max-w-lg mx-auto font-sans">
                Inspect S.P. Subish's official resume document, utilize the laser OCR scanner, or download a high-definition copy.
              </p>
            </div>

            <ResumeViewer />
          </div>
        </section>


        {/* SECTION 7: CONTACT FORM */}
        <section id="contact" className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 text-neon-magenta font-mono text-xs tracking-wider">
                <Radio className="w-4 h-4 animate-pulse" />
                <span>ENCRYPTED SOCKET TERMINAL</span>
              </div>
              <h2 className="font-orbitron text-2xl sm:text-4xl font-black text-white tracking-widest uppercase">
                Secure <span className="text-neon-magenta">Connection</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 max-w-lg mx-auto font-sans">
                Transmit secure data payloads directly to S.P. Subish. Connections are fully encrypted with AES-256 simulation.
              </p>
            </div>

            <ContactForm />
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-black/80 border-t border-gray-900 py-12 relative z-10 font-mono text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left: Branding */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-black border border-neon-cyan/30 flex items-center justify-center">
              <span className="font-orbitron font-black text-neon-cyan text-sm">S</span>
            </div>
            <div className="text-left">
              <div className="text-gray-300 font-bold uppercase tracking-wider">S.P. Subish</div>
              <div className="text-[10px] text-gray-500">© {new Date().getFullYear()} // ALL SECURE SOCKETS RESERVED.</div>
            </div>
          </div>

          {/* Center: Reference Note */}
          <div className="text-gray-500 text-center md:text-left max-w-xs">
            Built using React, TypeScript, Tailwind CSS v4, and Framer Motion. Powered by Subish_Core OS.
          </div>

          {/* Right: Social Connections */}
          <div className="flex items-center gap-4">
            <a
              href="mailto:subishsubi345@gmail.com"
              className="p-2 bg-black border border-gray-800 rounded-lg text-gray-400 hover:text-neon-cyan hover:border-neon-cyan/40 transition-all cursor-pointer"
              title="Send Direct Email"
            >
              <Mail className="w-4.5 h-4.5" />
            </a>
            <a
              href="tel:+918903233597"
              className="p-2 bg-black border border-gray-800 rounded-lg text-gray-400 hover:text-neon-cyan hover:border-neon-cyan/40 transition-all cursor-pointer"
              title="Call S.P. Subish"
            >
              <Phone className="w-4.5 h-4.5" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-black border border-gray-800 rounded-lg text-gray-400 hover:text-neon-cyan hover:border-neon-cyan/40 transition-all cursor-pointer"
              title="GitHub Node"
            >
              <Github className="w-4.5 h-4.5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-black border border-gray-800 rounded-lg text-gray-400 hover:text-neon-cyan hover:border-neon-cyan/40 transition-all cursor-pointer"
              title="LinkedIn Node"
            >
              <Linkedin className="w-4.5 h-4.5" />
            </a>
          </div>

        </div>
      </footer>

      {/* Floating Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 p-3 bg-neon-cyan text-black rounded-xl shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:shadow-[0_0_25px_rgba(0,240,255,0.6)] hover:scale-110 transition-all duration-300 z-40 cursor-pointer"
            title="Scroll to Top"
          >
            <ArrowUp className="w-5 h-5 stroke-[3px]" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}