/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  LayoutGrid, 
  Dna, 
  Fingerprint, 
  Monitor, 
  Target, 
  Beaker, 
  Search, 
  Flame, 
  FileText, 
  User,
  ArrowLeft,
  Volume2,
  VolumeX,
  Play,
  Info,
  ShieldAlert,
  Archive,
  Maximize2
} from 'lucide-react';
import { FORENSIC_DOMAINS } from './constants';
import { ForensicDomain, EvidenceType } from './types';

// Realistic Sound Synthesizer
const useForensicSound = () => {
  const [muted, setMuted] = useState(false);
  const audioContext = useRef<AudioContext | null>(null);

  const playClick = () => {
    if (muted) return;
    if (!audioContext.current) audioContext.current = new AudioContext();
    
    const ctx = audioContext.current;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'square';
    osc1.frequency.setValueAtTime(40, ctx.currentTime);
    osc1.frequency.exponentialRampToValueAtTime(1, ctx.currentTime + 0.05);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(800, ctx.currentTime);
    osc2.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.1);

    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start();
    osc2.start();
    osc1.stop(ctx.currentTime + 0.1);
    osc2.stop(ctx.currentTime + 0.1);
  };

  const playSweep = () => {
    if (muted) return;
    if (!audioContext.current) audioContext.current = new AudioContext();
    
    const ctx = audioContext.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(50, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(10, ctx.currentTime + 0.5);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(400, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.5);

    gain.gain.setValueAtTime(0.02, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.5);
  };

  return { muted, setMuted, playClick, playSweep };
};

const IconMap: Record<string, any> = {
  LayoutGrid, Dna, Fingerprint, Monitor, Target, Beaker, Search, Flame, FileText, User
};

const DomainBackgroundOverlay = ({ domainId }: { domainId: string | undefined, key?: string }) => {
  if (!domainId) return null;

  const renderSchematic = () => {
    switch (domainId) {
      case 'crime-scene':
        return (
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <defs>
              <pattern id="grid-dots" width="4" height="4" patternUnits="userSpaceOnUse">
                <circle cx="0.2" cy="0.2" r="0.1" fill="rgba(255,255,255,0.1)" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid-dots)" />
            <motion.path 
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, ease: "easeInOut" }}
              d="M10,10 L90,10 L90,90 L10,90 Z M20,20 L80,20 L80,80 L20,80 Z" 
              className="schematic-line"
            />
            {Array.from({ length: 5 }).map((_, i) => (
              <line key={i} x1={15 + i*15} y1="0" x2={15 + i*15} y2="100" className="schematic-line opacity-20" />
            ))}
          </svg>
        );
      case 'biological':
        return (
          <div className="w-full h-full flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-[120vh] h-[120vh]">
              <motion.path 
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 4 }}
                d="M30,10 Q50,30 70,10 T30,50 Q50,70 70,50 T30,90 Q50,110 70,90" 
                className="schematic-line" 
              />
              <motion.path 
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 4, delay: 0.5 }}
                d="M70,10 Q50,30 30,10 T70,50 Q50,70 30,50 T70,90 Q50,110 30,90" 
                className="schematic-line" 
              />
              {Array.from({ length: 40 }).map((_, i) => (
                <line key={i} x1="30" y1={10 + i*2} x2="70" y2={10 + i*2} className="schematic-line opacity-10" />
              ))}
            </svg>
          </div>
        );
      case 'digital':
        return (
          <div className="w-full h-full font-mono text-[8px] overflow-hidden leading-snug p-20 select-none opacity-[0.05]">
            {Array.from({ length: 50 }).map((_, i) => (
              <motion.div 
                key={i}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                0x{Math.random().toString(16).slice(2, 10).toUpperCase()} ERROR_LOG::SECTOR_{i} [PROCESSED_SUCCESS]
              </motion.div>
            ))}
          </div>
        );
      case 'impression':
        return (
          <div className="w-full h-full flex items-center justify-center">
             <svg viewBox="0 0 100 100" className="w-[80vh] h-[80vh]">
               {Array.from({ length: 8 }).map((_, i) => (
                 <motion.path
                   key={i}
                   initial={{ pathLength: 0 }}
                   animate={{ pathLength: 1 }}
                   transition={{ duration: 4, delay: i * 0.2 }}
                   d={`M${20 + i*4},50 Q50,${20 + i*8} 80,50`}
                   className="schematic-line"
                 />
               ))}
               <circle cx="50" cy="50" r="40" className="schematic-line opacity-10" />
             </svg>
          </div>
        );
      case 'ballistics':
        return (
          <div className="w-full h-full flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-[100vh] h-[100vh]">
              <circle cx="50" cy="50" r="10" className="schematic-line" />
              <circle cx="50" cy="50" r="30" className="schematic-line" />
              <circle cx="50" cy="50" r="45" className="schematic-line opacity-20" />
              <line x1="50" y1="0" x2="50" y2="100" className="schematic-line" />
              <line x1="0" y1="50" x2="100" y2="50" className="schematic-line" />
              <motion.path 
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                d="M50,50 L80,30" className="stroke-accent-teal stroke-[0.5px] origin-center shadow-[0_0_10px_rgba(20,184,166,0.5)]" 
              />
            </svg>
          </div>
        );
      case 'chemical':
        return (
          <div className="w-full h-full flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-[80vh] h-[80vh]">
               <motion.path 
                 initial={{ pathLength: 0 }}
                 animate={{ pathLength: 1 }}
                 transition={{ duration: 5 }}
                 d="M30,30 L50,15 L70,30 L70,60 L50,75 L30,60 Z" 
                 className="schematic-line" 
               />
               <path d="M50,15 L50,0 M70,30 L85,25 M70,60 L85,65" className="schematic-line" />
            </svg>
          </div>
        );
      case 'trace':
        return (
          <div className="w-full h-full flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {Array.from({ length: 30 }).map((_, i) => (
                <motion.line 
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.2, 0] }}
                  transition={{ duration: 3 + Math.random()*2, repeat: Infinity, delay: Math.random()*5 }}
                  x1={Math.random()*100} y1={Math.random()*100}
                  x2={Math.random()*100} y2={Math.random()*100}
                  className="schematic-line"
                />
              ))}
            </svg>
          </div>
        );
      case 'fire-explosives':
        return (
          <div className="w-full h-full flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-[80vh] h-[80vh]">
               <motion.path 
                 initial={{ pathLength: 0 }}
                 animate={{ pathLength: 1 }}
                 transition={{ duration: 4 }}
                 d="M50,10 C30,40 30,70 50,90 C70,70 70,40 50,10 Z M50,30 C40,50 40,70 50,80 C60,70 60,50 50,30 Z" 
                 className="schematic-line" 
               />
               <motion.circle 
                 animate={{ r: [1, 2, 1], opacity: [0.1, 0.3, 0.1] }}
                 transition={{ duration: 3, repeat: Infinity }}
                 cx="50" cy="60" r="2" fill="white" 
               />
            </svg>
          </div>
        );
      case 'documents':
        return (
          <div className="w-full h-full p-20 flex flex-col gap-6">
            {Array.from({ length: 15 }).map((_, i) => (
              <motion.div 
                key={i}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: i * 0.1, duration: 2 }}
                className="h-[1px] bg-white/10 origin-left"
                style={{ width: `${40 + Math.random() * 60}%` }}
              />
            ))}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <svg viewBox="0 0 100 100" className="w-[60vh] h-[60vh]">
                <rect x="20" y="20" width="60" height="60" className="schematic-line" />
                <line x1="25" y1="30" x2="75" y2="30" className="schematic-line opacity-20" />
                <line x1="25" y1="40" x2="75" y2="40" className="schematic-line opacity-20" />
                <line x1="25" y1="50" x2="55" y2="50" className="schematic-line opacity-20" />
              </svg>
            </div>
          </div>
        );
      case 'human-id':
        return (
          <div className="w-full h-full flex items-center justify-center">
             <svg viewBox="0 0 100 100" className="w-[80vh] h-[80vh]">
                <motion.ellipse 
                   initial={{ pathLength: 0 }}
                   animate={{ pathLength: 1 }}
                   transition={{ duration: 3 }}
                   cx="50" cy="35" rx="15" ry="20" className="schematic-line" 
                />
                <motion.path 
                   initial={{ pathLength: 0 }}
                   animate={{ pathLength: 1 }}
                   transition={{ duration: 3, delay: 0.5 }}
                   d="M35,55 Q50,45 65,55 T65,85 Q50,95 35,85 Z" className="schematic-line" 
                />
                <line x1="50" y1="10" x2="50" y2="90" className="schematic-line opacity-10" />
             </svg>
          </div>
        );
      default:
        return (
          <div className="w-full h-full opacity-[0.02] bg-[radial-gradient(circle,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:60px_60px]" />
        );
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5 }}
      className="fixed inset-0 pointer-events-none z-0"
    >
      <div className="absolute inset-0 flex items-center justify-center p-20">
        {renderSchematic()}
      </div>
    </motion.div>
  );
};

const ForensicLens = ({ scrollY }: { scrollY: any }) => {
  const opacity = useTransform(scrollY, [0, 400], [0.9, 0.05]);
  const scale = useTransform(scrollY, [0, 400], [1, 1.4]);
  const y = useTransform(scrollY, [0, 400], [0, 150]);
  const rotateLens = useTransform(scrollY, [0, 1000], [0, 15]);

  return (
    <motion.div 
      style={{ opacity, scale, y, rotate: rotateLens }}
      className="fixed inset-0 z-10 flex items-center justify-center pointer-events-none"
    >
      <motion.div 
        animate={{ 
          x: [-80, 80, -80], 
          y: [-40, 40, -40],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        {/* The Frame */}
        <div className="w-[40rem] h-[40rem] rounded-full border-[1.5rem] border-base-charcoal shadow-[0_0_80px_rgba(0,0,0,0.9),inset_0_0_40px_rgba(255,255,255,0.05)] relative flex items-center justify-center overflow-hidden">
          {/* Bezel */}
          <div className="absolute inset-0 rounded-full border border-white/10" />
          
          {/* Multi-layered Glass Lens */}
          <div className="absolute inset-2 rounded-full backdrop-blur-[80px] bg-white/[0.01] overflow-hidden">
            {/* Chromatic Distortions */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent-teal/10 via-transparent to-accent-cyan/10 opacity-40 mix-blend-overlay" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.05)_0%,transparent_60%)]" />
            
            {/* Fresnel Effect Rim */}
            <div className="absolute inset-0 rounded-full shadow-[inset_0_0_100px_rgba(255,255,255,0.02)]" />
            
            {/* Realtime Scanning UI Layer inside Lens */}
            <motion.div 
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[1px] bg-accent-teal/20"
            />
            
            {/* Optical Centering Mark */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 opacity-20 flex items-center justify-center">
              <div className="w-full h-[1px] bg-white" />
              <div className="h-full w-[1px] bg-white absolute" />
            </div>
          </div>
        </div>

        {/* The Heavy Metallic Handle */}
        <div className="absolute bottom-[-300px] left-1/2 -translate-x-1/2 w-14 h-96">
          <div className="w-full h-full bg-gradient-to-b from-base-charcoal via-[#0A0D14] to-transparent rounded-b-2xl shadow-[0_40px_100px_rgba(0,0,0,0.8)] relative">
            {/* Knurling Texture */}
            <div className="absolute inset-x-0 bottom-20 h-40 opacity-10 bg-[repeating-linear-gradient(45deg,transparent,transparent_2px,white_2px,white_4px)]" />
            {/* Highlights */}
            <div className="absolute inset-y-0 left-2 w-2 bg-white/5 rounded-full" />
            <div className="absolute top-0 inset-x-0 h-4 bg-white/5" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function App() {
  const [activeDomain, setActiveDomain] = useState<ForensicDomain | null>(null);
  const [activeEvidence, setActiveEvidence] = useState<EvidenceType | null>(null);
  const [isIntroDone, setIsIntroDone] = useState(false);
  const { muted, setMuted, playClick, playSweep } = useForensicSound();
  
  const { scrollY } = useScroll();

  useEffect(() => {
    const timer = setTimeout(() => setIsIntroDone(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const landingOpacity = useTransform(scrollY, [0, 350], [1, 0]);

  const handleDomainSelect = (domain: ForensicDomain) => {
    playClick();
    setActiveDomain(domain);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleEvidenceSelect = (evidence: EvidenceType) => {
    playSweep();
    setActiveEvidence(evidence);
  };

  const goBack = () => {
    playSweep();
    if (activeEvidence) {
      setActiveEvidence(null);
    } else {
      setActiveDomain(null);
    }
  };

  return (
    <div className="relative min-h-screen selection:bg-accent-teal selection:text-white overflow-x-hidden text-accent-frost bg-base-black">
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="atmosphere" />
        <div className="absolute inset-0 custom-grain" />

        {/* Domain-Specific Background Schematic Overlay */}
        <AnimatePresence mode="wait">
          {activeDomain && <DomainBackgroundOverlay key={activeDomain.id} domainId={activeDomain.id} />}
        </AnimatePresence>
        
        {/* Animated Scan Lines */}
        <motion.div 
          animate={{ y: ['-100%', '300%'] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="scan-line top-0 opacity-10"
        />

        {/* Technical Watermarks */}
        <div className="absolute top-10 left-10 w-24 h-24 border-l border-t border-white/5 opacity-20" />
        <div className="absolute bottom-10 right-10 w-24 h-24 border-r border-b border-white/5 opacity-20" />
      </div>

      <ForensicLens scrollY={scrollY} />

      {/* Navigation Header */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-6 px-10"
      >
        <div className="flex items-center gap-6">
          <AnimatePresence mode="wait">
            {(activeDomain || activeEvidence) && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={goBack}
                className="p-3 rounded-full glass-panel hover:bg-white/10 transition-all active:scale-90"
              >
                <ArrowLeft className="w-5 h-5 text-accent-teal" />
              </motion.button>
            )}
          </AnimatePresence>
          <div className="flex flex-col">
            <span className="text-xl font-serif tracking-tight text-accent-frost uppercase chromatic-text italic">FORENSIC<span className="text-accent-teal not-italic font-bold">PRO</span></span>
            <span className="text-[9px] uppercase tracking-[0.3em] font-mono opacity-30 mt-1">Systems.Investigative.Training</span>
          </div>
        </div>

        <button 
          onClick={() => setMuted(!muted)}
          className="p-3 rounded-xl glass-panel hover:bg-white/10 active:scale-95 transition-all flex items-center gap-3 px-6 group"
        >
          <span className="text-[10px] uppercase font-mono tracking-[0.2em] group-hover:text-accent-bright-teal transition-colors text-white/40">{muted ? 'SILENT' : 'ACTIVE'}</span>
          <div className="relative w-4 h-4">
            {muted ? (
              <VolumeX className="w-4 h-4 text-accent-steel" />
            ) : (
              <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
                <Volume2 className="w-4 h-4 text-accent-teal" />
              </motion.div>
            )}
          </div>
        </button>
      </motion.header>

      <main className="relative z-20 pt-40 pb-20 px-6 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {!activeDomain ? (
            <motion.section 
              key="landing"
              initial={{ opacity: 0, filter: 'blur(20px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
              transition={{ duration: 1.5 }}
              className="flex flex-col items-center"
            >
              {/* Landing Hero */}
              <motion.div style={{ opacity: landingOpacity }} className="text-center mb-60 mt-32">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.2 }}
                >
                  <h1 className="text-6xl md:text-9xl font-serif mb-8 leading-[0.9] tracking-tighter pb-4 chromatic-text">
                    Every trace <br /> 
                    <span className="text-accent-teal italic block mt-4 font-light">speaks for someone.</span>
                  </h1>
                </motion.div>

                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  transition={{ delay: 0.8, duration: 1.5 }}
                  className="text-lg text-accent-frost max-w-2xl mx-auto font-light leading-relaxed tracking-wide opacity-50"
                >
                  Advanced forensic protocols for biological, digital, and trace evidence recovery across active training environments.
                </motion.p>

                <motion.div 
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.2, duration: 1 }}
                  className="mt-16 w-32 h-[1px] bg-accent-teal/40 mx-auto"
                />
              </motion.div>

              {/* Domains Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                {FORENSIC_DOMAINS.map((domain, idx) => {
                  const Icon = IconMap[domain.icon] || LayoutGrid;
                  return (
                    <motion.button
                      key={domain.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => handleDomainSelect(domain)}
                      whileHover={{ scale: 1.02 }}
                      className={`relative group p-8 rounded-2xl text-left transition-all glass-panel border overflow-hidden ${
                        domain.highlighted ? 'border-accent-teal/40 shadow-[0_0_30px_rgba(42,157,143,0.15)]' : 'border-white/5'
                      }`}
                    >
                      {/* Subtle hover background */}
                      <div className="absolute inset-0 bg-accent-teal/0 group-hover:bg-accent-teal/5 transition-colors" />
                      
                      <div className="relative z-10">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 border ${
                          domain.highlighted ? 'bg-accent-teal/20 border-accent-teal/40 text-accent-teal shadow-[0_0_15px_rgba(42,157,143,0.3)]' : 'bg-white/5 border-white/10 text-accent-frost/30 group-hover:text-accent-bright-teal group-hover:border-accent-bright-teal/40 transition-all duration-500'
                        }`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-medium mb-2 group-hover:text-accent-frost transition-colors">{domain.title}</h3>
                        <p className="text-sm text-accent-frost/40 font-light leading-relaxed">
                          {domain.description}
                        </p>
                        
                        <div className="mt-8 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                          <span className="text-[10px] font-mono tracking-widest text-accent-bright-teal">ENTER DOMAIN</span>
                          <div className="h-[1px] flex-1 bg-accent-teal/20" />
                        </div>
                      </div>

                      {domain.highlighted && (
                        <div className="absolute top-4 right-4 text-[9px] font-mono bg-accent-teal/20 text-accent-teal px-2 py-1 rounded">
                          PRIORITY
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.section>
          ) : !activeEvidence ? (
            <motion.section 
              key="domain-view"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto"
            >
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 border border-white/10 rounded-lg text-accent-bright-teal">
                    {(() => {
                      const Icon = IconMap[activeDomain.icon] || LayoutGrid;
                      return <Icon className="w-5 h-5" />;
                    })()}
                  </div>
                  <h2 className="text-4xl font-serif text-accent-frost">{activeDomain.title}</h2>
                </div>
                <p className="text-accent-frost/60 max-w-2xl">{activeDomain.description}</p>
              </div>

              <div className="space-y-4">
                <span className="text-[10px] font-mono tracking-widest opacity-40 uppercase">Select Evidence Protocol</span>
                {activeDomain.evidenceTypes.length > 0 ? (
                  activeDomain.evidenceTypes.map((evidence) => (
                    <motion.button
                      key={evidence.id}
                      onClick={() => handleEvidenceSelect(evidence)}
                      whileHover={{ x: 10, backgroundColor: 'rgba(255,255,255,0.03)' }}
                      className="w-full flex items-center justify-between p-6 glass-panel rounded-xl group hover:border-accent-bright-teal/40 transition-all border-white/5"
                    >
                      <div className="flex flex-col items-start gap-1">
                        <span className="text-lg font-medium group-hover:text-accent-bright-teal transition-colors">{evidence.title}</span>
                        <span className="text-sm text-accent-frost/40">{evidence.description}</span>
                      </div>
                      <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-accent-bright-teal group-hover:bg-accent-teal/10 text-white/40 group-hover:text-accent-bright-teal transition-all">
                        <Maximize2 className="w-4 h-4" />
                      </div>
                    </motion.button>
                  ))
                ) : (
                  <div className="p-20 text-center glass-panel rounded-xl border-dashed border-white/5 opacity-40">
                    <Archive className="w-12 h-12 mx-auto mb-4 opacity-10" />
                    <p className="font-mono text-xs uppercase tracking-widest">Protocols currently classified</p>
                  </div>
                )}
              </div>
            </motion.section>
          ) : (
            <motion.section 
              key="evidence-detail"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10"
            >
              <div className="space-y-8">
                <div>
                  <div className="text-[10px] font-mono tracking-widest text-accent-teal mb-2 uppercase">Evidence Protocol</div>
                  <h2 className="text-5xl font-serif mb-4 leading-tight text-accent-frost">{activeEvidence.title}</h2>
                  <p className="text-lg text-accent-frost/70 font-light leading-relaxed">
                    {activeEvidence.description}
                  </p>
                </div>

                {/* Video Module */}
                <div className="aspect-video glass-panel rounded-2xl flex flex-col items-center justify-center border-white/5 overflow-hidden group shadow-[inset_0_0_100px_rgba(0,0,0,0.6)] relative">
                  <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/forensic/1280/720')] bg-cover bg-center grayscale opacity-10 group-hover:opacity-20 transition-all duration-700 group-hover:scale-110" />
                  
                  {/* Digital Overlays for Video */}
                  <div className="absolute top-4 left-4 flex flex-col gap-1 opacity-40 group-hover:opacity-100 transition-opacity">
                    <div className="text-[8px] font-mono tracking-widest flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                      REC [LIVE_FEED]
                    </div>
                    <div className="text-[8px] font-mono tracking-widest">TS: {new Date().getTime()}</div>
                  </div>

                  <div className="absolute bottom-4 right-4 text-[8px] font-mono tracking-widest opacity-20 group-hover:opacity-100 transition-opacity uppercase">
                    Channel_01 // SECURE_LINE
                  </div>

                  <motion.button 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="relative z-10 w-16 h-16 rounded-full bg-accent-teal flex items-center justify-center text-white shadow-[0_0_30px_rgba(20,184,166,0.5)] transition-all group-hover:bg-accent-bright-teal"
                  >
                    <Play className="w-6 h-6 fill-current translate-x-1" />
                  </motion.button>
                  <p className="relative z-10 mt-4 text-[10px] font-mono tracking-widest opacity-40 group-hover:text-white transition-colors">ACCESS TRAINING MODULE</p>
                </div>

                {/* Metadata Tags */}
                <div className="flex flex-wrap gap-3">
                  <div className="px-3 py-1 rounded bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan text-[10px] font-mono tracking-wider">
                    ID: {activeEvidence.id.toUpperCase()}
                  </div>
                  <div className="px-3 py-1 rounded bg-white/5 border border-white/10 text-accent-frost/40 text-[10px] font-mono tracking-wider">
                    SECURITY LEVEL: ALPHA
                  </div>
                  <div className="px-3 py-1 rounded bg-accent-teal/10 border border-accent-teal/20 text-accent-teal text-[10px] font-mono tracking-wider">
                    STATUS: VERIFIED
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {/* Collection Method */}
                <div className="glass-panel p-8 rounded-2xl border-white/5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent-teal/5 blur-3xl rounded-full" />
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 rounded-lg bg-accent-teal/10 text-accent-teal">
                      <Archive className="w-5 h-5" />
                    </div>
                    <h4 className="text-xl font-medium text-accent-frost">Collection Protocol</h4>
                  </div>
                  <ul className="space-y-4">
                    {activeEvidence.protocols.collection.map((item, idx) => (
                      <li key={idx} className="flex gap-4 group">
                        <span className="text-[10px] font-mono text-accent-teal/40 mt-1.5">{String(idx + 1).padStart(2, '0')}</span>
                        <p className="text-accent-frost/80 text-sm leading-relaxed group-hover:text-accent-frost transition-colors">{item}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Preservation & Risks Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="glass-panel p-6 rounded-2xl border-white/5 hover:bg-white/[0.04] transition-colors">
                    <div className="flex items-center gap-2 mb-4 text-accent-bright-teal">
                      <ShieldAlert className="w-4 h-4" />
                      <h4 className="text-sm font-medium">Preservation</h4>
                    </div>
                    <ul className="space-y-3">
                      {activeEvidence.protocols.preservation.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <div className="w-1 h-1 rounded-full bg-accent-bright-teal mt-2" />
                          <p className="text-xs text-accent-frost/60 leading-relaxed">{item}</p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="glass-panel p-6 rounded-2xl border-white/5 hover:bg-white/[0.04] transition-colors">
                    <div className="flex items-center gap-2 mb-4 text-accent-steel">
                      <ShieldAlert className="w-4 h-4" />
                      <h4 className="text-sm font-medium">Contamination Risks</h4>
                    </div>
                    <ul className="space-y-3">
                      {activeEvidence.protocols.risks.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <div className="w-1 h-1 rounded-full bg-accent-steel mt-2" />
                          <p className="text-xs text-accent-frost/60 leading-relaxed">{item}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Security Footer */}
      <footer className="fixed bottom-0 left-0 right-0 z-50 p-6 flex justify-between items-center bg-gradient-to-t from-base-black to-transparent pointer-events-none">
        <div className="p-4 glass-panel rounded-full flex items-center gap-4 px-6 pointer-events-auto">
          <div className="flex flex-col border-r border-white/5 pr-4">
            <span className="text-[9px] font-mono tracking-widest opacity-30 uppercase">Active Session</span>
            <span className="text-[10px] font-mono tracking-wider text-accent-teal">OFFICER_AUTH_7721</span>
          </div>
          <div className="text-[10px] font-mono tracking-widest opacity-40 pl-2">
            {new Date().toLocaleTimeString('en-US', { hour12: false })}_UTC
          </div>
        </div>
      </footer>
    </div>
  );
}
