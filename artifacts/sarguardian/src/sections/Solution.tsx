import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const pipeline = [
  { id: "01", label: "Satellite Orbit", sub: "Sentinel-1 SAR pass", color: "#7C5CFF" },
  { id: "02", label: "Data Download", sub: "Automated ingestion", color: "#8B6EFF" },
  { id: "03", label: "Processing Queue", sub: "Distributed compute", color: "#9B82FF" },
  { id: "04", label: "InSAR Analysis", sub: "Phase interferometry", color: "#4CA5FF" },
  { id: "05", label: "Optical Analysis", sub: "Sentinel-2 fusion", color: "#38BDF8" },
  { id: "06", label: "Risk Scoring", sub: "AI hazard matrix", color: "#06B6D4" },
  { id: "07", label: "Alert Broadcast", sub: "Emergency dispatch", color: "#10B981" },
];

export default function Solution() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="technology" className="py-28 lg:py-36 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="mono text-[11px] text-[#7C5CFF] tracking-[0.15em] uppercase">03 — Solution</span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-[clamp(1.8rem,4vw,3rem)] font-semibold text-[#F8FAFC] leading-tight mb-4">
            One platform for multi-hazard early warning.
          </h2>
          <p className="text-[15px] text-[#94A3B8] max-w-xl mx-auto leading-relaxed">
            A continuous, end-to-end operational pipeline — from orbit down to local emergency response — with no gap between detection and action.
          </p>
        </motion.div>

        {/* Pipeline */}
        <div className="relative">
          {/* Desktop: horizontal */}
          <div className="hidden lg:flex items-center justify-between gap-0 relative">
            {/* Connecting line */}
            <div className="absolute top-10 left-[3%] right-[3%] h-px bg-white/5" />
            <motion.div
              className="absolute top-10 left-[3%] h-px bg-gradient-to-r from-[#7C5CFF] via-[#4CA5FF] to-[#10B981]"
              initial={{ width: "0%" }}
              animate={isInView ? { width: "94%" } : { width: "0%" }}
              transition={{ duration: 1.5, delay: 0.3, ease: "easeInOut" }}
            />

            {pipeline.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
                data-testid={`step-pipeline-${step.id}`}
                className="flex flex-col items-center gap-3 flex-1 px-2"
              >
                {/* Node */}
                <div
                  className="relative w-5 h-5 rounded-full border-2 z-10 flex items-center justify-center"
                  style={{ borderColor: step.color, backgroundColor: `${step.color}20` }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: step.color }}
                  />
                  {/* Glow */}
                  <div
                    className="absolute inset-0 rounded-full animate-pulse"
                    style={{ boxShadow: `0 0 12px ${step.color}60` }}
                  />
                </div>

                {/* Label block */}
                <div className="text-center mt-3 px-1 py-3 rounded border border-white/6 bg-[#0E1320] w-full">
                  <div className="mono text-[9px] tracking-widest mb-1" style={{ color: step.color }}>
                    {step.id}
                  </div>
                  <div className="font-['Space_Grotesk'] text-[12px] font-semibold text-[#F8FAFC] leading-tight mb-1">
                    {step.label}
                  </div>
                  <div className="text-[10px] text-[#94A3B8]">{step.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile: vertical */}
          <div className="lg:hidden relative pl-8">
            <div className="absolute left-2.5 top-2 bottom-2 w-px bg-white/5" />
            <motion.div
              className="absolute left-2.5 top-2 w-px bg-gradient-to-b from-[#7C5CFF] to-[#10B981]"
              initial={{ height: "0%" }}
              animate={isInView ? { height: "100%" } : { height: "0%" }}
              transition={{ duration: 1.5, delay: 0.3 }}
            />

            <div className="space-y-4">
              {pipeline.map((step, i) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div
                    className="absolute left-1 w-3 h-3 rounded-full border-2 flex-shrink-0"
                    style={{ borderColor: step.color, backgroundColor: `${step.color}30` }}
                  />
                  <div className="p-4 rounded border border-white/6 bg-[#0E1320] w-full">
                    <div className="flex items-center gap-3">
                      <span className="mono text-[10px]" style={{ color: step.color }}>{step.id}</span>
                      <span className="font-['Space_Grotesk'] font-semibold text-[14px] text-[#F8FAFC]">{step.label}</span>
                    </div>
                    <p className="text-[12px] text-[#94A3B8] mt-1">{step.sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {[
            { val: "Automated", label: "Zero manual processing steps in the pipeline" },
            { val: "< 2hrs", label: "From satellite pass to verified alert dispatch" },
            { val: "24 / 7", label: "Continuous monitoring across all hazard zones" },
          ].map((stat) => (
            <div key={stat.val} className="p-5 rounded border border-white/6 bg-[#0E1320] text-center">
              <div className="font-['Space_Grotesk'] font-bold text-[22px] text-gradient-violet mb-1">
                {stat.val}
              </div>
              <div className="text-[12px] text-[#94A3B8]">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
