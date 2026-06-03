import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#06070A]/95 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 relative">
            <svg viewBox="0 0 28 28" fill="none" className="w-full h-full">
              <circle cx="14" cy="14" r="13" stroke="#7C5CFF" strokeWidth="1.5" />
              <circle cx="14" cy="14" r="4" fill="#7C5CFF" opacity="0.8" />
              <ellipse cx="14" cy="14" rx="13" ry="5" stroke="#4CA5FF" strokeWidth="1" opacity="0.5" />
              <ellipse cx="14" cy="14" rx="5" ry="13" stroke="#4CA5FF" strokeWidth="1" opacity="0.3" />
            </svg>
          </div>
          <span className="font-['Space_Grotesk'] font-semibold text-[15px] tracking-wide text-[#F8FAFC]">
            SARGuardian
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Platform", "Technology", "Architecture", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[13px] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors duration-200 font-medium tracking-wide"
            >
              {item}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:flex items-center gap-2 text-[13px] font-medium px-4 py-2 rounded border border-[#7C5CFF]/40 text-[#7C5CFF] hover:bg-[#7C5CFF]/10 hover:border-[#7C5CFF]/70 transition-all duration-200"
        >
          Request Access
        </a>
      </div>
    </motion.nav>
  );
}
