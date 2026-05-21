import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [sysLog, setSysLog] = useState<string[]>([]);

  const loadingLogs = [
    "INITIALIZING CORE SYSTEM...",
    "CONNECTING NEURAL PATHWAYS...",
    "ESTABLISHING SECURE PROTOCOLS...",
    "IMPORTING DATA SCIENCE MODELS...",
    "RENDERING USER INTERFACE...",
    "SYSTEM READY. BOOTING..."
  ];

  useEffect(() => {
    // Lock scrolling on page body during load
    document.body.style.overflow = "hidden";

    // Add logs dynamically as time proceeds
    const logInterval = setInterval(() => {
      setSysLog((logs) => {
        if (logs.length < loadingLogs.length) {
          return [...logs, loadingLogs[logs.length]];
        }
        return logs;
      });
    }, 380);

    // Dynamic loading speed simulation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          clearInterval(logInterval);
          setTimeout(() => {
            setIsVisible(false);
            setTimeout(onComplete, 500); // Allow fade out exit animation
          }, 300);
          return 100;
        }
        // Slightly random steps
        const step = Math.floor(Math.random() * 12) + 4;
        return Math.min(prev + step, 100);
      });
    }, 120);

    // Initial log
    setSysLog([loadingLogs[0]]);

    return () => {
      clearInterval(progressInterval);
      clearInterval(logInterval);
      // Restore body scrolling on cleanup
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-cream-50 flex flex-col items-center justify-center select-none overflow-hidden"
        >
          {/* Tech Scan Line sweeps across screen */}
          <div className="absolute inset-x-0 h-40 scanline pointer-events-none z-20" />
 
          {/* Grid lines background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,168,128,0.06),transparent_70%)] pointer-events-none" />
          <div 
            className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_bottom,rgba(0,0,0,0.003)_1px,transparent_1px),linear-gradient(to_right,rgba(0,0,0,0.003)_1px,transparent_1px)]"
            style={{ backgroundSize: "30px 30px" }}
          />
 
          <div className="relative z-10 w-full max-w-lg px-8 flex flex-col items-center">
            {/* Center concentric loader widget */}
            <div className="relative w-36 h-36 mb-12 flex items-center justify-center">
              {/* Outer Cyber Ring */}
              <div className="absolute inset-0 rounded-full border border-dashed border-brand-gold/30 spin-slow-clockwise" />
              
              {/* Rotating Conic Radar Sweep */}
              <div 
                className="absolute inset-1 rounded-full pointer-events-none spin-radar"
                style={{
                  background: "conic-gradient(from 0deg, transparent 40%, rgba(197, 168, 128, 0.2) 100%)"
                }}
              />
 
              {/* Mid Cyber Ring with opaque background to mask center of conic gradient */}
              <div className="absolute inset-2 rounded-full border border-brand-black/[0.04] border-t-brand-gold/40 border-b-brand-charcoal/20 spin-slow-counter bg-cream-50" />
              
              {/* Inner Core */}
              <div className="absolute inset-5 rounded-full border border-brand-black/[0.08] bg-white flex flex-col items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.04)]">
                <span className="text-xl font-bold font-heading text-brand-black tracking-tighter">
                  {progress}%
                </span>
                <span className="text-[7px] text-brand-gray font-mono tracking-widest uppercase">
                  loading
                </span>
              </div>
            </div>
 
            {/* Title / Name Logo */}
            <motion.h1
              initial={{ letterSpacing: "0.2em", opacity: 0 }}
              animate={{ letterSpacing: "0.45em", opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-3xl md:text-4xl font-black font-heading text-brand-black tracking-widest text-center uppercase leading-none mb-1.5"
            >
              DHARSHAN
            </motion.h1>
 
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 0.3 }}
              className="text-[9px] tracking-[0.6em] text-brand-gold text-center uppercase font-medium mb-12 select-none"
            >
              AI & DATA SCIENCE PORTFOLIO
            </motion.div>
 
            {/* Linear Progress Bar */}
            <div className="w-full max-w-xs h-[1px] bg-brand-black/[0.05] rounded-full overflow-hidden relative mb-5">
              <motion.div
                className="h-full bg-gradient-to-r from-brand-charcoal to-brand-gold"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
 
            {/* Micro Terminal System Log */}
            <div className="w-full max-w-xs bg-white/60 border border-brand-black/[0.04] rounded-lg p-3.5 h-20 overflow-hidden font-mono text-[9px] text-brand-gray leading-normal flex flex-col justify-end">
              <div className="space-y-0.5">
                {sysLog.slice(-3).map((log, index) => (
                  <div 
                    key={index}
                    className={`flex justify-between ${
                      index === sysLog.slice(-3).length - 1 
                        ? "text-brand-gold font-medium" 
                        : "text-brand-gray/60"
                    }`}
                  >
                    <span>&gt; {log}</span>
                    <span className="opacity-60">[OK]</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
