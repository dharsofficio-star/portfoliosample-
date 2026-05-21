import React from "react";
import { GraduationCap, Video, Users, Award, Calendar } from "lucide-react";
import { motion } from "framer-motion";

interface TimelineEvent {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  tags: string[];
}

export const Experience: React.FC = () => {
  const timeline: TimelineEvent[] = [
    {
      year: "2023 - Present",
      title: "B.Tech AI & Data Science Major",
      subtitle: "Academic Institution",
      description: "Developing robust computational skills spanning Python architectures, predictive machine learning systems, database structures, and mathematical algorithms.",
      icon: <GraduationCap className="text-brand-gold" size={18} />,
      tags: ["Deep Learning", "Algorithms", "Linear Algebra", "Databases"],
    },
    {
      year: "2024 - Present",
      title: "Tech Content Creator Journey",
      subtitle: "DHARSHAN Media",
      description: "Writing scripts and editing high-engagement technical video tutorials to explain complex developer topics, AI breakthroughs, and quantitative engineering concepts.",
      icon: <Video className="text-brand-gold" size={18} />,
      tags: ["Storytelling", "Video Editing", "Content SEO", "Branding"],
    },
    {
      year: "2025 - Present",
      title: "Web Projects & Learning",
      subtitle: "Self-driven Projects",
      description: "Building modern front-end designs, experimenting with APIs, and learning web application development using React and Tailwind.",
      icon: <Users className="text-brand-gold" size={18} />,
      tags: ["React", "API Integration", "Tailwind CSS", "Vite"],
    },
    {
      year: "2023 - 2024",
      title: "Certifications & Workshops",
      subtitle: "Continuous Learning",
      description: "Completed training certificates covering Machine Learning foundations, neural network layers, deep learning configurations, and web layouts.",
      icon: <Award className="text-brand-gold" size={18} />,
      tags: ["Machine Learning", "Neural Nets", "Design Basics", "Hackathons"],
    },
  ];

  return (
    <section id="experience" className="py-24 px-6 relative max-w-4xl mx-auto z-10">
      <div className="flex flex-col items-center text-center mb-16">
        <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-brand-gold mb-3">
          // Path
        </h2>
        <h3 className="text-3xl md:text-5xl font-bold font-heading text-brand-black tracking-tight">
          Timeline & Education
        </h3>
      </div>

      <div className="relative">
        {/* Glow vertical line center/left depending on layout */}
        <div className="absolute left-6 top-2 bottom-2 w-0.5 timeline-line rounded" />

        <div className="space-y-12">
          {timeline.map((event, idx) => (
            <div key={idx} className="relative pl-14 md:pl-16">
              {/* Floating icon bullet on the timeline */}
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, delay: idx * 0.1 }}
                className="absolute left-3 -translate-x-1/2 top-1.5 w-7 h-7 rounded-full bg-white border-2 border-brand-gold flex items-center justify-center shadow-sm z-10"
              >
                {event.icon}
              </motion.div>

              {/* Event card details */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="group glass-card p-6 transition-all duration-300"
              >
                {/* Year tag & header */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-brand-charcoal px-2.5 py-0.5 rounded-full bg-brand-soft-gray border border-brand-light-gray/40">
                    <Calendar size={10} />
                    {event.year}
                  </span>
                  <span className="text-xs text-brand-gray font-medium font-mono">
                    {event.subtitle}
                  </span>
                </div>

                {/* Title */}
                <h4 className="text-lg md:text-xl font-bold text-brand-black mb-2 font-heading transition-colors duration-300">
                  {event.title}
                </h4>

                {/* Description */}
                <p className="text-sm text-brand-gray font-light leading-relaxed mb-4">
                  {event.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {event.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-mono text-brand-gray bg-cream-100 border border-brand-black/[0.04] rounded px-1.5 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
