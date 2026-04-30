import { motion, useScroll, useTransform } from 'motion/react';
import { Mail, MapPin, Linkedin, ArrowUpRight, Globe, Award, Sparkles, BookOpen, MessageSquare, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 mix-blend-difference px-6 py-8 flex justify-between items-center text-white">
      <div className="flex items-center gap-2 group cursor-pointer">
        <div className="w-10 h-10 border border-white/40 flex items-center justify-center font-serif text-xl tracking-tighter group-hover:bg-white group-hover:text-black transition-all">SY</div>
        <span className="hidden md:block text-[11px] tracking-[0.3em] font-medium opacity-60 uppercase">Sewon Yoon</span>
      </div>
      
      <div className="hidden md:flex gap-12 text-[11px] tracking-[0.3em] font-semibold uppercase">
        {['Education', 'Experience', 'Awards', 'Skills', 'Contact'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="hover:opacity-50 transition-opacity">{item}</a>
        ))}
      </div>

      <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-brand-ink text-brand-bg flex flex-col p-8 gap-6 md:hidden"
        >
          {['Education', 'Experience', 'Awards', 'Skills', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-2xl font-serif">{item}</a>
          ))}
        </motion.div>
      )}
    </nav>
  );
};

const SectionHeader = ({ label, title }: { label: string; title: string }) => (
  <div className="reveal-grid">
    <span className="section-label" id={label.toLowerCase()}>{label}</span>
    <h2 className="text-4xl md:text-5xl font-serif leading-tight">{title}</h2>
  </div>
);

export default function App() {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <div className="min-h-screen selection:bg-brand-ink selection:text-brand-bg">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-48 pb-24 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="hero-name mb-4">Sewon Yoon</h1>
          <p className="text-lg md:text-xl text-brand-muted max-w-2xl mx-auto font-medium">
            Global Cooperation · International Exchange · AI Competency 
          </p>
        </motion.div>

        <motion.div 
          className="mt-16 relative group cursor-crosshair"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border border-brand-ink/10 relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800" 
              alt="Sewon Yoon" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Decorative Waves */}
          <div className="absolute -top-4 -right-4 w-24 h-24 opacity-10 pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-full h-full animate-pulse-slow">
              <path d="M0,50 C20,30 40,70 60,30 C80,10 100,50" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M0,60 C20,40 40,80 60,40 C80,20 100,60" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
        </motion.div>

        <div className="mt-16 flex flex-wrap justify-center gap-8 text-[11px] tracking-widest font-bold uppercase opacity-60">
          <div className="flex items-center gap-2"><MapPin size={14} /> Seoul, South Korea</div>
          <div className="flex items-center gap-2"><Mail size={14} /> sewon.yoon@example.com</div>
          <a href="https://linkedin.com" className="flex items-center gap-2 hover:opacity-100 transition-opacity"><Linkedin size={14} /> linkedin.com/in/sewonyoon</a>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 mb-48">
        
        {/* Biography Section */}
        <section className="reveal-grid mt-24">
          <span className="section-label">Biography</span>
          <div className="max-w-2xl">
            <p className="text-2xl md:text-3xl font-serif leading-snug">
              Global Cooperation major with hands-on international experience through a semester exchange at Carleton University in Canada and leadership roles in AIESEC. 
            </p>
            <a 
              href="chrome-extension://efaidnbmnnnibpcajpcglclefindmkaj/https://file.notion.so/f/f/21c417be-3bfb-4ba0-9ca3-958d8f8971d0/1a253cdc-83e8-4168-a4ed-2b877beb6eb1/%EB%AA%A8%EB%91%90%EC%9D%98%EC%97%B0%EA%B5%AC%EC%86%8C_AI_%EC%BD%98%ED%85%90%EC%B8%A0_%ED%81%AC%EB%A6%AC%EC%97%90%EC%9D%B4%ED%84%B0_%EC%97%AD%EB%9F%89_%EA%B0%95%ED%99%94_4%ED%9A%8C%EC%B0%A8_%EA%B5%90%EC%95%88.pdf?table=block&id=350137ef-edf6-807b-8bd8-e2987a229e61&spaceId=21c417be-3bfb-4ba0-9ca3-958d8f8971d0&expirationTimestamp=1777550400000&signature=XtUKHLq8UBh2FLp1BDzgZtnqBfLVZ3048yblzCGpAl4&downloadName=%EB%AA%A8%EB%91%90%EC%9D%98%EC%97%B0%EA%B5%AC%EC%86%8C_AI_%EC%BD%98%ED%85%90%EC%B8%A0_%ED%81%AC%EB%A6%AC%EC%97%90%EC%9D%B4%ED%84%B0_%EC%97%AD%EB%9F%89_%EA%B0%95%ED%99%94_4%ED%9A%8C%EC%B0%A8_%EA%B5%90%EC%95%88.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 text-brand-muted leading-relaxed block hover:text-brand-ink transition-colors cursor-pointer group/biolink"
            >
              Proven record in competitive projects (1st prize QUBOT, 2nd prize Patent Contest), with strong English proficiency and AI competency. Passionate about bridging cultures and driving impactful initiatives.
              <span className="inline-block ml-1 opacity-0 group-hover/biolink:opacity-100 transition-opacity">
                <ArrowUpRight size={14} className="inline align-text-top" />
              </span>
            </a>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="mt-12">
          <SectionHeader label="Education" title="Academic Background" />
          <div className="grid md:grid-cols-2 gap-12 py-12 border-b border-brand-border">
            <div className="space-y-2">
              <span className="text-[10px] text-brand-muted font-bold uppercase tracking-widest">2022 — Expected 2026</span>
              <h3 className="text-xl font-bold italic">Sookmyung Women's University</h3>
              <p className="text-brand-muted">Bachelor of Arts in Global Cooperation</p>
            </div>
            <div className="space-y-4">
              <div className="p-6 bg-white border border-brand-border rounded-xl">
                <div className="flex items-center gap-3 text-sm font-bold uppercase tracking-wider mb-2">
                  <Globe size={16} className="text-blue-500" />
                  Exchange Student
                </div>
                <h3 className="text-lg font-bold italic">Carleton University</h3>
                <p className="text-brand-muted text-sm mt-1">Ottawa, Canada | Spring Semester 2025</p>
                <p className="text-xs mt-4 leading-relaxed opacity-70">
                  Completed full-semester exchange program, gaining cross-cultural academic experience in an English-speaking environment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="mt-12">
          <SectionHeader label="Experience" title="Leadership & Activity" />
          <div className="py-12 border-b border-brand-border space-y-24">
            <div className="reveal-grid md:border-none p-0">
              <span className="font-mono text-sm opacity-40">2023 — 2024</span>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">AIESEC — Global Activity Team Leader</h3>
                <ul className="space-y-4 text-brand-muted leading-relaxed">
                  <li className="flex gap-4">
                    <span className="w-1 h-1 rounded-full bg-brand-ink mt-2 flex-shrink-0" />
                    Led the global activity team, coordinating international volunteer and exchange programs.
                  </li>
                  <li className="flex gap-4">
                    <span className="w-1 h-1 rounded-full bg-brand-ink mt-2 flex-shrink-0" />
                    Managed team operations, member recruitment, and cross-cultural collaboration projects.
                  </li>
                  <li className="flex gap-4">
                    <span className="w-1 h-1 rounded-full bg-brand-ink mt-2 flex-shrink-0" />
                    Developed leadership and project management skills through hands-on international activities.
                  </li>
                </ul>
              </div>
            </div>

            <div className="reveal-grid md:border-none p-0">
              <span className="font-mono text-sm opacity-40">2022 — 2023</span>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">URINK — Member</h3>
                <p className="text-brand-muted leading-relaxed">
                  Participated in university networking and activity organization, engaging in collaborative projects and community-building initiatives.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Awards & Stats */}
        <section id="awards" className="mt-12">
          <SectionHeader label="Awards" title="Recognitions" />
          <div className="grid md:grid-cols-2 gap-12 py-12 border-b border-brand-border">
            <div className="flex items-center gap-8">
              <div className="text-8xl font-serif italic text-brand-ink/10">01</div>
              <div>
                <h3 className="text-xl font-bold flex items-center gap-2">
                  1st Prize <Award size={18} className="text-yellow-600" />
                </h3>
                <p className="text-brand-muted mt-1 uppercase tracking-tighter font-bold text-xs">QUBOT Project Competition</p>
              </div>
            </div>
            <div className="flex items-center gap-8">
              <div className="text-8xl font-serif italic text-brand-ink/10">02</div>
              <div>
                <h3 className="text-xl font-bold flex items-center gap-2">
                  2nd Prize <Sparkles size={18} className="text-blue-600" />
                </h3>
                <p className="text-brand-muted mt-1 uppercase tracking-tighter font-bold text-xs">Patent Contest</p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills & Certificates */}
        <section id="skills" className="mt-12">
          <SectionHeader label="Competencies" title="Skills & Certificates" />
          <div className="grid lg:grid-cols-3 gap-8 py-12 border-b border-brand-border">
            {/* AI Skill */}
            <div className="p-8 border border-brand-border rounded-2xl flex flex-col justify-between hover:bg-white transition-colors cursor-default group">
              <div>
                <div className="w-10 h-10 rounded-full border border-brand-ink/10 flex items-center justify-center mb-6 group-hover:bg-brand-ink group-hover:text-white transition-colors">
                  <Sparkles size={18} />
                </div>
                <h3 className="text-xl font-bold mb-2">AI Competency</h3>
                <p className="text-sm text-brand-muted leading-relaxed">Practical experience in AI tools and technologies, applied in academic and project contexts.</p>
              </div>
            </div>

            {/* Communication */}
            <div className="p-8 border border-brand-border rounded-2xl flex flex-col justify-between hover:bg-white transition-colors cursor-default group">
              <div>
                <div className="w-10 h-10 rounded-full border border-brand-ink/10 flex items-center justify-center mb-6 group-hover:bg-brand-ink group-hover:text-white transition-colors">
                  <Globe size={18} />
                </div>
                <h3 className="text-xl font-bold mb-2">Global Communication</h3>
                <p className="text-sm text-brand-muted leading-relaxed">Fluent English communication through AIESEC and exchange program experiences.</p>
              </div>
              <div className="mt-8 pt-8 border-t border-brand-border/50 flex gap-4">
                <div className="flex-1">
                  <span className="block text-[10px] uppercase font-bold text-brand-muted">TOEIC</span>
                  <span className="text-lg font-serif">930</span>
                </div>
                <div className="flex-1">
                  <span className="block text-[10px] uppercase font-bold text-brand-muted">OPIc</span>
                  <span className="text-lg font-serif italic">AL (Adv Low)</span>
                </div>
              </div>
            </div>

            {/* Leadership */}
            <div className="p-8 border border-brand-border rounded-2xl flex flex-col justify-between hover:bg-white transition-colors cursor-default group">
              <div>
                <div className="w-10 h-10 rounded-full border border-brand-ink/10 flex items-center justify-center mb-6 group-hover:bg-brand-ink group-hover:text-white transition-colors">
                  <MessageSquare size={18} />
                </div>
                <h3 className="text-xl font-bold mb-2">Leadership & Org</h3>
                <p className="text-sm text-brand-muted leading-relaxed">Team leadership and project coordination expertise focused on international exchange.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section id="contact" className="py-48 flex flex-col items-center text-center">
            <span className="section-label mb-12">Let's connect</span>
            <h2 className="text-5xl md:text-7xl font-serif mb-12">Call Sewon</h2>
            
            <a href="mailto:sewon.yoon@example.com" className="circular-cta group">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 border border-dashed border-brand-ink/10 rounded-full"
              />
              <ArrowUpRight size={48} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500" />
            </a>

            <div className="mt-24 space-y-4">
              <p className="text-brand-muted text-sm font-medium">Ready to bridge cultures and drive impact.</p>
              <div className="flex justify-center gap-6 opacity-40">
                <Linkedin size={20} className="hover:opacity-100 cursor-pointer" />
                <Mail size={20} className="hover:opacity-100 cursor-pointer" />
                <Globe size={20} className="hover:opacity-100 cursor-pointer" />
              </div>
            </div>
        </section>
      </main>

      <footer className="px-6 py-12 border-t border-brand-border text-center text-[10px] uppercase tracking-widest font-bold opacity-30">
        © 2026 Sewon Yoon. All Rights Reserved. Last Updated: April 2026
      </footer>
    </div>
  );
}
