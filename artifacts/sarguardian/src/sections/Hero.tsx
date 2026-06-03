import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="platform"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16"
    >
      {/* Grid background */}
      <div className="absolute inset-0 hero-grid opacity-60" />

      {/* Animated scan line */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="scan-line" />
      </div>

      {/* Radial gradient fade */}
      <div className="absolute inset-0 bg-radial-[ellipse_at_center] from-transparent via-transparent to-[#06070A] pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(124,92,255,0.04) 0%, transparent 70%)",
        }}
      />

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-32 h-32 pointer-events-none">
        <svg viewBox="0 0 128 128" className="w-full h-full opacity-20">
          <path d="M0 0 L60 0 L60 1 L1 1 L1 60 L0 60 Z" fill="#7C5CFF" />
        </svg>
      </div>
      <div className="absolute top-0 right-0 w-32 h-32 pointer-events-none rotate-90">
        <svg viewBox="0 0 128 128" className="w-full h-full opacity-20">
          <path d="M0 0 L60 0 L60 1 L1 1 L1 60 L0 60 Z" fill="#7C5CFF" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-[#7C5CFF]/30 bg-[#7C5CFF]/5 mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#7C5CFF] animate-pulse" />
          <span className="mono text-[11px] text-[#7C5CFF] tracking-[0.15em] uppercase font-medium">
            Live — Earth Observation System
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="overflow-hidden"
        >
          <h1 className="font-['Space_Grotesk'] text-[clamp(2.5rem,7vw,5.5rem)] font-semibold leading-[1.05] tracking-tight text-[#F8FAFC] mb-3">
            From Space,
            <br />
            <span className="text-gradient-violet">Before Disaster Strikes</span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-[clamp(1rem,2.5vw,1.2rem)] text-[#94A3B8] font-light tracking-wide mb-3 max-w-2xl mx-auto"
        >
          AI-Powered Multi-Hazard Earth Intelligence System
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="text-[15px] text-[#94A3B8]/70 mb-12 max-w-xl mx-auto leading-relaxed"
        >
          Combining satellite radar interferometry, multi-sensor fusion, and explainable AI
          to detect landslides, glacier collapse, floods, and wildfires — hours before impact.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#platform"
            data-testid="button-explore-platform"
            className="flex items-center gap-2 px-7 py-3.5 rounded bg-[#7C5CFF] hover:bg-[#8d71ff] text-white font-['Space_Grotesk'] font-semibold text-[14px] tracking-wide transition-all duration-200 glow-violet"
          >
            Explore Platform
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a
            href="#technology"
            data-testid="button-view-architecture"
            className="flex items-center gap-2 px-7 py-3.5 rounded border border-white/10 text-[#F8FAFC]/80 hover:border-white/20 hover:text-[#F8FAFC] font-['Space_Grotesk'] font-medium text-[14px] tracking-wide transition-all duration-200"
          >
            View Architecture
          </a>
        </motion.div>

        {/* Status bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12"
        >
          {[
            { label: "Sentinel-1 SAR", status: "Active" },
            { label: "InSAR Processing", status: "Online" },
            { label: "Multi-Sensor Fusion", status: "Running" },
            { label: "Alert Engine", status: "Standby" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="mono text-[11px] text-[#94A3B8] tracking-wider uppercase">
                {item.label}
              </span>
              <span className="mono text-[11px] text-emerald-400/80 tracking-wider">
                — {item.status}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#06070A] to-transparent pointer-events-none" />
    </section>
  );
}
