import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const comparisons = [
  {
    traditional: "Manual field tracking with irregular intervals",
    sarguardian: "Automated continuous orbital monitoring — every pass",
  },
  {
    traditional: "Delayed, retrospective data — days to weeks",
    sarguardian: "Real-time predictive insights — sub-hour latency",
  },
  {
    traditional: "Limited local jurisdiction and scope",
    sarguardian: "Scalable global coverage across all hazard zones",
  },
  {
    traditional: "Isolated, single-sensor views — optical only",
    sarguardian: "Intelligent multi-sensor fusion — radar, optical, thermal, DEM",
  },
  {
    traditional: "Black-box output — no reasoning provided",
    sarguardian: "Fully explainable risk scores with SHAP attribution",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const itemVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
};

export default function WhyDifferent() {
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
            <span className="mono text-[11px] text-[#7C5CFF] tracking-[0.15em] uppercase">05 — Differentiation</span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-[clamp(1.8rem,4vw,3rem)] font-semibold text-[#F8FAFC] leading-tight">
            Shifting from Reactive Monitoring
            <br />
            <span className="text-gradient-violet">to Predictive Intelligence</span>
          </h2>
        </motion.div>

        {/* Column headers */}
        <div className="grid grid-cols-2 mb-3 gap-4">
          <div className="px-5 py-3 rounded-t border border-red-500/10 bg-red-500/5">
            <span className="mono text-[11px] text-red-400/80 tracking-[0.15em] uppercase font-semibold">
              Traditional Monitoring
            </span>
          </div>
          <div className="px-5 py-3 rounded-t border border-[#7C5CFF]/20 bg-[#7C5CFF]/5">
            <span className="mono text-[11px] text-[#7C5CFF] tracking-[0.15em] uppercase font-semibold">
              SARGuardian Platform
            </span>
          </div>
        </div>

        {/* Comparison rows */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-1"
        >
          {comparisons.map((row, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              data-testid={`row-comparison-${i}`}
              className="grid grid-cols-2 gap-4"
            >
              {/* Traditional */}
              <div className="flex items-start gap-3 px-5 py-4 border border-white/4 bg-white/[0.01] hover:bg-white/[0.02] transition-colors">
                <span className="mt-1 flex-shrink-0 text-red-500/60">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </span>
                <span className="text-[13px] text-[#94A3B8] leading-relaxed">{row.traditional}</span>
              </div>

              {/* SARGuardian */}
              <div className="flex items-start gap-3 px-5 py-4 border border-[#7C5CFF]/10 bg-[#7C5CFF]/[0.03] hover:bg-[#7C5CFF]/[0.06] transition-colors">
                <span className="mt-1 flex-shrink-0 text-[#7C5CFF]">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7l3.5 3.5L12 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-[13px] text-[#F8FAFC] leading-relaxed">{row.sarguardian}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
