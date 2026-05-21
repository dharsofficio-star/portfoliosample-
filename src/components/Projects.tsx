import React from "react";
import { ExternalLink, Database, MessageSquare, Video, PanelsTopLeft, Binary } from "lucide-react";
import { motion } from "framer-motion";

interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
  icon: React.ReactNode;
  visual: React.ReactNode; // abstract css graphic representing project
}

export const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      title: "RAG System for Research QA",
      description: "A retrieval-augmented generation engine processing dense PDF research papers to enable context-aware conversational QA and text citations.",
      tech: ["Python", "LangChain", "OpenAI API", "ChromaDB", "Streamlit"],
      github: "https://github.com",
      demo: "https://demo.com",
      icon: <Database className="text-brand-gold" size={20} />,
      visual: (
        <div className="absolute inset-0 bg-cream-100 overflow-hidden flex items-center justify-center">
          {/* RAG Visual - connection nodes */}
          <div className="w-full h-full relative opacity-60">
            <div className="absolute top-4 left-6 right-6 bottom-4 border border-brand-black/[0.04] rounded-lg bg-white/50 flex flex-col justify-between p-3">
              <div className="flex gap-2 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
                <span className="h-2 w-16 bg-brand-light-gray rounded" />
              </div>
              <div className="h-0.5 w-full bg-gradient-to-r from-brand-charcoal to-brand-gold" />
              <div className="flex justify-between items-center text-[8px] font-mono text-brand-gray">
                <span>query_embed.bin</span>
                <span className="text-brand-gold">200 OK</span>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 border border-dashed border-brand-gold/20 rounded-full animate-pulse-slow" />
          </div>
        </div>
      ),
    },
    {
      title: "AI Chatbot Platform",
      description: "An intelligent client-oriented assistant leveraging fine-tuned LLM models. Supports real-time text stream replies and multi-turn context retention.",
      tech: ["Next.js", "OpenAI SDK", "Tailwind CSS", "Vercel AI SDK"],
      github: "https://github.com",
      demo: "https://demo.com",
      icon: <MessageSquare className="text-brand-gold" size={20} />,
      visual: (
        <div className="absolute inset-0 bg-cream-100 overflow-hidden flex items-center justify-center">
          {/* Chatbot Visual - speech bubbles */}
          <div className="w-full h-full relative opacity-60 p-4 flex flex-col gap-2 justify-end">
            <div className="self-start bg-white border border-brand-black/[0.04] rounded-xl rounded-tl-none px-3 py-1.5 max-w-[80%] shadow-sm">
              <div className="h-1.5 w-24 bg-brand-light-gray rounded" />
            </div>
            <div className="self-end bg-brand-gold/10 border border-brand-gold/20 rounded-xl rounded-tr-none px-3 py-1.5 max-w-[80%]">
              <div className="h-1.5 w-16 bg-brand-gold/30 rounded" />
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Personal Branding Content",
      description: "Cinematic story design and short-form editing style optimized for technology distribution, brand expansion, and audience scaling.",
      tech: ["Premiere Pro", "After Effects", "Canva", "Growth Analytics"],
      github: "https://github.com",
      demo: "https://demo.com",
      icon: <Video className="text-brand-gold" size={20} />,
      visual: (
        <div className="absolute inset-0 bg-cream-100 overflow-hidden flex items-center justify-center">
          {/* Media Visual - video tracks */}
          <div className="w-full h-full relative opacity-60 p-4 flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <span className="text-[9px] font-mono text-brand-gray">Timeline.edit</span>
              <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse" />
            </div>
            <div className="space-y-1.5">
              <div className="h-1 bg-brand-black/[0.05] rounded overflow-hidden">
                <div className="h-full w-2/3 bg-brand-charcoal" />
              </div>
              <div className="h-1 bg-brand-black/[0.05] rounded overflow-hidden">
                <div className="h-full w-4/5 bg-brand-gold" />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Interactive AI Portfolio",
      description: "This modern, fast developer website engineered to feature local storage image cropping, responsive navigation, and custom background canvas grids.",
      tech: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
      github: "https://github.com",
      demo: "https://demo.com",
      icon: <PanelsTopLeft className="text-brand-gold" size={20} />,
      visual: (
        <div className="absolute inset-0 bg-cream-100 overflow-hidden flex items-center justify-center">
          {/* Web Visual - Wireframe layout */}
          <div className="w-full h-full relative opacity-60 p-4 flex flex-col justify-between">
            <div className="flex gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-light-gray" />
              <span className="w-1.5 h-1.5 rounded-full bg-brand-light-gray" />
              <span className="w-1.5 h-1.5 rounded-full bg-brand-light-gray" />
            </div>
            <div className="grid grid-cols-3 gap-2 flex-grow mt-3">
              <div className="col-span-2 border border-brand-black/[0.04] rounded-md bg-white/40" />
              <div className="border border-brand-black/[0.04] rounded-md bg-white/40" />
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "ML Mini Projects",
      description: "A comprehensive codebase showcasing essential machine learning methodologies: data cleaning, regression modelling, classifiers, and clustering.",
      tech: ["Python", "Scikit-Learn", "Jupyter", "Pandas"],
      github: "https://github.com",
      demo: "https://demo.com",
      icon: <Binary className="text-brand-gold" size={20} />,
      visual: (
        <div className="absolute inset-0 bg-cream-100 overflow-hidden flex items-center justify-center">
          {/* ML Graph visual */}
          <div className="w-full h-full relative opacity-60 p-4 flex items-center justify-center">
            <svg viewBox="0 0 100 50" className="w-4/5 text-brand-gold stroke-current fill-none">
              <path d="M 5,45 Q 25,5 45,35 T 85,15" strokeWidth="1" />
              <path d="M 5,45 Q 25,5 45,35 T 85,15" strokeWidth="3" className="opacity-20 blur-[1px]" />
              <circle cx="25" cy="18" r="1.5" className="fill-brand-charcoal stroke-none" />
              <circle cx="45" cy="35" r="1.5" className="fill-brand-charcoal stroke-none" />
              <circle cx="85" cy="15" r="1.5" className="fill-brand-charcoal stroke-none" />
            </svg>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 relative max-w-7xl mx-auto z-10">
      <div className="flex flex-col items-center text-center mb-16">
        <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-brand-gold mb-3">
          // Portfolio
        </h2>
        <h3 className="text-3xl md:text-5xl font-bold font-heading text-brand-black tracking-tight">
          Featured Projects
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="group glass-card overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 relative"
          >
            <div>
              {/* Graphic Header */}
              <div className="relative h-44 w-full bg-cream-100 border-b border-brand-black/[0.04] overflow-hidden">
                {project.visual}
                {/* border overlay */}
                <div className="absolute inset-0 border border-brand-black/[0.04] group-hover:border-brand-gold/20 transition-colors duration-300" />
                
                {/* Float Icon */}
                <div className="absolute bottom-4 left-4 p-2 bg-white/95 border border-brand-black/[0.04] backdrop-blur-md rounded-lg group-hover:scale-105 transition-transform duration-300 shadow-sm">
                  {project.icon}
                </div>
              </div>

              {/* Title & Description */}
              <div className="p-6">
                <h4 className="text-xl font-bold text-brand-black mb-3 font-heading transition-colors duration-300">
                  {project.title}
                </h4>
                <p className="text-sm text-brand-gray font-light leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>
            </div>

            {/* Badges & Actions Footer */}
            <div className="p-6 pt-0 mt-auto">
              {/* Badges */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-mono text-brand-charcoal bg-brand-soft-gray border border-brand-light-gray/40 rounded px-2 py-0.5"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex items-center gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 group/btn flex items-center justify-center gap-1.5 bg-white border border-brand-black/[0.06] hover:border-brand-gold text-brand-gray hover:text-brand-black py-2 rounded-lg text-xs font-semibold tracking-wide transition-all shadow-sm"
                >
                  <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="inline-block">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                  Code
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 group/btn flex items-center justify-center gap-1.5 bg-brand-black hover:bg-brand-charcoal text-white py-2 rounded-lg text-xs font-semibold tracking-wide transition-all shadow-sm"
                >
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
