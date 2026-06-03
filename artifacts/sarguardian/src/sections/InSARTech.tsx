import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const pipeline = [
  { id: "01", label: "Orbit Correction", detail: "Satellite trajectory alignment and precise ephemeris correction for sub-meter positional accuracy." },
  { id: "02", label: "Co-registration", detail: "Image pair alignment to sub-pixel accuracy using cross-correlation and polynomial warping." },
  { id: "03", label: "Interferogram Generation", detail: "Phase difference map computed from complex SAR pair — raw displacement signal extraction." },
  { id: "04", label: "Coherence Calculation", detail: "Signal quality check measuring phase stability between passes — low coherence flags vegetation or water interference." },
  { id: "05", label: "Phase Unwrapping", detail: "Extraction of continuous displacement field from wrapped 2π phase values using network flow algorithms." },
  { id: "06", label: "Displacement Mapping", detail: "Final millimeter-level surface deformation output — geocoded and ingested into the risk engine." },
];

export default function InSARTech() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 lg:py-36 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="mono text-[11px] text-[#7C5CFF] tracking-[0.15em] uppercase">09 — InSAR Technology</span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-[clamp(1.8rem,4vw,3rem)] font-semibold text-[#F8FAFC] leading-tight mb-4">
            Detect ground movement
            <br />
            <span className="text-gradient-violet">the eye cannot see.</span>
          </h2>
          <p className="text-[15px] text-[#94A3B8] max-w-2xl leading-relaxed">
            By comparing phase differences between two radar satellite passes over the same terrain, InSAR reveals surface displacement at millimeter precision — invisible to the naked eye, but critical for early hazard detection.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Pipeline steps */}
          <div className="lg:col-span-2">
            <div className="space-y-3">
              {pipeline.map((step, i) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                  data-testid={`step-insar-${step.id}`}
                  className="group flex gap-5 p-4 rounded border border-white/6 bg-[#0E1320] hover:border-[#7C5CFF]/20 transition-all duration-300"
                >
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <div
                      className="w-8 h-8 rounded border flex items-center justify-center"
                      style={{ borderColor: "rgba(124,92,255,0.3)", backgroundColor: "rgba(124,92,255,0.1)" }}
                    >
                      <span className="mono text-[10px] font-bold text-[#7C5CFF]">{step.id}</span>
                    </div>
                    {i < pipeline.length - 1 && (
                      <div className="w-px flex-1 mt-2 bg-[#7C5CFF]/15" />
                    )}
                  </div>
                  <div className="pb-3">
                    <div className="font-['Space_Grotesk'] font-semibold text-[14px] text-[#F8FAFC] mb-1.5">{step.label}</div>
                    <p className="text-[12px] text-[#94A3B8] leading-relaxed">{step.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4"
          >
            <div className="p-5 rounded border border-[#7C5CFF]/20 bg-[#0E1320]">
              <div className="mono text-[10px] text-[#7C5CFF] tracking-widest uppercase mb-3">Output Precision</div>
              <div className="font-['Space_Grotesk'] font-bold text-[36px] text-gradient-violet leading-none mb-1">±2mm</div>
              <div className="text-[12px] text-[#94A3B8]">Line-of-sight displacement accuracy</div>
            </div>

            <div className="p-5 rounded border border-white/6 bg-[#0E1320]">
              <div className="mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-4">Temporal Stack</div>
              <div className="space-y-2">
                {["T0 — Reference acquisition", "T1 — Secondary acquisition", "ΔΦ — Phase difference", "D — Displacement field"].map((item, j) => (
                  <div key={j} className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-[#7C5CFF]/60" />
                    <span className="mono text-[10px] text-[#94A3B8]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded border border-white/6 bg-[#0E1320]">
              <div className="mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-3">Processing Time</div>
              <div className="font-['Space_Grotesk'] font-bold text-[28px] text-[#4CA5FF] leading-none mb-1">~45min</div>
              <div className="text-[12px] text-[#94A3B8]">Scene to displacement product</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
