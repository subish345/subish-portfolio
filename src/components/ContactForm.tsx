import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Shield, RefreshCw, CheckCircle, Terminal, Mail, Phone, MapPin } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'transmitting' | 'success'>('idle');
  const [transmissionLogs, setTransmissionLogs] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const simulateLogs = () => {
    const logs = [
      '⚡ INITIALIZING SECURE SOCKET CHANNEL...',
      '🔒 ENCRYPTING PAYLOAD WITH AES-256...',
      '📡 CONNECTING TO SUBISH_CORE NODE...',
      '📤 TRANSMITTING ENCRYPTED PACKETS...',
      '✔ HANDSHAKE CONFIRMED. TRANSMISSION SUCCESSFUL!'
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setTransmissionLogs((prev) => [...prev, log]);
        if (index === logs.length - 1) {
          setTimeout(() => setStatus('success'), 800);
        }
      }, (index + 1) * 600);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('transmitting');
    setTransmissionLogs([]);
    simulateLogs();
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setStatus('idle');
    setTransmissionLogs([]);
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row gap-8">
      {/* Contact Info Panel */}
      <div className="w-full md:w-2/5 space-y-6 text-left">
        <div className="bg-cyber-card/80 border border-neon-magenta/20 p-6 rounded-2xl relative overflow-hidden shadow-[0_0_15px_rgba(255,0,127,0.05)]">
          <div className="absolute top-0 right-0 w-32 h-32 bg-neon-magenta/5 rounded-full blur-3xl" />
          <h4 className="font-orbitron font-bold text-base md:text-lg text-neon-magenta tracking-widest uppercase mb-4">
            Direct Core Access
          </h4>
          <p className="text-xs md:text-sm text-gray-400 leading-relaxed mb-6">
            Have a question, a project idea, or seeking a dedicated application developer for your team? Establish a secure connection below.
          </p>

          <div className="space-y-4 font-mono text-xs md:text-sm text-gray-300">
            <a 
              href="mailto:subishsubi345@gmail.com" 
              className="flex items-center gap-3 p-3 bg-black/40 border border-gray-900 rounded-xl hover:border-neon-magenta/40 hover:bg-black/60 transition-all cursor-pointer group"
            >
              <div className="p-2 bg-neon-magenta/10 border border-neon-magenta/20 text-neon-magenta rounded-lg group-hover:scale-105 transition-transform">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">EMAIL</div>
                <div className="text-gray-200 truncate group-hover:text-neon-magenta transition-colors">subishsubi345@gmail.com</div>
              </div>
            </a>

            <a 
              href="tel:+918903233597" 
              className="flex items-center gap-3 p-3 bg-black/40 border border-gray-900 rounded-xl hover:border-neon-magenta/40 hover:bg-black/60 transition-all cursor-pointer group"
            >
              <div className="p-2 bg-neon-magenta/10 border border-neon-magenta/20 text-neon-magenta rounded-lg group-hover:scale-105 transition-transform">
                <Phone className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">PHONE</div>
                <div className="text-gray-200 truncate group-hover:text-neon-magenta transition-colors">+91 8903233597</div>
              </div>
            </a>

            <div className="flex items-center gap-3 p-3 bg-black/40 border border-gray-900 rounded-xl">
              <div className="p-2 bg-neon-magenta/10 border border-neon-magenta/20 text-neon-magenta rounded-lg">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">LOCATION</div>
                <div className="text-gray-200">Kanyakumari District, Tamil Nadu, India</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Form Panel */}
      <div className="flex-1 bg-cyber-card/80 border border-neon-cyan/20 p-6 md:p-8 rounded-2xl relative shadow-[0_0_20px_rgba(0,240,255,0.05)]">
        <AnimatePresence mode="wait">
          {status === 'idle' && (
            <motion.form
              key="contact-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-4 text-left"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold uppercase text-gray-500 tracking-wider">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-black/40 border border-gray-800 focus:border-neon-cyan/60 focus:ring-1 focus:ring-neon-cyan/20 rounded-xl px-4 py-3 text-xs md:text-sm text-white outline-none transition-all"
                    placeholder="Enter your name..."
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold uppercase text-gray-500 tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-black/40 border border-gray-800 focus:border-neon-cyan/60 focus:ring-1 focus:ring-neon-cyan/20 rounded-xl px-4 py-3 text-xs md:text-sm text-white outline-none transition-all"
                    placeholder="Enter email address..."
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono font-bold uppercase text-gray-500 tracking-wider">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-gray-800 focus:border-neon-cyan/60 focus:ring-1 focus:ring-neon-cyan/20 rounded-xl px-4 py-3 text-xs md:text-sm text-white outline-none transition-all"
                  placeholder="What is this regarding?"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono font-bold uppercase text-gray-500 tracking-wider">
                  Secure Message Payload
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-gray-800 focus:border-neon-cyan/60 focus:ring-1 focus:ring-neon-cyan/20 rounded-xl p-4 text-xs md:text-sm text-white outline-none transition-all resize-none"
                  placeholder="Type your message details here..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-neon-cyan text-black font-orbitron text-xs md:text-sm font-black tracking-widest rounded-xl shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.5)] transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01]"
              >
                <Send className="w-4 h-4 stroke-[3px]" /> TRANSMIT MESSAGE
              </button>
            </motion.form>
          )}

          {status === 'transmitting' && (
            <motion.div
              key="transmitting-log"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col justify-center min-h-[300px] bg-black/50 border border-neon-cyan/30 rounded-xl p-6 font-mono text-left space-y-4"
            >
              <div className="flex items-center gap-3 text-neon-cyan">
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span className="font-orbitron font-bold tracking-widest text-xs uppercase">
                  Secure Data Transmission Active
                </span>
              </div>
              <div className="space-y-2 text-xs text-gray-400 mt-2">
                {transmissionLogs.map((log, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={log.startsWith('✔') ? 'text-neon-green font-bold' : ''}
                  >
                    {log}
                  </motion.p>
                ))}
              </div>
            </motion.div>
          )}

          {status === 'success' && (
            <motion.div
              key="transmission-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center text-center min-h-[300px] space-y-4"
            >
              <div className="p-4 bg-neon-green/10 border border-neon-green/30 text-neon-green rounded-full shadow-[0_0_20px_rgba(57,255,20,0.2)]">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h4 className="font-orbitron font-bold text-lg text-neon-green tracking-widest uppercase">
                Transmission Successful
              </h4>
              <p className="text-xs md:text-sm text-gray-400 max-w-sm leading-relaxed">
                Your secure payload has been compiled and routed directly to S.P. Subish's inbox. Expect a response shortly!
              </p>
              <button
                onClick={resetForm}
                className="px-5 py-2.5 bg-black/60 border border-neon-cyan/30 hover:border-neon-cyan hover:text-neon-cyan text-xs text-gray-400 rounded-xl cursor-pointer transition-all font-mono"
              >
                &gt; send_another_transmission.sh
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}