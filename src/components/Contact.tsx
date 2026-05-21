import React, { useState } from "react";
import { Send, Check, Loader2, Mail } from "lucide-react";
import { motion } from "framer-motion";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const socialLinks = [
    {
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
      href: "https://instagram.com",
      label: "Instagram",
      glow: "hover:text-white hover:border-brand-black hover:bg-brand-black",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
      href: "https://linkedin.com",
      label: "LinkedIn",
      glow: "hover:text-white hover:border-brand-black hover:bg-brand-black",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </svg>
      ),
      href: "https://github.com",
      label: "GitHub",
      glow: "hover:text-white hover:border-brand-black hover:bg-brand-black",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
        </svg>
      ),
      href: "https://youtube.com",
      label: "YouTube",
      glow: "hover:text-white hover:border-brand-black hover:bg-brand-black",
    },
    {
      icon: <Mail size={20} />,
      href: "mailto:dharshan@example.com",
      label: "Email",
      glow: "hover:text-white hover:border-brand-black hover:bg-brand-black",
    },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("sending");
    
    // Simulate API request delay
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      
      // Reset form status after timeout
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6 relative max-w-7xl mx-auto z-10">
      <div className="flex flex-col items-center text-center mb-16">
        <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-brand-gold mb-3">
          // Contact
        </h2>
        <h3 className="text-3xl md:text-5xl font-bold font-heading text-brand-black tracking-tight">
          Get In Touch
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Social Media links & info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 space-y-8"
        >
          <div className="glass-card p-8">
            <h4 className="text-2xl font-bold font-heading text-brand-black mb-4">
              Let's connect & collaborate.
            </h4>
            <p className="text-brand-gray font-light leading-relaxed mb-8">
              Whether you want to discuss machine learning basics, content collaborations, web projects, or just connect to share thoughts, feel free to drop a message or reach out via socials.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3.5 text-brand-charcoal">
                <span className="p-2.5 bg-cream-100 rounded-lg border border-brand-black/[0.04] text-brand-gold">
                  <Mail size={16} />
                </span>
                <div>
                  <div className="text-[10px] text-brand-gray font-mono">DIRECT EMAIL</div>
                  <a href="mailto:dharshan@example.com" className="text-sm font-medium hover:text-brand-gold transition-colors">
                    dharshan@example.com
                  </a>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="mt-8 pt-8 border-t border-brand-black/[0.06]">
              <div className="text-xs font-mono text-brand-gray mb-4 uppercase tracking-wider">Social Channels</div>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 rounded-xl bg-cream-100 border border-brand-black/[0.04] text-brand-gray flex items-center justify-center transition-all duration-300 ${social.glow} hover:scale-105 hover:-translate-y-0.5 shadow-sm`}
                    title={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Modern Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-xs font-mono text-brand-gray">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g. John Doe"
                  className="form-input"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-mono text-brand-gray">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g. john@example.com"
                  className="form-input"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-xs font-mono text-brand-gray">
                MESSAGE DETAILS
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={5}
                placeholder="Write your project details or inquiries..."
                className="form-input resize-none"
              />
            </div>

            {/* submit button */}
            <button
              type="submit"
              disabled={status === "sending" || status === "success"}
              className={`w-full py-3.5 rounded-xl font-semibold tracking-wide flex items-center justify-center gap-2 transition-all duration-300 border cursor-pointer select-none ${
                status === "success"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-700 shadow-sm"
                  : status === "sending"
                  ? "bg-brand-soft-gray border border-brand-light-gray/40 text-brand-gray cursor-not-allowed"
                  : "bg-brand-black hover:bg-brand-charcoal text-white hover:shadow-md border-transparent"
              }`}
            >
              {status === "sending" && (
                <>
                  <Loader2 size={16} className="animate-spin text-brand-gold" />
                  Sending Message...
                </>
              )}
              {status === "success" && (
                <>
                  <Check size={16} className="text-emerald-600 animate-scale" />
                  Message Transmitted!
                </>
              )}
              {status === "idle" && (
                <>
                  <Send size={15} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
