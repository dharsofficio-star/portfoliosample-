import React, { useState, useEffect } from "react";
import { Camera, ArrowRight, Download, Send } from "lucide-react";
import { motion } from "framer-motion";

interface HeroProps {
  avatar: string | null;
  onOpenUploadModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ avatar, onOpenUploadModal }) => {
  const roles = [
    "AI & Data Science",
    "Content Creation",
    "Video Editing",
    "Learning Web Development",
    "Digital Creativity",
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: number;
    const fullText = roles[currentRoleIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(75); // Consistent typing speed

        if (currentText === fullText) {
          // Pause at peak
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(40); // Deleting is slightly faster

        if (currentText === "") {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, typingSpeed]);

  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  // Safe dummy download for Resume
  const handleDownloadResume = () => {
    alert("Resume download started! (Demo resume file).");
  };

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex flex-col items-center justify-center pt-24 pb-16 px-6 overflow-hidden"
    >
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-warm-yellow/10 rounded-full blur-[100px] pointer-events-none z-0" />

      <div className="relative z-10 text-center max-w-4xl flex flex-col items-center">
        {/* Profile Image & Upload Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative group mb-8"
        >
          {/* Outer glowing orbital rings */}
          <div className="absolute -inset-1.5 bg-gradient-to-r from-brand-gold/40 via-brand-light-gray to-brand-gold/30 rounded-full opacity-60 blur-sm group-hover:opacity-100 group-hover:blur-md transition duration-700 animate-pulse-slow" />
          <div className="absolute -inset-0.5 bg-cream-50 rounded-full" />

          {/* Profile Circle Viewport */}
          <div className="relative w-40 h-40 md:w-44 md:h-44 rounded-full overflow-hidden border-2 border-brand-black/[0.04] bg-cream-100 flex items-center justify-center shadow-inner">
            {avatar ? (
              <img
                src={avatar}
                alt="DHARSHAN"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              /* Default futuristic placeholder */
              <div className="w-full h-full bg-gradient-to-tr from-cream-200 via-cream-100 to-warm-yellow flex flex-col items-center justify-center text-center">
                <span className="text-5xl font-black font-heading tracking-widest text-gradient-cyan-violet select-none">
                  D
                </span>
                <span className="text-[9px] tracking-[0.3em] text-brand-gray font-mono mt-1">
                  STUDENT_ID
                </span>
              </div>
            )}

            {/* Hover Trigger Overlay */}
            <button
              onClick={onOpenUploadModal}
              className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-1 cursor-pointer"
            >
              <Camera size={22} className="text-white animate-pulse" />
              <span className="text-[10px] text-white font-medium font-mono uppercase tracking-wider">
                Edit Avatar
              </span>
            </button>
          </div>

          {/* Mini floating upload edit badge */}
          <button
            onClick={onOpenUploadModal}
            className="absolute bottom-1 right-1 w-9 h-9 bg-white border border-brand-black/[0.08] hover:border-brand-gold rounded-full flex items-center justify-center shadow-md transition-colors cursor-pointer text-brand-gray hover:text-brand-black"
            title="Change Profile Photo"
          >
            <Camera size={14} />
          </button>
        </motion.div>

        {/* Intro tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 bg-white border border-brand-black/[0.04] rounded-full px-4 py-1.5 mb-6 text-xs text-brand-gray font-mono tracking-wide shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse" />
          <span>Available for Learning & Collaboration</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold font-heading text-brand-black tracking-tight leading-none mb-4"
        >
          Hi, I'm <span className="text-gradient-cyan-violet">DHARSHAN</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="text-xl md:text-2xl font-medium font-heading text-brand-charcoal mb-3"
        >
          AI & Data Science Student & Content Creator
        </motion.p>

        {/* Typing container for skills/interests */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="h-8 text-sm md:text-base text-brand-gray font-mono tracking-wide mb-6 flex justify-center items-center"
        >
          <span className="mr-2">Focusing on:</span>
          <span className="inline-block text-brand-gold font-semibold">
            {currentText}
            <span className="inline-block w-1 h-4 bg-brand-gold ml-1 animate-pulse align-middle" />
          </span>
        </motion.div>

        {/* Passion description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="max-w-xl text-brand-gray text-base md:text-lg font-light mb-10 leading-relaxed"
        >
          Passionate about technology, creativity, and digital storytelling.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full"
        >
          <button
            onClick={() => handleScrollTo("#projects")}
            className="w-full sm:w-auto group flex items-center justify-center gap-2 bg-brand-black hover:bg-brand-charcoal text-white font-medium px-8 py-3.5 rounded-xl transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md"
          >
            View Projects
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => handleScrollTo("#contact")}
            className="w-full sm:w-auto group flex items-center justify-center gap-2 bg-transparent border border-brand-black text-brand-black hover:bg-brand-black hover:text-white font-medium px-8 py-3.5 rounded-xl transition-all duration-300 cursor-pointer"
          >
            Contact Me
            <Send size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-brand-gray group-hover:text-white" />
          </button>

          <button
            onClick={handleDownloadResume}
            className="w-full sm:w-auto group flex items-center justify-center gap-2 bg-brand-soft-gray hover:bg-brand-light-gray/65 text-brand-charcoal border border-brand-light-gray/40 font-medium px-6 py-3.5 rounded-xl transition-all duration-300 cursor-pointer"
          >
            <Download size={15} className="text-brand-gray group-hover:text-brand-charcoal" />
            Resume
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
