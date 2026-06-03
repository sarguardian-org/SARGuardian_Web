import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const loop = [
  { id: "01", label: "New Satellite Scene Detected", sub: "Automated trigger on new ESA scene availability", color: "#7C5CFF" },
  { id: "02", label: "Automated Data Download", sub: "Parallel ingestion from Copernicus Hub API", color: "#8B70FF" },
  { id: "03", label: "Distributed Processing Queue", sub: "Cloud-native worker allocation for scene pair", color: "#6B90FF" },
  { id: "04", label: "InSAR & Optical Analysis", sub: "Phase interferometry + Sentinel-2 change detection", color: "#4CA5FF" },
  { id: "05", label: "Multi-Sensor Fusion & Scoring", sub: "Composite risk matrix with SHAP attribution", color: "#38BDF8" },
  { id: "06", label: "Dashboard Update & Alerts", sub: "Live map refresh + verified emergency broadcast", color: "#10B981" },
];

export default function Architecture() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 lg:py-36 px-6 border-t border-white/5 bg-[#0E1320]/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="mono text-[11px] text-[#7C5CFF] tracking-[0.15em] uppercase">12 — Architecture</span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-[clamp(1.8rem,4vw,3rem)] font-semibold text-[#F8FAFC] leading-tight mb-4">
            Zero Manual Intervention Required —
            <br />
            <span className="text-gradient-violet">From Orbit to Alert.</span>
          </h2>
          <p className="text-[15px] text-[#94A3B8] max-w-xl mx-auto leading-relaxed">
            The Continuous Automation Loop — a fully autonomous pipeline operating around the clock with no operator required between satellite acquisition and verified alert dispatch.
          </p>
        </motion.div>

        {/* Loop diagram */}
        <div className="relative max-w-4xl mx-auto">
          {/* Desktop: circular-ish loop */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {loop.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.12 }}
                data-testid={`step-arch-${step.id}`}
                className="relative group"
              >
                <div
                  className="p-5 rounded border transition-all duration-300 h-full"
                  style={{
                    borderColor: `${step.color}20`,
                    backgroundColor: `${step.color}06`,
                  }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div
                      className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${step.color}20`, border: `1px solid ${step.color}40` }}
                    >
                      <span className="mono text-[9px] font-bold" style={{ color: step.color }}>{step.id}</span>
                    </div>
                    {i < loop.length - 1 ? (
                      <div className="hidden md:flex items-center text-[#94A3B8]/20">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    ) : (
                      <div className="hidden md:flex items-center text-[#10B981]/40">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M8 3v4l4-4-4-4v4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" transform="rotate(90 8 8)" />
                        </svg>
                      </div>
                    )}
                  </div>

                  <div className="font-['Space_Grotesk'] font-semibold text-[13px] mb-1.5" style={{ color: step.color }}>
                    {step.label}
                  </div>
                  <p className="text-[11px] text-[#94A3B8] leading-relaxed">{step.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Loop indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-8 flex items-center justify-center gap-3"
          >
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#7C5CFF]/30" />
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#7C5CFF]/20 bg-[#7C5CFF]/5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#7C5CFF] animate-pulse" />
              <span className="mono text-[10px] text-[#7C5CFF] tracking-widest uppercase">Continuous Loop — 24/7</span>
            </div>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#7C5CFF]/30" />
          </motion.div>
        </div>

        {/* Tech stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 p-6 rounded border border-white/6 bg-[#0E1320]"
        >
          <div className="mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-5">Infrastructure Stack</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { layer: "Data Ingestion", tech: "Copernicus Hub API, ESA SciHub, CHIRPS" },
              { layer: "Processing Engine", tech: "SNAP, GAMMA SAR, ISCE2, Dask distributed" },
              { layer: "ML / AI Layer", tech: "PyTorch, SHAP, scikit-learn, XGBoost" },
              { layer: "Distribution", tech: "PostGIS, GeoServer, REST API, WebSocket" },
            ].map((item) => (
              <div key={item.layer}>
                <div className="mono text-[9px] text-[#7C5CFF] tracking-widest uppercase mb-1.5">{item.layer}</div>
                <div className="text-[11px] text-[#94A3B8] leading-relaxed">{item.tech}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
