import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background glassmorphism opacity trigger
      setScrolled(window.scrollY > 20);

      // Scroll Spy logic
      const sections = navLinks.map((link) => {
        const el = document.querySelector(link.href);
        if (!el) return { id: link.name.toLowerCase(), top: 0, bottom: 0 };
        const rect = el.getBoundingClientRect();
        return {
          id: link.href.substring(1),
          top: rect.top + window.scrollY - 120,
          bottom: rect.bottom + window.scrollY - 120,
        };
      });

      const scrollPos = window.scrollY;
      const current = sections.find(
        (sec) => scrollPos >= sec.top && scrollPos < sec.bottom
      );

      if (current) {
        setActiveSection(current.id);
      } else if (scrollPos < 100) {
        setActiveSection("home");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled 
          ? "bg-cream-50/80 border-b border-brand-black/[0.04] backdrop-blur-md py-4" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleClick(e, "#home")}
          className="text-xl font-black font-heading tracking-widest text-brand-black flex items-center gap-1.5 select-none"
        >
          DHARSHAN<span className="text-brand-gold">.</span>
        </a>
 
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className={`text-sm font-medium tracking-wide transition-all duration-300 relative py-1 hover:text-brand-black ${
                activeSection === link.href.substring(1)
                  ? "text-brand-black font-semibold"
                  : "text-brand-gray"
              }`}
            >
              {link.name}
              {activeSection === link.href.substring(1) && (
                <motion.span
                  layoutId="activeNavLine"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-gold"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
 
          {/* Resume CTA */}
          <a
            href="#contact"
            onClick={(e) => handleClick(e, "#contact")}
            className="group flex items-center gap-1 bg-brand-black hover:bg-brand-charcoal text-white px-4 py-1.5 rounded-lg text-sm transition-all duration-300 shadow-sm hover:shadow font-semibold"
          >
            Hire Me <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </nav>
 
        {/* Hamburger Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-brand-gray hover:text-brand-black transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
 
      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-brand-black/[0.04] bg-cream-50/95 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  className={`text-base font-medium tracking-wide transition-colors ${
                    activeSection === link.href.substring(1)
                      ? "text-brand-gold font-semibold"
                      : "text-brand-gray hover:text-brand-black"
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleClick(e, "#contact")}
                className="w-full text-center bg-brand-black hover:bg-brand-charcoal text-white py-3 rounded-xl text-sm font-semibold transition-shadow duration-300"
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
