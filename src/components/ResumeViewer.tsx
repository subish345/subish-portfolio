import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, FileText, ZoomIn, Eye, Sparkles, GraduationCap, Award, Briefcase } from 'lucide-react';

export default function ResumeViewer() {
  const [activeTab, setActiveTab] = useState<'preview' | 'details'>('preview');
  const [zoom, setZoom] = useState(false);

  const sections = [
    {
      title: 'Professional Summary',
      icon: <Sparkles className="w-5 h-5 text-neon-cyan" />,
      content: 'Passionate and self-driven tech enthusiast with a strong interest in AI, system-level computing, and real-world problem-solving. Seeking opportunities to apply my skills in software development, automation, and innovative projects.'
    },
    {
      title: 'Education',
      icon: <GraduationCap className="w-5 h-5 text-neon-magenta" />,
      content: (
        <div>
          <p className="font-bold text-gray-200">B.E. in Computer Science Engineering</p>
          <p className="text-sm text-neon-magenta">St. Xavier’s Catholic College Of Engineering (SXCCE College)</p>
          <p className="text-xs text-gray-500 mt-1">Focus on database management, operating systems, algorithm design, and software engineering methodologies.</p>
        </div>
      )
    },
    {
      title: 'Experience & Capabilities',
      icon: <Briefcase className="w-5 h-5 text-neon-green" />,
      content: (
        <div className="space-y-3">
          <div>
            <p className="font-semibold text-gray-200 text-sm">Troubleshooting & Debugging</p>
            <p className="text-xs text-gray-400 mt-0.5">Hands-on experience in debugging software and hardware-related issues. Skilled at resolving kernel panics, dependency issues, and desktop customization hiccups.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-200 text-sm">Problem Solving</p>
            <p className="text-xs text-gray-400 mt-0.5">Strong ability to identify, analyze, and fix technical problems efficiently under pressure.</p>
          </div>
        </div>
      )
    },
    {
      title: 'Achievements & Soft Skills',
      icon: <Award className="w-5 h-5 text-neon-purple" />,
      content: (
        <div className="space-y-3 text-xs text-gray-400 leading-relaxed">
          <div>
            <span className="text-neon-purple font-bold">Technical Learning:</span> Hands-on experience with Linux customization and modern development tools.
          </div>
          <div>
            <span className="text-neon-purple font-bold">Independent Work:</span> Successfully solved real-world system issues independently.
          </div>
          <div>
            <span className="text-neon-purple font-bold">Soft Skills:</span> Communication, Adaptability, Critical & Logical Thinking, Curiosity.
          </div>
          <div>
            <span className="text-neon-purple font-bold">Languages:</span> Fluent in English and Tamil.
          </div>
        </div>
      )
    }
  ];

  const handleDownload = () => {
    // Triggers direct browser download of the resume image
    const link = document.createElement('a');
    link.href = '/uploads/upload_1.png';
    link.download = 'S_P_Subish_Resume.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Tab Selectors */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={() => setActiveTab('preview')}
          className={`px-5 py-2.5 rounded-xl border font-orbitron text-xs md:text-sm font-bold tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-2 ${
            activeTab === 'preview'
              ? 'border-neon-cyan text-neon-cyan bg-neon-cyan/10 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
              : 'border-gray-800 text-gray-400 hover:border-gray-700 hover:text-gray-200'
          }`}
        >
          <Eye className="w-4 h-4" /> SCAN RESUME DOCUMENT
        </button>
        <button
          onClick={() => setActiveTab('details')}
          className={`px-5 py-2.5 rounded-xl border font-orbitron text-xs md:text-sm font-bold tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-2 ${
            activeTab === 'details'
              ? 'border-neon-magenta text-neon-magenta bg-neon-magenta/10 shadow-[0_0_15px_rgba(255,0,127,0.25)]'
              : 'border-gray-800 text-gray-400 hover:border-gray-700 hover:text-gray-200'
          }`}
        >
          <FileText className="w-4 h-4" /> INTERACTIVE DATA TABS
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'preview' ? (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center gap-6"
          >
            {/* Resume Document Frame */}
            <div className="relative w-full max-w-2xl bg-cyber-card/80 border border-neon-cyan/30 rounded-2xl p-4 md:p-6 shadow-[0_0_25px_rgba(0,240,255,0.1)] group overflow-hidden">
              {/* Laser scanning line */}
              <div className="absolute left-0 right-0 h-0.5 bg-neon-cyan/60 shadow-[0_0_10px_#00f0ff] animate-scanline z-20 pointer-events-none" />
              
              <div 
                className={`relative rounded-lg border border-gray-900 overflow-hidden cursor-zoom-in transition-all duration-500 bg-white ${
                  zoom ? 'scale-105 shadow-[0_0_35px_rgba(0,240,255,0.3)] z-30' : 'scale-100'
                }`}
                onClick={() => setZoom(!zoom)}
              >
                <img
                  src="/uploads/upload_1.png"
                  alt="S.P. Subish Resume Document"
                  className="w-full h-auto object-contain max-h-[600px] md:max-h-[700px]"
                />
                {!zoom && (
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors flex items-center justify-center">
                    <div className="bg-black/75 border border-neon-cyan/40 text-neon-cyan px-4 py-2 rounded-lg font-orbitron text-xs font-bold tracking-widest uppercase flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                      <ZoomIn className="w-4 h-4" /> Click to Zoom
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Download Button */}
            <button
              onClick={handleDownload}
              className="px-6 py-3 bg-neon-cyan text-black font-orbitron text-xs md:text-sm font-black tracking-widest rounded-xl shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:shadow-[0_0_25px_rgba(0,240,255,0.6)] transition-all duration-300 cursor-pointer flex items-center gap-2 hover:scale-105"
            >
              <Download className="w-4.5 h-4.5 stroke-[3px]" /> DOWNLOAD RESUME DOCUMENT
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="details"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {sections.map((sec, index) => (
              <motion.div
                key={sec.title}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="bg-cyber-card/85 p-6 rounded-2xl border border-gray-800/80 hover:border-gray-700 transition-all duration-300 flex gap-4"
              >
                <div className="p-2.5 bg-black/40 border border-gray-800 rounded-xl h-fit">
                  {sec.icon}
                </div>
                <div className="flex-1 space-y-2">
                  <h4 className="font-orbitron text-sm md:text-base font-bold tracking-wider text-gray-200">
                    {sec.title}
                  </h4>
                  <div className="text-xs md:text-sm text-gray-400 leading-relaxed font-sans">
                    {sec.content}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}