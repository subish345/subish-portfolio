import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft, ShieldAlert } from 'lucide-react';

interface CommandOutput {
  command: string;
  output: React.ReactNode;
}

export default function Terminal({ onTriggerMatrix }: { onTriggerMatrix: () => void }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandOutput[]>([
    {
      command: 'system-init',
      output: (
        <div className="text-neon-cyan font-mono text-sm leading-relaxed">
          <p className="animate-pulse">⚡ INITIALIZING SUBISH_OS v1.0.0...</p>
          <p className="text-gray-400">Loading modules: OS_KERNEL, SKILLS_DB, PROJECTS_CORE, NEO_GLOW...</p>
          <p className="text-neon-green">✔ SYSTEM READY.</p>
          <p className="text-gray-400 mt-2">
            Welcome to S.P. Subish's interactive terminal shell.
            Type <span className="text-neon-magenta font-bold">help</span> to see available commands or <span className="text-neon-magenta font-bold">neofetch</span> for system info.
          </p>
        </div>
      ),
    },
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>(['neofetch', 'help']);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  useEffect(() => {
    focusInput();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(input.trim());
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex + 1;
        if (newIndex < commandHistory.length) {
          setHistoryIndex(newIndex);
          setInput(commandHistory[commandHistory.length - 1 - newIndex]);
        }
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const newIndex = historyIndex - 1;
      if (newIndex >= 0) {
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      } else {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  const executeCommand = (cmd: string) => {
    if (!cmd) return;

    const formattedCmd = cmd.toLowerCase();
    let reply: React.ReactNode = '';

    // Add to command history list
    setCommandHistory((prev) => [...prev.filter((h) => h !== cmd), cmd]);
    setHistoryIndex(-1);

    switch (formattedCmd) {
      case 'help':
        reply = (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-300 font-mono">
            <div>
              <span className="text-neon-cyan font-bold">neofetch</span>
              <span className="text-gray-500"> - </span>
              <span>Display developer profile & system specs</span>
            </div>
            <div>
              <span className="text-neon-cyan font-bold">about</span>
              <span className="text-gray-500"> - </span>
              <span>Show professional summary</span>
            </div>
            <div>
              <span className="text-neon-cyan font-bold">skills</span>
              <span className="text-gray-500"> - </span>
              <span>List technical skills & stack</span>
            </div>
            <div>
              <span className="text-neon-cyan font-bold">projects</span>
              <span className="text-gray-500"> - </span>
              <span>Display portfolio project details</span>
            </div>
            <div>
              <span className="text-neon-cyan font-bold">contact</span>
              <span className="text-gray-500"> - </span>
              <span>Get phone, email, and location info</span>
            </div>
            <div>
              <span className="text-neon-cyan font-bold">matrix</span>
              <span className="text-gray-500"> - </span>
              <span>Toggle digital rain background effect</span>
            </div>
            <div>
              <span className="text-neon-cyan font-bold">clear</span>
              <span className="text-gray-500"> - </span>
              <span>Reset terminal screen</span>
            </div>
            <div>
              <span className="text-neon-cyan font-bold">sudo [cmd]</span>
              <span className="text-gray-500"> - </span>
              <span>Attempt admin privilege operations</span>
            </div>
          </div>
        );
        break;

      case 'neofetch':
        reply = (
          <div className="flex flex-col md:flex-row gap-6 font-mono text-xs md:text-sm">
            <div className="text-neon-cyan font-bold whitespace-pre leading-none select-none">
{`      /\\
     /  \\
    /\\   \\
   /  __  \\
  /  (  )  \\
 /  _    _  \\
/_ / \\  / \\ _\\
  /_  \\/  _\\
    \\    /
     \\  /
      \\/`}
              <div className="text-center text-neon-magenta text-xs mt-2 font-bold">SUBISH_OS (Arch Linux-based)</div>
            </div>
            <div className="flex-1 space-y-1">
              <div className="text-neon-magenta font-bold text-base border-b border-gray-800 pb-1 mb-2">
                subish@sxcce-terminal
              </div>
              <div><span className="text-neon-cyan font-semibold">OS:</span> SubishOS Linux x86_64 (Arch/Ubuntu blend)</div>
              <div><span className="text-neon-cyan font-semibold">Host:</span> St. Xavier's Catholic College of Engineering (SXCCE)</div>
              <div><span className="text-neon-cyan font-semibold">Kernel:</span> 6.12.9-subish-custom-zen</div>
              <div><span className="text-neon-cyan font-semibold">Uptime:</span> 21 years (Always on-call)</div>
              <div><span className="text-neon-cyan font-semibold">Shell:</span> zsh 5.9</div>
              <div><span className="text-neon-cyan font-semibold">Resolution:</span> Responsive (Fluid Neon Layout)</div>
              <div><span className="text-neon-cyan font-semibold">DE/WM:</span> Custom Neon-Glow Workspace</div>
              <div><span className="text-neon-cyan font-semibold">Terminal:</span> React-Vite Neon Terminal v4</div>
              <div><span className="text-neon-cyan font-semibold">CPU:</span> AI-Augmented Brain (Multi-threaded Problem Solver)</div>
              <div><span className="text-neon-cyan font-semibold">GPU:</span> Tailwind CSS Neon Accelerator v4</div>
              <div><span className="text-neon-cyan font-semibold">Education:</span> B.E. in Computer Science Engineering</div>
              <div><span className="text-neon-cyan font-semibold">Focus:</span> Application Development & AI Systems</div>
              <div className="flex gap-2 mt-3 pt-2 border-t border-gray-800">
                <span className="w-5 h-5 bg-black border border-gray-700"></span>
                <span className="w-5 h-5 bg-red-600"></span>
                <span className="w-5 h-5 bg-green-500"></span>
                <span className="w-5 h-5 bg-yellow-400"></span>
                <span className="w-5 h-5 bg-blue-500"></span>
                <span className="w-5 h-5 bg-magenta-500" style={{ backgroundColor: '#ff007f' }}></span>
                <span className="w-5 h-5 bg-cyan-400" style={{ backgroundColor: '#00f0ff' }}></span>
                <span className="w-5 h-5 bg-white"></span>
              </div>
            </div>
          </div>
        );
        break;

      case 'about':
        reply = (
          <div className="text-gray-300 space-y-2 text-sm leading-relaxed font-mono">
            <p className="text-neon-green font-bold text-base">&gt;&gt; PROFESSIONAL OVERVIEW</p>
            <p>
              S.P. Subish is a passionate and self-driven tech enthusiast and application developer with a B.E. in Computer Science Engineering from SXCCE.
            </p>
            <p>
              With a strong interest in AI, system-level computing, and real-world problem-solving, Subish is constantly seeking opportunities to apply skills in software development, automation, and innovative projects.
            </p>
            <p>
              His core strengths lie in hardware and software troubleshooting, logical problem solving, and a deep curiosity to understand how custom Linux systems and complex software architectures work.
            </p>
          </div>
        );
        break;

      case 'skills':
        reply = (
          <div className="space-y-3 font-mono text-sm text-gray-300">
            <p className="text-neon-purple font-bold text-base">&gt;&gt; TECHNICAL CAPABILITIES</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-neon-cyan/20 bg-black/40 p-3 rounded">
                <div className="text-neon-cyan font-semibold mb-1">💻 OPERATING SYSTEMS</div>
                <div className="text-gray-400">Linux (Ubuntu, Fedora, Arch), Windows, Android</div>
              </div>
              <div className="border border-neon-magenta/20 bg-black/40 p-3 rounded">
                <div className="text-neon-magenta font-semibold mb-1">🛠 PROGRAMMING</div>
                <div className="text-gray-400">C, Python, Java, C#, JavaScript, HTML, CSS</div>
              </div>
              <div className="border border-neon-green/20 bg-black/40 p-3 rounded">
                <div className="text-neon-green font-semibold mb-1">🗄 DATABASES</div>
                <div className="text-gray-400">MongoDB, SQL</div>
              </div>
              <div className="border border-neon-purple/20 bg-black/40 p-3 rounded">
                <div className="text-neon-purple font-semibold mb-1">⚙ TOOLS & TECH</div>
                <div className="text-gray-400">Git, VS Code, Figma, Canva, AI Tools, Flutter</div>
              </div>
            </div>
          </div>
        );
        break;

      case 'projects':
        reply = (
          <div className="space-y-4 font-mono text-sm text-gray-300">
            <p className="text-neon-orange font-bold text-base">&gt;&gt; RECENT PROJECTS</p>
            <div className="space-y-3">
              <div className="border-l-2 border-neon-cyan pl-3">
                <div className="text-neon-cyan font-bold">Movie Streaming Web Application</div>
                <p className="text-xs text-gray-400">Web Application / Entertainment</p>
                <p className="text-gray-300 mt-1">A sleek, neon-inspired web application featuring dynamic movie streaming capabilities, search, categories, and fluid media players.</p>
              </div>
              <div className="border-l-2 border-neon-magenta pl-3">
                <div className="text-neon-magenta font-bold">Admission Processing System</div>
                <p className="text-xs text-gray-400">Web Application / Database Management</p>
                <p className="text-gray-300 mt-1">An automated system facilitating easy admissions, processing applications, student database management, and status tracking.</p>
              </div>
              <div className="border-l-2 border-neon-green pl-3">
                <div className="text-neon-green font-bold">Library Management System & Media Player</div>
                <p className="text-xs text-gray-400">Software Utilities</p>
                <p className="text-gray-300 mt-1">Custom software systems designed to organize catalogs and handle desktop media playback with high performance.</p>
              </div>
              <div className="border-l-2 border-neon-purple pl-3">
                <div className="text-neon-purple font-bold">Calculator & CGPA Calculator</div>
                <p className="text-xs text-gray-400">Interactive Utilities</p>
                <p className="text-gray-300 mt-1">Fully functional tools to compute general math and college CGPAs instantly. (Try the live interactive versions in the Project Arcade below!)</p>
              </div>
            </div>
          </div>
        );
        break;

      case 'contact':
        reply = (
          <div className="space-y-2 font-mono text-sm text-gray-300">
            <p className="text-neon-cyan font-bold text-base">&gt;&gt; SECURE CONNECTION CHANNELS</p>
            <div><span className="text-neon-magenta font-bold">📱 PHONE:</span> <a href="tel:+918903233597" className="hover:text-neon-cyan hover:underline">+91 8903233597</a></div>
            <div><span className="text-neon-magenta font-bold">✉ EMAIL:</span> <a href="mailto:subishsubi345@gmail.com" className="hover:text-neon-cyan hover:underline">subishsubi345@gmail.com</a></div>
            <div><span className="text-neon-magenta font-bold">📍 LOCATION:</span> Kanyakumari District, Tamil Nadu, India</div>
            <div><span className="text-neon-magenta font-bold">🏫 INSTITUTION:</span> St. Xavier's Catholic College of Engineering</div>
          </div>
        );
        break;

      case 'matrix':
        onTriggerMatrix();
        reply = (
          <div className="text-neon-green font-mono text-sm">
            <p>⚡ MATRIX RAIN SYSTEM TOGGLED! Look closely at the background...</p>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        return;

      case 'sudo':
        reply = (
          <div className="flex items-center gap-3 text-neon-magenta font-mono text-sm border border-neon-magenta/30 bg-neon-magenta/5 p-3 rounded">
            <ShieldAlert className="w-5 h-5 flex-shrink-0 animate-bounce" />
            <div>
              <p className="font-bold">PERMISSION DENIED.</p>
              <p className="text-xs text-gray-400">S.P. Subish is the sole administrator of this terminal. Command logged to subish-core.</p>
            </div>
          </div>
        );
        break;

      default:
        // Check if starting with sudo
        if (formattedCmd.startsWith('sudo ')) {
          reply = (
            <div className="flex items-center gap-3 text-neon-magenta font-mono text-sm border border-neon-magenta/30 bg-neon-magenta/5 p-3 rounded">
              <ShieldAlert className="w-5 h-5 flex-shrink-0 animate-bounce" />
              <div>
                <p className="font-bold">PERMISSION DENIED.</p>
                <p className="text-xs text-gray-400">Nice try, but S.P. Subish is the only root user here.</p>
              </div>
            </div>
          );
        } else {
          reply = (
            <div className="text-neon-magenta font-mono text-sm">
              <p>❌ Command not found: "{cmd}".</p>
              <p className="text-xs text-gray-500 mt-1">Type <span className="text-neon-cyan font-bold">help</span> to see a list of valid commands.</p>
            </div>
          );
        }
        break;
    }

    setHistory((prev) => [...prev, { command: cmd, output: reply }]);
  };

  return (
    <div 
      className="w-full max-w-4xl mx-auto bg-black/85 rounded-xl border border-neon-cyan/40 shadow-[0_0_20px_rgba(0,240,255,0.2)] overflow-hidden font-mono flex flex-col h-[500px]"
      onClick={focusInput}
    >
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-cyber-card border-b border-neon-cyan/20 select-none">
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-4 h-4 text-neon-cyan animate-pulse" />
          <span className="text-xs md:text-sm text-gray-300 font-bold tracking-wider">subish@sxcce-terminal: ~</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80 border border-red-600"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80 border border-yellow-600"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/80 border border-green-600"></div>
        </div>
      </div>

      {/* Terminal Output Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 text-left custom-scrollbar">
        {history.map((item, index) => (
          <div key={index} className="space-y-2">
            {item.command !== 'system-init' && (
              <div className="flex items-center gap-2 text-sm text-neon-magenta">
                <span className="text-neon-cyan font-bold">subish@sxcce:~$</span>
                <span>{item.command}</span>
              </div>
            )}
            <div className="pl-4 md:pl-6">{item.output}</div>
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Terminal Input Area */}
      <div className="flex items-center gap-2 px-4 py-3 bg-cyber-card/60 border-t border-neon-cyan/10">
        <span className="text-neon-cyan font-bold text-sm flex-shrink-0">subish@sxcce:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent text-neon-green border-none outline-none font-mono text-sm focus:ring-0 w-full"
          placeholder="Type a command (e.g. neofetch)..."
          autoComplete="off"
          autoCapitalize="off"
          spellCheck="false"
        />
        <CornerDownLeft className="w-4 h-4 text-gray-500 flex-shrink-0 animate-pulse" />
      </div>
    </div>
  );
}