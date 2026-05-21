import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, Pause, SkipForward, SkipBack, Volume2, Plus, Trash2, 
  Search, Check, X, Film, BookOpen, GraduationCap, Music, 
  Calculator as CalcIcon, Percent, RefreshCw, Cpu
} from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: string;
  tagline: string;
  color: 'cyan' | 'magenta' | 'green' | 'purple' | 'orange';
  icon: React.ReactNode;
}

export default function ProjectArcade() {
  const [activeProject, setActiveProject] = useState<string>('cgpa');

  const projects: Project[] = [
    {
      id: 'cgpa',
      title: 'CGPA Calculator',
      category: 'Interactive Utility',
      tagline: 'Compute college grade points with live neon gauges',
      color: 'cyan',
      icon: <Percent className="w-5 h-5" />
    },
    {
      id: 'mediaplayer',
      title: 'Retro Media Player',
      category: 'Desktop Software',
      tagline: 'Cyberpunk audio player with dynamic wave visualizer',
      color: 'magenta',
      icon: <Music className="w-5 h-5" />
    },
    {
      id: 'calculator',
      title: 'Neon Calculator',
      category: 'Interactive Utility',
      tagline: 'Fully operational neon mathematical engine',
      color: 'green',
      icon: <CalcIcon className="w-5 h-5" />
    },
    {
      id: 'moviestream',
      title: 'Movie Streaming Web App',
      category: 'Web Application',
      tagline: 'Neon movie catalog browse and dynamic player',
      color: 'purple',
      icon: <Film className="w-5 h-5" />
    },
    {
      id: 'admission',
      title: 'Admission System',
      category: 'Web Application',
      tagline: 'Interactive administrator approval dashboard',
      color: 'orange',
      icon: <GraduationCap className="w-5 h-5" />
    },
    {
      id: 'library',
      title: 'Library Manager',
      category: 'Desktop Software',
      tagline: 'Terminal-style database catalog controller',
      color: 'cyan',
      icon: <BookOpen className="w-5 h-5" />
    }
  ];

  const getGlowTextClass = (color: string) => {
    switch (color) {
      case 'cyan': return 'text-neon-cyan neon-text-cyan';
      case 'magenta': return 'text-neon-magenta neon-text-magenta';
      case 'green': return 'text-neon-green neon-text-green';
      case 'purple': return 'text-neon-purple neon-text-purple';
      case 'orange': return 'text-neon-orange neon-text-orange';
      default: return '';
    }
  };

  const getGlowBorderClass = (color: string) => {
    switch (color) {
      case 'cyan': return 'border-neon-cyan shadow-[0_0_15px_rgba(0,240,255,0.25)]';
      case 'magenta': return 'border-neon-magenta shadow-[0_0_15px_rgba(255,0,127,0.25)]';
      case 'green': return 'border-neon-green shadow-[0_0_15px_rgba(57,255,20,0.25)]';
      case 'purple': return 'border-neon-purple shadow-[0_0_15px_rgba(157,78,221,0.25)]';
      case 'orange': return 'border-neon-orange shadow-[0_0_15px_rgba(255,112,0,0.25)]';
      default: return '';
    }
  };

  const getGlowBgClass = (color: string) => {
    switch (color) {
      case 'cyan': return 'bg-neon-cyan shadow-[0_0_10px_var(--color-neon-cyan)]';
      case 'magenta': return 'bg-neon-magenta shadow-[0_0_10px_var(--color-neon-magenta)]';
      case 'green': return 'bg-neon-green shadow-[0_0_10px_var(--color-neon-green)]';
      case 'purple': return 'bg-neon-purple shadow-[0_0_10px_var(--color-neon-purple)]';
      case 'orange': return 'bg-neon-orange shadow-[0_0_10px_var(--color-neon-orange)]';
      default: return '';
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row gap-6">
      {/* Selection Panel */}
      <div className="w-full lg:w-1/3 flex flex-col gap-3">
        <div className="bg-cyber-card/60 p-4 rounded-xl border border-gray-800 flex items-center gap-2">
          <Cpu className="w-5 h-5 text-neon-cyan animate-spin" />
          <span className="font-orbitron font-bold text-xs tracking-widest text-gray-400 uppercase">
            Select Emulator Module
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
          {projects.map((proj) => {
            const isActive = activeProject === proj.id;
            return (
              <button
                key={proj.id}
                onClick={() => setActiveProject(proj.id)}
                className={`p-4 rounded-xl border text-left cursor-pointer transition-all duration-300 flex items-center gap-4 ${
                  isActive
                    ? getGlowBorderClass(proj.color) + ' bg-cyber-card'
                    : 'border-gray-800/80 bg-black/40 text-gray-400 hover:border-gray-700 hover:text-gray-200'
                }`}
              >
                <div className={`p-2.5 rounded-lg border bg-black/50 ${
                  isActive ? getGlowTextClass(proj.color) + ' border-current' : 'border-gray-800'
                }`}>
                  {proj.icon}
                </div>
                <div>
                  <div className={`font-orbitron text-xs font-bold tracking-wider uppercase ${
                    isActive ? getGlowTextClass(proj.color) : 'text-gray-300'
                  }`}>
                    {proj.title}
                  </div>
                  <div className="text-[10px] text-gray-500 mt-0.5">{proj.category}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Screen / Emulator Panel */}
      <div className="flex-1 bg-black rounded-2xl border border-gray-800 overflow-hidden relative min-h-[480px] flex flex-col shadow-[0_0_30px_rgba(0,0,0,0.8)]">
        {/* CRT Scanline overlay */}
        <div className="absolute inset-0 pointer-events-none bg-radial-gradient from-transparent to-black/30 z-10" />
        
        {/* Screen Header */}
        <div className="bg-cyber-card px-5 py-3 border-b border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
            <span className="font-mono text-xs text-gray-400">EMULATOR v2.4_ONLINE</span>
          </div>
          <span className="font-orbitron text-xs text-neon-cyan tracking-wider font-bold">
            {projects.find(p => p.id === activeProject)?.title.toUpperCase()}
          </span>
        </div>

        {/* Emulator Content */}
        <div className="flex-1 p-5 md:p-6 bg-cyber-bg/95 flex flex-col justify-center relative">
          <AnimatePresence mode="wait">
            {activeProject === 'cgpa' && <CgpaCalculatorDemo key="cgpa" />}
            {activeProject === 'mediaplayer' && <MediaPlayerDemo key="media" />}
            {activeProject === 'calculator' && <CalculatorDemo key="calc" />}
            {activeProject === 'moviestream' && <MovieStreamDemo key="movie" />}
            {activeProject === 'admission' && <AdmissionDemo key="admission" />}
            {activeProject === 'library' && <LibraryDemo key="library" />}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   1. CGPA CALCULATOR EMULATOR
   ========================================== */
interface Course {
  id: string;
  name: string;
  grade: string;
  credits: number;
}

const GRADE_VALUES: Record<string, number> = {
  'O': 10,
  'A+': 9,
  'A': 8,
  'B+': 7,
  'B': 6,
  'C': 5,
};

function CgpaCalculatorDemo() {
  const [courses, setCourses] = useState<Course[]>([
    { id: '1', name: 'Computer Networks', grade: 'O', credits: 4 },
    { id: '2', name: 'Artificial Intelligence', grade: 'A+', credits: 3 },
    { id: '3', name: 'System Computing', grade: 'A', credits: 4 },
    { id: '4', name: 'Web Dev Lab', grade: 'O', credits: 2 },
  ]);
  const [courseName, setCourseName] = useState('');
  const [grade, setGrade] = useState('O');
  const [credits, setCredits] = useState(3);

  const addCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseName.trim()) return;
    const newCourse: Course = {
      id: Date.now().toString(),
      name: courseName.trim(),
      grade,
      credits,
    };
    setCourses([...courses, newCourse]);
    setCourseName('');
  };

  const deleteCourse = (id: string) => {
    setCourses(courses.filter(c => c.id !== id));
  };

  const calculateCgpa = () => {
    if (courses.length === 0) return 0;
    let totalPoints = 0;
    let totalCredits = 0;
    courses.forEach(c => {
      const gValue = GRADE_VALUES[c.grade] || 0;
      totalPoints += gValue * c.credits;
      totalCredits += c.credits;
    });
    return totalCredits === 0 ? 0 : Number((totalPoints / totalCredits).toFixed(2));
  };

  const cgpa = calculateCgpa();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="space-y-4 font-sans text-gray-300 w-full max-w-lg mx-auto"
    >
      <div className="flex flex-col md:flex-row items-center gap-6 bg-black/40 p-4 rounded-xl border border-neon-cyan/20">
        {/* Radial Gauge */}
        <div className="relative w-28 h-28 flex items-center justify-center flex-shrink-0">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="56" cy="56" r="46" stroke="#111" strokeWidth="8" fill="transparent" />
            <motion.circle
              cx="56" cy="56" r="46"
              stroke="#00f0ff"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={289}
              strokeDashoffset={289 - (289 * cgpa) / 10}
              transition={{ duration: 1 }}
              style={{ filter: 'drop-shadow(0 0 4px #00f0ff)' }}
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="font-orbitron text-xl font-black text-neon-cyan tracking-wider">{cgpa}</span>
            <span className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">CGPA / 10</span>
          </div>
        </div>

        <div className="flex-1 text-center md:text-left">
          <h4 className="font-orbitron font-bold text-sm text-neon-cyan">S.P. Subish's CGPA Engine</h4>
          <p className="text-xs text-gray-400 mt-1 leading-relaxed">
            Enter course titles, select standard grades (O to C), assign credits, and track your cumulative GPA.
          </p>
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={addCourse} className="grid grid-cols-1 sm:grid-cols-4 gap-2 bg-black/20 p-2.5 rounded-lg border border-gray-800">
        <input
          type="text"
          placeholder="Course Name..."
          value={courseName}
          onChange={e => setCourseName(e.target.value)}
          className="sm:col-span-2 bg-black/50 border border-gray-800 rounded px-3 py-1.5 text-xs text-white outline-none focus:border-neon-cyan/50"
        />
        <div className="flex gap-1">
          <select
            value={grade}
            onChange={e => setGrade(e.target.value)}
            className="flex-1 bg-black/50 border border-gray-800 rounded px-2 py-1.5 text-xs text-white outline-none"
          >
            {Object.keys(GRADE_VALUES).map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <select
            value={credits}
            onChange={e => setCredits(Number(e.target.value))}
            className="flex-1 bg-black/50 border border-gray-800 rounded px-2 py-1.5 text-xs text-white outline-none"
          >
            {[1, 2, 3, 4, 5].map(c => (
              <option key={c} value={c}>{c} Cr</option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="bg-neon-cyan/10 hover:bg-neon-cyan/20 border border-neon-cyan/50 text-neon-cyan rounded py-1.5 text-xs font-bold font-orbitron tracking-wider cursor-pointer flex items-center justify-center gap-1"
        >
          <Plus className="w-3.5 h-3.5" /> ADD
        </button>
      </form>

      {/* Course List */}
      <div className="max-h-[160px] overflow-y-auto space-y-1.5 pr-1 custom-scrollbar">
        {courses.length === 0 ? (
          <div className="text-center py-6 text-xs text-gray-500 italic">No courses added. Add some above.</div>
        ) : (
          courses.map(c => (
            <div key={c.id} className="flex items-center justify-between p-2 bg-black/30 border border-gray-900/80 rounded hover:border-gray-800 transition-colors">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-gray-200">{c.name}</span>
                <span className="text-[10px] text-gray-500">({c.credits} Credits)</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-neon-cyan bg-neon-cyan/5 border border-neon-cyan/20 px-2 py-0.5 rounded">
                  {c.grade}
                </span>
                <button
                  onClick={() => deleteCourse(c.id)}
                  className="text-gray-600 hover:text-neon-magenta cursor-pointer transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
}

/* ==========================================
   2. RETRO MEDIA PLAYER EMULATOR
   ========================================== */
interface Track {
  title: string;
  artist: string;
  duration: string;
}

function MediaPlayerDemo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [playTime, setPlayTime] = useState(0);

  const playlist: Track[] = [
    { title: 'Neon Horizon', artist: 'S.P. Subish', duration: '2:45' },
    { title: 'Cyberpunk Dreams', artist: 'S.P. Subish', duration: '3:12' },
    { title: 'Subish Core (System Zen)', artist: 'Kernel Beats', duration: '2:18' },
  ];

  useEffect(() => {
    let timer: number;
    if (isPlaying) {
      timer = window.setInterval(() => {
        setPlayTime(prev => {
          if (prev >= 165) {
            handleNext();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, currentTrack]);

  const handleNext = () => {
    setCurrentTrack((currentTrack + 1) % playlist.length);
    setPlayTime(0);
  };

  const handlePrev = () => {
    setCurrentTrack((currentTrack - 1 + playlist.length) % playlist.length);
    setPlayTime(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const activeTrack = playlist[currentTrack];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="w-full max-w-md mx-auto bg-black/40 border border-neon-magenta/20 rounded-xl p-5 font-mono text-gray-300"
    >
      {/* Visualizer bars */}
      <div className="h-16 flex items-end justify-center gap-[3px] mb-4 overflow-hidden border-b border-gray-800 pb-3">
        {Array.from({ length: 28 }).map((_, i) => {
          const randHeight = isPlaying ? [10, 40, 20, 60, 30, 50, 15][(i + playTime) % 7] : 4;
          return (
            <motion.div
              key={i}
              animate={{ height: isPlaying ? randHeight : 4 }}
              transition={{ type: 'spring', stiffness: 200, damping: 10 }}
              className="w-2.5 bg-neon-magenta rounded-t"
              style={{
                boxShadow: isPlaying ? '0 0 6px #ff007f' : 'none',
                opacity: isPlaying ? 0.4 + (i % 5) * 0.15 : 0.2
              }}
            />
          );
        })}
      </div>

      {/* Track Info */}
      <div className="text-center mb-5">
        <h4 className="text-neon-magenta font-orbitron text-sm font-bold tracking-widest truncate">
          {activeTrack.title}
        </h4>
        <p className="text-[10px] text-gray-500 mt-0.5 uppercase tracking-wider">{activeTrack.artist}</p>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1 mb-5">
        <div className="w-full h-1.5 bg-gray-900 rounded-full overflow-hidden relative">
          <div
            className="h-full bg-neon-magenta rounded-full shadow-[0_0_8px_#ff007f]"
            style={{ width: `${(playTime / 165) * 100}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-gray-500">
          <span>{formatTime(playTime)}</span>
          <span>{activeTrack.duration}</span>
        </div>
      </div>

      {/* Playback Controls */}
      <div className="flex items-center justify-center gap-6">
        <button
          onClick={handlePrev}
          className="p-2 rounded-full border border-gray-800 text-gray-400 hover:text-neon-magenta hover:border-neon-magenta/40 transition-all cursor-pointer"
        >
          <SkipBack className="w-4 h-4" />
        </button>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-3.5 rounded-full bg-neon-magenta/10 border border-neon-magenta text-neon-magenta shadow-[0_0_12px_rgba(255,0,127,0.3)] hover:bg-neon-magenta/20 transition-all cursor-pointer"
        >
          {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
        </button>
        <button
          onClick={handleNext}
          className="p-2 rounded-full border border-gray-800 text-gray-400 hover:text-neon-magenta hover:border-neon-magenta/40 transition-all cursor-pointer"
        >
          <SkipForward className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}

/* ==========================================
   3. NEON CALCULATOR EMULATOR
   ========================================== */
function CalculatorDemo() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');

  const pressKey = (key: string) => {
    if (key === 'C') {
      setDisplay('0');
      setEquation('');
    } else if (key === '=') {
      try {
        // Safe evaluation
        const sanitized = equation.replace(/x/g, '*');
        const result = Function(`"use strict"; return (${sanitized})`)();
        setDisplay(String(result));
        setEquation(String(result));
      } catch {
        setDisplay('ERROR');
        setEquation('');
      }
    } else {
      if (display === '0' || display === 'ERROR') {
        setDisplay(key);
        setEquation(key);
      } else {
        setDisplay(prev => prev + key);
        setEquation(prev => prev + key);
      }
    }
  };

  const rows = [
    ['7', '8', '9', '/'],
    ['4', '5', '6', 'x'],
    ['1', '2', '3', '-'],
    ['0', '.', '=', '+']
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="w-full max-w-xs mx-auto bg-black/50 border border-neon-green/20 rounded-xl p-4 font-mono text-gray-300"
    >
      {/* Display Screen */}
      <div className="bg-black border border-gray-950 p-3 rounded-lg mb-4 text-right">
        <div className="text-[10px] text-gray-600 h-4 overflow-hidden truncate">{equation || '0'}</div>
        <div className="text-xl font-bold text-neon-green neon-text-green tracking-widest truncate h-8 mt-1">
          {display}
        </div>
      </div>

      {/* Grid of keys */}
      <div className="grid grid-cols-4 gap-2">
        <button
          onClick={() => pressKey('C')}
          className="col-span-4 py-2 bg-red-950/20 border border-red-800/40 text-red-400 rounded text-xs font-bold tracking-widest hover:bg-red-900/20 transition-all cursor-pointer"
        >
          CLEAR ENGINE
        </button>
        {rows.map((row, rIdx) => (
          <React.Fragment key={rIdx}>
            {row.map(k => {
              const isOperator = ['/', 'x', '-', '+', '='].includes(k);
              const isEquals = k === '=';
              return (
                <button
                  key={k}
                  onClick={() => pressKey(k)}
                  className={`py-2.5 rounded text-xs font-bold transition-all cursor-pointer ${
                    isEquals
                      ? 'bg-neon-green/10 border border-neon-green text-neon-green shadow-[0_0_8px_rgba(57,255,20,0.3)] hover:bg-neon-green/20'
                      : isOperator
                      ? 'bg-gray-900/60 border border-gray-800 text-neon-green hover:border-neon-green/50'
                      : 'bg-black/40 border border-gray-900 text-gray-400 hover:border-gray-800 hover:text-white'
                  }`}
                >
                  {k}
                </button>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </motion.div>
  );
}

/* ==========================================
   4. MOVIE STREAMING EMULATOR
   ========================================== */
interface Movie {
  title: string;
  genre: string;
  rating: string;
  image: string;
  desc: string;
}

function MovieStreamDemo() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [search, setSearch] = useState('');

  const catalog: Movie[] = [
    { title: 'Cyber Runner 2099', genre: 'Sci-Fi / Action', rating: '9.2', image: '🤖', desc: 'A renegade cyber-hacker uncovers a corporate conspiracy that threatens to rewrite human brainwaves.' },
    { title: 'Synthwave Odyssey', genre: 'Music / Documentary', rating: '8.8', image: '🎹', desc: 'Journey into the heart of retro-futuristic audio engineering and the neon grid pioneers.' },
    { title: 'The Linux Kernel', genre: 'Tech / Thriller', rating: '9.5', image: '🐧', desc: 'A lone systems developer compiles code under extreme deadlines, battling segmentation faults.' },
    { title: 'Flutter Dreams', genre: 'Adventure', rating: '8.4', image: '📱', desc: 'Building cross-platform mobile interfaces that run at a smooth, fluid 120 frames per second.' },
  ];

  const filtered = catalog.filter(m => m.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="w-full max-w-lg mx-auto font-sans text-gray-300"
    >
      {selectedMovie ? (
        <div className="bg-black/40 border border-neon-purple/20 p-4 rounded-xl space-y-4">
          <div className="flex gap-4">
            <div className="w-16 h-20 bg-cyber-card border border-neon-purple/40 rounded flex items-center justify-center text-3xl">
              {selectedMovie.image}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-orbitron font-bold text-sm text-neon-purple truncate">{selectedMovie.title}</h4>
              <p className="text-xs text-gray-500 mt-0.5">{selectedMovie.genre}</p>
              <div className="flex items-center gap-1 mt-1.5 text-xs text-neon-purple">
                <span>★</span> <span className="font-bold">{selectedMovie.rating}</span>
              </div>
            </div>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">{selectedMovie.desc}</p>
          <div className="flex gap-2">
            <button
              onClick={() => alert('Simulating high-definition media stream buffer...')}
              className="flex-1 py-1.5 bg-neon-purple/20 border border-neon-purple text-neon-purple text-xs font-bold rounded cursor-pointer hover:bg-neon-purple/30 tracking-wider font-orbitron"
            >
              STREAM NOW
            </button>
            <button
              onClick={() => setSelectedMovie(null)}
              className="px-3 py-1.5 border border-gray-800 hover:border-gray-700 text-xs text-gray-400 rounded cursor-pointer"
            >
              BACK
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-2 bg-black/40 border border-gray-800 rounded-lg px-3 py-1.5">
            <Search className="w-4 h-4 text-neon-purple" />
            <input
              type="text"
              placeholder="Search movie database..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-transparent border-none outline-none text-xs text-white w-full"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {filtered.map(movie => (
              <div
                key={movie.title}
                onClick={() => setSelectedMovie(movie)}
                className="bg-black/30 border border-gray-900/80 hover:border-neon-purple/40 hover:bg-black/50 p-3 rounded-lg cursor-pointer transition-all flex gap-3 items-center"
              >
                <div className="w-10 h-12 bg-black/60 border border-gray-800 rounded flex items-center justify-center text-xl">
                  {movie.image}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-gray-200 truncate">{movie.title}</div>
                  <div className="text-[9px] text-gray-500 truncate mt-0.5">{movie.genre}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

/* ==========================================
   5. ADMISSION PROCESSING EMULATOR
   ========================================== */
interface Applicant {
  id: string;
  name: string;
  dept: string;
  score: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

function AdmissionDemo() {
  const [applicants, setApplicants] = useState<Applicant[]>([
    { id: '101', name: 'Rohan Sharma', dept: 'Computer Science', score: 94.5, status: 'PENDING' },
    { id: '102', name: 'Priya Patel', dept: 'Information Technology', score: 88.2, status: 'PENDING' },
    { id: '103', name: 'Arjun Das', dept: 'Artificial Intelligence', score: 91.0, status: 'PENDING' },
    { id: '104', name: 'Sneha Rao', dept: 'Software Engineering', score: 85.6, status: 'APPROVED' },
  ]);

  const handleDecision = (id: string, decision: 'APPROVED' | 'REJECTED') => {
    setApplicants(applicants.map(a => a.id === id ? { ...a, status: decision } : a));
  };

  const pendingCount = applicants.filter(a => a.status === 'PENDING').length;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="w-full max-w-lg mx-auto font-sans text-gray-300 space-y-4"
    >
      <div className="flex items-center justify-between bg-black/40 border border-neon-orange/20 p-3 rounded-lg">
        <div>
          <h4 className="font-orbitron font-bold text-xs text-neon-orange uppercase tracking-wider">
            SXCCE Admission Portal
          </h4>
          <p className="text-[10px] text-gray-500 mt-0.5">Admin Processing Simulator</p>
        </div>
        <span className="text-xs font-mono font-bold text-neon-orange bg-neon-orange/15 px-2.5 py-1 rounded border border-neon-orange/20">
          {pendingCount} PENDING
        </span>
      </div>

      <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1 custom-scrollbar">
        {applicants.map(app => (
          <div
            key={app.id}
            className="p-3 bg-black/30 border border-gray-900 rounded-lg flex items-center justify-between hover:border-gray-800 transition-colors"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-gray-200">{app.name}</span>
                <span className="text-[9px] text-gray-500 font-mono">ID: #{app.id}</span>
              </div>
              <div className="text-[10px] text-gray-400 mt-0.5">
                {app.dept} • <span className="font-semibold text-neon-orange">{app.score}%</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {app.status === 'PENDING' ? (
                <>
                  <button
                    onClick={() => handleDecision(app.id, 'APPROVED')}
                    className="p-1 bg-green-950/20 hover:bg-green-900/30 border border-green-800/50 hover:border-neon-green text-neon-green rounded cursor-pointer transition-all"
                    title="Approve Applicant"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDecision(app.id, 'REJECTED')}
                    className="p-1 bg-red-950/20 hover:bg-red-900/30 border border-red-800/50 hover:border-neon-magenta text-neon-magenta rounded cursor-pointer transition-all"
                    title="Reject Applicant"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </>
              ) : (
                <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded border ${
                  app.status === 'APPROVED'
                    ? 'text-neon-green border-neon-green/20 bg-neon-green/5'
                    : 'text-neon-magenta border-neon-magenta/20 bg-neon-magenta/5'
                }`}>
                  {app.status}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

/* ==========================================
   6. LIBRARY MANAGER EMULATOR
   ========================================== */
interface Book {
  title: string;
  author: string;
  status: 'AVAILABLE' | 'BORROWED';
}

function LibraryDemo() {
  const [books, setBooks] = useState<Book[]>([
    { title: 'The Linux Programming Interface', author: 'Michael Kerrisk', status: 'AVAILABLE' },
    { title: 'Clean Architecture', author: 'Robert C. Martin', status: 'AVAILABLE' },
    { title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', status: 'BORROWED' },
    { title: 'Compilers: Principles, Techniques, and Tools', author: 'Alfred Aho', status: 'AVAILABLE' },
  ]);
  const [search, setSearch] = useState('');

  const toggleBookStatus = (title: string) => {
    setBooks(books.map(b => b.title === title ? { ...b, status: b.status === 'AVAILABLE' ? 'BORROWED' : 'AVAILABLE' } : b));
  };

  const filtered = books.filter(b => b.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="w-full max-w-lg mx-auto font-mono text-gray-300 space-y-4 text-xs"
    >
      <div className="border border-neon-cyan/20 bg-black/40 p-3 rounded-lg">
        <span className="text-neon-cyan font-bold">&gt; db.catalogs.find().pretty()</span>
        <p className="text-gray-500 text-[10px] mt-1">Simulating Library Management Database Catalog</p>
      </div>

      <div className="flex items-center gap-2 bg-black/40 border border-gray-800 rounded px-2.5 py-1.5">
        <span className="text-neon-cyan">$</span>
        <input
          type="text"
          placeholder="Search book catalog..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="bg-transparent border-none outline-none text-xs text-white w-full font-mono"
        />
      </div>

      <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1 custom-scrollbar">
        {filtered.map(book => (
          <div
            key={book.title}
            className="p-2 bg-black/20 border border-gray-900 rounded flex items-center justify-between hover:border-gray-800 transition-colors"
          >
            <div className="min-w-0 pr-3">
              <div className="text-gray-200 font-semibold truncate">{book.title}</div>
              <div className="text-[10px] text-gray-500 truncate mt-0.5">{book.author}</div>
            </div>

            <button
              onClick={() => toggleBookStatus(book.title)}
              className={`px-2.5 py-1 rounded border text-[9px] font-bold tracking-wider cursor-pointer transition-all ${
                book.status === 'AVAILABLE'
                  ? 'border-neon-cyan/30 text-neon-cyan bg-neon-cyan/5 hover:bg-neon-cyan/10'
                  : 'border-gray-800 text-gray-500 bg-gray-950 hover:border-gray-700 hover:text-gray-300'
              }`}
            >
              {book.status === 'AVAILABLE' ? 'BORROW' : 'RETURN'}
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
}