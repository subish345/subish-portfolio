import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Code, Database, Wrench, ShieldCheck, Star } from 'lucide-react';

interface Skill {
  name: string;
  proficiency: number; // 1 to 5 stars
  description: string;
  badgeColor: string;
}

interface SkillCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  color: 'cyan' | 'magenta' | 'green' | 'purple';
  skills: Skill[];
}

export default function SkillTree() {
  const [activeCategory, setActiveCategory] = useState<string | null>('programming');

  const categories: SkillCategory[] = [
    {
      id: 'os',
      title: 'Operating Systems',
      icon: <Monitor className="w-6 h-6" />,
      color: 'cyan',
      skills: [
        { name: 'Linux (Ubuntu, Fedora, Arch)', proficiency: 5, description: 'Custom desktop configurations, terminal scripting, service automation, and kernel exploration.', badgeColor: 'border-neon-cyan text-neon-cyan' },
        { name: 'Windows', proficiency: 4, description: 'PowerShell scripting, environment setup, and general registry troubleshooting.', badgeColor: 'border-neon-cyan text-neon-cyan' },
        { name: 'Android', proficiency: 4, description: 'App debugging, custom ROM structures, and Flutter platform deployment.', badgeColor: 'border-neon-cyan text-neon-cyan' },
      ]
    },
    {
      id: 'programming',
      title: 'Programming Languages',
      icon: <Code className="w-6 h-6" />,
      color: 'magenta',
      skills: [
        { name: 'C', proficiency: 4, description: 'Core system concepts, memory management, and algorithm implementations.', badgeColor: 'border-neon-magenta text-neon-magenta' },
        { name: 'Python', proficiency: 5, description: 'Automation scripts, backend logic, data structures, and AI/machine learning experiments.', badgeColor: 'border-neon-magenta text-neon-magenta' },
        { name: 'Java', proficiency: 4, description: 'Object-oriented application building, data structures, and desktop tools.', badgeColor: 'border-neon-magenta text-neon-magenta' },
        { name: 'C#', proficiency: 4, description: 'Desktop applications, .NET framework, and game logic scripts.', badgeColor: 'border-neon-magenta text-neon-magenta' },
        { name: 'JavaScript', proficiency: 5, description: 'Interactive web frontends, Node.js, and dynamic UI logic.', badgeColor: 'border-neon-magenta text-neon-magenta' },
        { name: 'HTML & CSS', proficiency: 5, description: 'Responsive semantic markups, flexbox/grid styling, and neon-glowing designs.', badgeColor: 'border-neon-magenta text-neon-magenta' },
      ]
    },
    {
      id: 'databases',
      title: 'Databases',
      icon: <Database className="w-6 h-6" />,
      color: 'green',
      skills: [
        { name: 'MongoDB', proficiency: 4, description: 'NoSQL document storage, flexible schemas, aggregation pipelines, and JSON integration.', badgeColor: 'border-neon-green text-neon-green' },
        { name: 'SQL', proficiency: 4, description: 'Relational database schemas, queries, joins, and indexing for data integrity.', badgeColor: 'border-neon-green text-neon-green' },
      ]
    },
    {
      id: 'tools',
      title: 'Tools & Tech',
      icon: <Wrench className="w-6 h-6" />,
      color: 'purple',
      skills: [
        { name: 'Git & GitHub', proficiency: 5, description: 'Version control, branching workflows, team collaboration, and repository hosting.', badgeColor: 'border-neon-purple text-neon-purple' },
        { name: 'VS Code', proficiency: 5, description: 'Primary environment, customized shortcuts, extensions, and workspace setups.', badgeColor: 'border-neon-purple text-neon-purple' },
        { name: 'Figma & Canva', proficiency: 4, description: 'UI/UX prototyping, layout wireframing, assets creation, and vector designing.', badgeColor: 'border-neon-purple text-neon-purple' },
        { name: 'AI Tools', proficiency: 5, description: 'Prompt engineering, code optimization, and utilizing LLMs for rapid prototyping.', badgeColor: 'border-neon-purple text-neon-purple' },
        { name: 'Flutter', proficiency: 4, description: 'Cross-platform mobile application development with Dart, widgets, and state management.', badgeColor: 'border-neon-purple text-neon-purple' },
      ]
    }
  ];

  const getColorClasses = (color: string, isActive: boolean) => {
    switch (color) {
      case 'cyan':
        return isActive 
          ? 'border-neon-cyan text-neon-cyan bg-neon-cyan/10 shadow-[0_0_15px_rgba(0,240,255,0.3)]' 
          : 'border-neon-cyan/20 text-gray-400 hover:border-neon-cyan/60 hover:text-neon-cyan hover:bg-neon-cyan/5';
      case 'magenta':
        return isActive 
          ? 'border-neon-magenta text-neon-magenta bg-neon-magenta/10 shadow-[0_0_15px_rgba(255,0,127,0.3)]' 
          : 'border-neon-magenta/20 text-gray-400 hover:border-neon-magenta/60 hover:text-neon-magenta hover:bg-neon-magenta/5';
      case 'green':
        return isActive 
          ? 'border-neon-green text-neon-green bg-neon-green/10 shadow-[0_0_15px_rgba(57,255,20,0.3)]' 
          : 'border-neon-green/20 text-gray-400 hover:border-neon-green/60 hover:text-neon-green hover:bg-neon-green/5';
      case 'purple':
        return isActive 
          ? 'border-neon-purple text-neon-purple bg-neon-purple/10 shadow-[0_0_15px_rgba(157,78,221,0.3)]' 
          : 'border-neon-purple/20 text-gray-400 hover:border-neon-purple/60 hover:text-neon-purple hover:bg-neon-purple/5';
      default:
        return '';
    }
  };

  const getGlowShadow = (color: string) => {
    switch (color) {
      case 'cyan': return 'shadow-[0_0_20px_rgba(0,240,255,0.15)] border-neon-cyan/30';
      case 'magenta': return 'shadow-[0_0_20px_rgba(255,0,127,0.15)] border-neon-magenta/30';
      case 'green': return 'shadow-[0_0_20px_rgba(57,255,20,0.15)] border-neon-green/30';
      case 'purple': return 'shadow-[0_0_20px_rgba(157,78,221,0.15)] border-neon-purple/30';
      default: return '';
    }
  };

  const getNeonTextClass = (color: string) => {
    switch (color) {
      case 'cyan': return 'text-neon-cyan neon-text-cyan';
      case 'magenta': return 'text-neon-magenta neon-text-magenta';
      case 'green': return 'text-neon-green neon-text-green';
      case 'purple': return 'text-neon-purple neon-text-purple';
      default: return '';
    }
  };

  const getGlowBgClass = (color: string) => {
    switch (color) {
      case 'cyan': return 'bg-neon-cyan';
      case 'magenta': return 'bg-neon-magenta';
      case 'green': return 'bg-neon-green';
      case 'purple': return 'bg-neon-purple';
      default: return '';
    }
  };

  const activeCategoryData = categories.find(cat => cat.id === activeCategory);

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      {/* Category Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-300 cursor-pointer ${getColorClasses(
              category.color,
              activeCategory === category.id
            )}`}
          >
            <div className="mb-2 p-2 rounded-full bg-black/40 border border-current/10">
              {category.icon}
            </div>
            <span className="font-orbitron text-xs md:text-sm font-bold tracking-wider text-center">
              {category.title}
            </span>
          </button>
        ))}
      </div>

      {/* Skills Details Grid */}
      <AnimatePresence mode="wait">
        {activeCategoryData && (
          <motion.div
            key={activeCategoryData.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className={`bg-cyber-card/85 p-6 md:p-8 rounded-2xl border ${getGlowShadow(
              activeCategoryData.color
            )}`}
          >
            <div className="flex items-center gap-3 mb-6 border-b border-gray-800 pb-4">
              <div className={`${getNeonTextClass(activeCategoryData.color)}`}>
                {activeCategoryData.icon}
              </div>
              <h3 className={`font-orbitron text-lg md:text-2xl font-bold tracking-widest uppercase ${getNeonTextClass(activeCategoryData.color)}`}>
                {activeCategoryData.title}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeCategoryData.skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="bg-black/40 border border-gray-800/80 p-5 rounded-xl hover:border-gray-700 hover:bg-black/60 transition-all duration-300 group"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <span className="font-bold text-gray-200 group-hover:text-white transition-colors text-sm md:text-base">
                      {skill.name}
                    </span>
                    <div className="flex items-center gap-0.5 mt-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < skill.proficiency
                              ? `${getNeonTextClass(activeCategoryData.color)} fill-current`
                              : 'text-gray-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs md:text-sm text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed mb-4">
                    {skill.description}
                  </p>

                  {/* Visual Progress Bar */}
                  <div className="w-full h-1.5 bg-gray-900 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(skill.proficiency / 5) * 100}%` }}
                      transition={{ duration: 0.8, delay: index * 0.08 }}
                      className={`h-full rounded-full ${getGlowBgClass(activeCategoryData.color)}`}
                      style={{
                        boxShadow: `0 0 8px var(--color-neon-${activeCategoryData.color})`
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Tech Quote / Insight */}
            <div className="mt-8 pt-4 border-t border-gray-900/60 flex items-center gap-3 text-xs md:text-sm text-gray-500 font-mono">
              <ShieldCheck className={`w-4 h-4 flex-shrink-0 ${getNeonTextClass(activeCategoryData.color)}`} />
              <span>Verified systems integration: All listed skills are actively utilized in S.P. Subish's development stack.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}