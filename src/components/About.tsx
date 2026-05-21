import React from "react";
import { Brain, Video, Rocket, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export const About: React.FC = () => {
  const cards = [
    {
      icon: <Brain className="text-brand-gold" size={24} />,
      title: "Exploring ML & AI",
      description: "Diving into regression analysis, algorithms, and fundamental data science practices.",
    },
    {
      icon: <Video className="text-brand-gold" size={24} />,
      title: "Digital Storytelling",
      description: "Creating engaging tech videos and editing digital content for online audiences.",
    },
    {
      icon: <Rocket className="text-brand-gold" size={24} />,
      title: "Web Development",
      description: "Building clean front-end interfaces, integrating APIs, and exploring modern frameworks.",
    },
  ];

  return (
    <section id="about" className="py-24 px-6 relative max-w-7xl mx-auto z-10">
      <div className="flex flex-col items-center text-center mb-16">
        <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-brand-gold mb-3">
          // Introduction
        </h2>
        <h3 className="text-3xl md:text-5xl font-bold font-heading text-brand-black tracking-tight">
          Combining Technology & Creative Storytelling
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Confident Bio */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 space-y-6 text-brand-charcoal leading-relaxed text-base md:text-lg"
        >
          <div className="glass-card p-8 relative overflow-hidden">
            {/* Absolute accent glow */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-gold/5 rounded-full blur-2xl" />
            
            <p className="relative z-10 font-light">
              As an <strong className="text-brand-black font-semibold">AI & Data Science student</strong> and content creator, I operate at the intersection of tech learning and digital storytelling. I am passionate about machine learning basics, web development, and creating authentic video content that connects with people.
            </p>
            <p className="relative z-10 font-light mt-4">
              My journey is driven by a curiosity to learn and the excitement of sharing what I discover with the tech community. Whether writing code for a class project, editing a new video, or building a web interface, I focus on clean work, continuous learning, and realistic growth.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-brand-black/[0.06]">
              <div>
                <div className="text-2xl md:text-3xl font-black font-heading text-brand-black">B.Tech</div>
                <div className="text-xs text-brand-gray font-mono mt-1">AI & Data Science Major</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-black font-heading text-brand-black">Student</div>
                <div className="text-xs text-brand-gray font-mono mt-1">Developer & Creator</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Glowing focus cards */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group glass-card p-6 flex gap-5 items-start cursor-pointer hover:-translate-y-0.5 duration-300"
            >
              <div className="p-3 bg-cream-100 rounded-xl border border-brand-black/[0.04] group-hover:scale-105 duration-300 flex-shrink-0">
                {card.icon}
              </div>
              <div>
                <h4 className="text-base font-semibold text-brand-black mb-1.5 flex items-center gap-1.5 font-heading">
                  {card.title}
                  {idx === 0 && <Sparkles size={14} className="text-brand-gold animate-pulse" />}
                </h4>
                <p className="text-sm text-brand-gray font-light leading-relaxed">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
