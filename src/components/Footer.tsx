import React from "react";
import { ArrowUp } from "lucide-react";

export const Footer: React.FC = () => {
  const handleScrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-brand-black/[0.04] bg-cream-100 py-12 px-6 mt-16 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Side: Name and details */}
        <div className="text-center md:text-left">
          <div className="text-sm font-black font-heading text-brand-black tracking-widest mb-1.5">
            DHARSHAN<span className="text-brand-gold">.</span>
          </div>
          <p className="text-xs text-brand-gray font-light">
            AI & Data Science Student · Content Creator · Student Developer
          </p>
        </div>

        {/* Center: Built Credits */}
        <div className="text-xs text-brand-gray font-light font-mono">
          Designed & Built by <span className="text-brand-gold">DHARSHAN</span>
        </div>

        {/* Right Side: Back to Top */}
        <button
          onClick={handleScrollToTop}
          className="group p-2.5 bg-white border border-brand-black/[0.06] hover:border-brand-gold text-brand-gray hover:text-brand-black rounded-xl transition-all duration-300 hover:shadow-sm flex items-center justify-center cursor-pointer"
          title="Back to Top"
        >
          <ArrowUp size={16} className="group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
