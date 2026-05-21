import React from "react";
import { Code2, Cpu, BarChart3, Film, Paintbrush, Share2, Compass, Layers } from "lucide-react";
import { motion } from "framer-motion";

interface SkillItem {
  name: string;
  level: number;
  icon: React.ReactNode;
  tags: string[];
  color: string;
}

export const Skills: React.FC = () => {
  const skills: SkillItem[] = [
    {
      name: "Python",
      level: 90,
      icon: <Code2 className="text-brand-gold" size={20} />,
      tags: ["Scripts", "Pandas", "NumPy", "APIs"],
      color: "from-brand-gold/5 to-warm-yellow/5",
    },
    {
      name: "Machine Learning Basics",
      level: 80,
      icon: <Cpu className="text-brand-gold" size={20} />,
      tags: ["Scikit-Learn", "Regression", "Data Prep"],
      color: "from-brand-gold/5 to-warm-yellow/5",
    },
    {
      name: "AI Concepts",
      level: 75,
      icon: <Compass className="text-brand-gold" size={20} />,
      tags: ["Deep Learning", "LLM Prompts", "Neural Nets"],
      color: "from-brand-gold/5 to-warm-yellow/5",
    },
    {
      name: "Data Science Basics",
      level: 85,
      icon: <BarChart3 className="text-brand-gold" size={20} />,
      tags: ["Data Wrangling", "EDA", "Visualization"],
      color: "from-brand-gold/5 to-warm-yellow/5",
    },
    {
      name: "Content Creation",
      level: 80,
      icon: <Share2 className="text-brand-gold" size={20} />,
      tags: ["Video Scripting", "Tech Content", "Digital Growth"],
      color: "from-brand-gold/5 to-warm-yellow/5",
    },
    {
      name: "Video Editing",
      level: 85,
      icon: <Film className="text-brand-gold" size={20} />,
      tags: ["Premiere Pro", "CapCut", "Sound Design"],
      color: "from-brand-gold/5 to-warm-yellow/5",
    },
    {
      name: "Canva / Design",
      level: 85,
      icon: <Paintbrush className="text-brand-gold" size={20} />,
      tags: ["Thumbnails", "Graphic Design", "Branding"],
      color: "from-brand-gold/5 to-warm-yellow/5",
    },
    {
      name: "Social Media Branding",
      level: 80,
      icon: <Layers className="text-brand-gold" size={20} />,
      tags: ["Instagram", "Content Strategy", "Growth Analytics"],
      color: "from-brand-gold/5 to-warm-yellow/5",
    },
  ];

  return (
    <section id="skills" className="py-24 px-6 relative max-w-7xl mx-auto z-10">
      <div className="flex flex-col items-center text-center mb-16">
        <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-brand-gold mb-3">
          // Expertise
        </h2>
        <h3 className="text-3xl md:text-5xl font-bold font-heading text-brand-black tracking-tight">
          Tools & Capabilities
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skills.map((skill, idx) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="group glass-card p-6 flex flex-col justify-between hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
          >
            {/* Soft backdrop ambient gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />

            <div>
              {/* Header: Icon & Name */}
              <div className="flex justify-between items-center mb-4">
                <div className="p-2.5 bg-cream-100 rounded-xl border border-brand-black/[0.04] group-hover:scale-105 duration-300">
                  {skill.icon}
                </div>
                <span className="text-xs font-mono text-brand-gray font-bold group-hover:text-brand-black duration-300">
                  {skill.level}%
                </span>
              </div>

              {/* Title */}
              <h4 className="text-lg font-bold text-brand-black mb-4 font-heading transition-all duration-300">
                {skill.name}
              </h4>
            </div>

            <div>
              {/* Progress bar */}
              <div className="w-full h-1 bg-brand-black/[0.05] rounded-full overflow-hidden mb-5">
                <motion.div
                  className="h-full bg-brand-gold rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
                />
              </div>

              {/* Sub tags */}
              <div className="flex flex-wrap gap-1.5">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono text-brand-gray bg-cream-100 border border-brand-black/[0.04] rounded-md px-2 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
