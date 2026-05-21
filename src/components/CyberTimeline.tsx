import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Lightbulb, Terminal, HelpCircle, Award, PhoneCall } from 'lucide-react';

interface TimelineNode {
  title: string;
  category: string;
  icon: React.ReactNode;
  color: 'cyan' | 'magenta' | 'green' | 'purple';
  description: string;
  details: string[];
}

export default function CyberTimeline() {
  const nodes: TimelineNode[] = [
    {
      title: 'Troubleshooting Expert',
      category: 'Core Capability',
      icon: <ShieldAlert className="w-5 h-5" />,
      color: 'cyan',
      description: 'Hands-on expertise in debugging and diagnosing complex software and hardware-related issues.',
      details: [
        'Configured customized Linux operating systems (Arch, Fedora, Ubuntu) from scratch.',
        'Diagnosed and resolved hardware/software interface bugs and driver conflicts.',
        'Maintained and optimized system reliability across multiple platforms.'
      ]
    },
    {
      title: 'Logical Problem Solver',
      category: 'Core Capability',
      icon: <Lightbulb className="w-5 h-5" />,
      color: 'magenta',
      description: 'Strong analytical skills to identify, break down, and fix technical problems efficiently.',
      details: [
        'Built algorithms in C, Python, and Java to solve core engineering problems.',
        'Automated file sorting, system updates, and database backup routines.',
        'Applied critical and logical thinking to optimize memory and database queries.'
      ]
    },
    {
      title: 'Linux Customizer & Optimizer',
      category: 'Achievement',
      icon: <Terminal className="w-5 h-5" />,
      color: 'green',
      description: 'Hands-on experience with Linux kernel customization, shell configuration, and dotfiles setups.',
      details: [
        'Designed custom retro/cyberpunk desktop environments (ricing) with custom window managers.',
        'Created custom shell scripts to streamline development, testing, and system maintenance.',
        'Mastered command-line utilities and package managers across major distributions.'
      ]
    },
    {
      title: 'Independent System Resolution',
      category: 'Achievement',
      icon: <Award className="w-5 h-5" />,
      color: 'purple',
      description: 'Successfully diagnosed and solved real-world system issues independently with self-driven learning.',
      details: [
        'Utilized advanced search, technical documentation, and community forums to fix niche bugs.',
        'Configured secure local server databases (MongoDB & SQL) for web applications.',
        'Resolved hardware failures and optimized system boot speeds.'
      ]
    }
  ];

  const getGlowTextClass = (color: string) => {
    switch (color) {
      case 'cyan': return 'text-neon-cyan neon-text-cyan';
      case 'magenta': return 'text-neon-magenta neon-text-magenta';
      case 'green': return 'text-neon-green neon-text-green';
      case 'purple': return 'text-neon-purple neon-text-purple';
    }
  };

  const getGlowBorderClass = (color: string) => {
    switch (color) {
      case 'cyan': return 'border-neon-cyan/40 shadow-[0_0_15px_rgba(0,240,255,0.15)]';
      case 'magenta': return 'border-neon-magenta/40 shadow-[0_0_15px_rgba(255,0,127,0.15)]';
      case 'green': return 'border-neon-green/40 shadow-[0_0_15px_rgba(57,255,20,0.15)]';
      case 'purple': return 'border-neon-purple/40 shadow-[0_0_15px_rgba(157,78,221,0.15)]';
    }
  };

  const getGlowDotClass = (color: string) => {
    switch (color) {
      case 'cyan': return 'bg-neon-cyan shadow-[0_0_10px_#00f0ff]';
      case 'magenta': return 'bg-neon-magenta shadow-[0_0_10px_#ff007f]';
      case 'green': return 'bg-neon-green shadow-[0_0_10px_#39ff14]';
      case 'purple': return 'bg-neon-purple shadow-[0_0_10px_#9d4edd]';
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-12 relative">
      {/* Centered Pulsing Timeline energy line (visible on desktop) */}
      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-cyan via-neon-magenta to-neon-purple -translate-x-1/2 hidden md:block opacity-30" />

      <div className="space-y-10 md:space-y-16">
        {nodes.map((node, index) => {
          const isEven = index % 2 === 0;
          return (
            <div key={node.title} className="flex flex-col md:flex-row items-center relative">
              {/* Timeline Dot on energy line */}
              <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center justify-center z-10">
                <div className={`w-4.5 h-4.5 rounded-full ${getGlowDotClass(node.color)} animate-pulse`} />
              </div>

              {/* Timeline Card */}
              <div className={`w-full md:w-[45%] ${isEven ? 'md:mr-auto md:text-right' : 'md:ml-auto md:text-left'}`}>
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`bg-cyber-card/85 p-6 rounded-2xl border text-left hover:bg-cyber-card transition-all duration-300 ${getGlowBorderClass(
                    node.color
                  )}`}
                >
                  <div className={`flex items-center gap-3 mb-3 ${isEven ? 'md:flex-row' : 'md:flex-row'}`}>
                    <div className={`p-2 rounded-xl bg-black/40 border border-current/10 ${getGlowTextClass(node.color)}`}>
                      {node.icon}
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500 font-mono">
                        {node.category}
                      </span>
                      <h4 className={`font-orbitron font-bold text-sm md:text-base tracking-wider ${getGlowTextClass(node.color)}`}>
                        {node.title}
                      </h4>
                    </div>
                  </div>

                  <p className="text-xs md:text-sm text-gray-300 font-sans leading-relaxed mb-4">
                    {node.description}
                  </p>

                  <ul className="space-y-1.5 text-xs text-gray-400 list-disc list-inside">
                    {node.details.map((det, dIdx) => (
                      <li key={dIdx} className="leading-relaxed hover:text-gray-300 transition-colors">
                        {det}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Institutional Reference Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-black/60 border border-neon-cyan/20 p-5 md:p-6 rounded-2xl max-w-2xl mx-auto flex flex-col md:flex-row gap-4 items-center md:items-start text-left"
      >
        <div className="p-3 bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan rounded-xl h-fit">
          <PhoneCall className="w-6 h-6" />
        </div>
        <div className="flex-1 space-y-2 text-center md:text-left">
          <div className="font-orbitron text-xs font-bold tracking-widest text-neon-cyan uppercase">
            Official Institution Reference
          </div>
          <h4 className="font-bold text-gray-200">St. Xavier’s Catholic College Of Engineering</h4>
          <p className="text-xs text-gray-400 leading-relaxed font-sans">
            Affiliated engineering college and verification institution in Kanyakumari District, Tamil Nadu.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-[11px] font-mono text-gray-500 pt-1">
            <div>
              <span className="text-neon-magenta font-bold">TEL:</span> +04652 224033
            </div>
            <div>
              <span className="text-neon-magenta font-bold">EMAIL:</span> info@sxcce.edu.in
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}