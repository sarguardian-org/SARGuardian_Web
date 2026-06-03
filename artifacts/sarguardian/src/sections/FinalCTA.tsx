import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function FinalCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <>
      {/* CTA Section */}
      <section id="contact" className="py-28 lg:py-40 px-6 border-t border-white/5 relative overflow-hidden">
        {/* Background grid */}
        <div className="absolute inset-0 hero-grid opacity-30" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(124,92,255,0.07) 0%, transparent 70%)" }}
        />

        {/* Scan line */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="scan-line" style={{ animationDuration: "6s" }} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 mb-8">
              <span className="mono text-[11px] text-[#7C5CFF] tracking-[0.15em] uppercase">15 — Ready?</span>
            </div>

            <h2 className="font-['Space_Grotesk'] text-[clamp(2rem,5vw,4rem)] font-semibold text-[#F8FAFC] leading-tight mb-6">
              Ready to Monitor the Earth
              <br />
              <span className="text-gradient-violet">in Real Time?</span>
            </h2>

            <p className="text-[16px] text-[#94A3B8] leading-relaxed mb-12 max-w-xl mx-auto">
              SARGuardian is available to emergency management organizations, government agencies, research institutions, and critical infrastructure operators. Request access to begin your evaluation.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <a
                href="mailto:contact@sarguardian.earth"
                data-testid="button-request-access"
                className="flex items-center gap-2 px-8 py-4 rounded bg-[#7C5CFF] hover:bg-[#8d71ff] text-white font-['Space_Grotesk'] font-semibold text-[15px] tracking-wide transition-all duration-200 glow-violet"
              >
                Request Access
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="#technology"
                data-testid="button-explore-architecture"
                className="flex items-center gap-2 px-8 py-4 rounded border border-white/10 text-[#F8FAFC]/80 hover:border-white/20 hover:text-[#F8FAFC] font-['Space_Grotesk'] font-medium text-[15px] tracking-wide transition-all duration-200"
              >
                Explore Architecture
              </a>
            </div>

            {/* Roadmap teaser */}
            <div className="p-6 rounded border border-white/6 bg-[#0E1320] text-left mb-0">
              <div className="mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-4">Future Roadmap</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { phase: "2025 Q4", milestone: "Real-time seismic correlation layer" },
                  { phase: "2026 Q2", milestone: "NISAR L-band InSAR integration" },
                  { phase: "2026 Q4", milestone: "Autonomous UAV verification dispatch" },
                ].map((item) => (
                  <div key={item.phase} className="flex gap-3">
                    <div className="mt-1 w-1 h-1 rounded-full bg-[#7C5CFF] flex-shrink-0" />
                    <div>
                      <div className="mono text-[10px] text-[#7C5CFF] mb-1">{item.phase}</div>
                      <div className="text-[13px] text-[#94A3B8]">{item.milestone}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#06070A] to-transparent pointer-events-none" />
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 py-12 bg-[#06070A]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-6 h-6">
                  <svg viewBox="0 0 28 28" fill="none" className="w-full h-full">
                    <circle cx="14" cy="14" r="13" stroke="#7C5CFF" strokeWidth="1.5" />
                    <circle cx="14" cy="14" r="4" fill="#7C5CFF" opacity="0.8" />
                    <ellipse cx="14" cy="14" rx="13" ry="5" stroke="#4CA5FF" strokeWidth="1" opacity="0.5" />
                    <ellipse cx="14" cy="14" rx="5" ry="13" stroke="#4CA5FF" strokeWidth="1" opacity="0.3" />
                  </svg>
                </div>
                <span className="font-['Space_Grotesk'] font-semibold text-[14px] text-[#F8FAFC]">SARGuardian</span>
              </div>
              <p className="text-[12px] text-[#94A3B8] leading-relaxed">
                From Space, Before Disaster Strikes.
              </p>
            </div>

            {/* Platform */}
            <div>
              <div className="mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-3">Platform</div>
              <div className="space-y-2">
                {["Multi-Hazard Monitoring", "InSAR Processing", "AI Risk Engine", "Alert System", "Dashboard"].map((item) => (
                  <div key={item} className="text-[12px] text-[#94A3B8]/70 hover:text-[#94A3B8] transition-colors cursor-pointer">{item}</div>
                ))}
              </div>
            </div>

            {/* Technology */}
            <div>
              <div className="mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-3">Technology</div>
              <div className="space-y-2">
                {["Sentinel-1 SAR", "InSAR Interferometry", "Sentinel-2 Optical", "Multi-Sensor Fusion", "Explainable AI"].map((item) => (
                  <div key={item} className="text-[12px] text-[#94A3B8]/70 hover:text-[#94A3B8] transition-colors cursor-pointer">{item}</div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <div className="mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-3">Contact</div>
              <div className="space-y-2">
                <div className="text-[12px] text-[#94A3B8]/70">contact@sarguardian.earth</div>
                <div className="text-[12px] text-[#94A3B8]/70">For emergency deployments:</div>
                <div className="text-[12px] text-[#7C5CFF]">ops@sarguardian.earth</div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="mono text-[10px] text-[#94A3B8]/50 tracking-wider">
              SARGuardian — AI-Powered Earth Intelligence System
            </div>
            <div className="mono text-[10px] text-[#94A3B8]/40 tracking-wider">
              Powered by Copernicus / ESA / EUMETSAT Data
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
