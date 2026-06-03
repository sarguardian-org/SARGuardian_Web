import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const factors = [
  { label: "Deformation Rate", tag: "Primary Driver", pct: 38, color: "#EF4444" },
  { label: "Recent Rainfall Anomaly", tag: "Secondary Driver", pct: 27, color: "#F97316" },
  { label: "Coherence Loss", tag: "Radar Signal", pct: 18, color: "#EAB308" },
  { label: "Slope Steepness", tag: "Terrain Factor", pct: 12, color: "#7C5CFF" },
  { label: "Vegetation Loss", tag: "Ecological Signal", pct: 5, color: "#10B981" },
];

export default function ExplainableAI() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 lg:py-36 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — SHAP bars */}
          <div>
            <motion.div
              ref={ref}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="mb-10"
            >
              <div className="inline-flex items-center gap-2 mb-5">
                <span className="mono text-[11px] text-[#7C5CFF] tracking-[0.15em] uppercase">07 — Explainable AI</span>
              </div>
              <h2 className="font-['Space_Grotesk'] text-[clamp(1.8rem,4vw,3rem)] font-semibold text-[#F8FAFC] leading-tight mb-4">
                Every risk score comes with a reason.
              </h2>
            </motion.div>

            {/* Example zone card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-6 p-4 rounded border border-[#7C5CFF]/20 bg-[#0E1320]"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="mono text-[10px] text-[#94A3B8]">ZONE / Hindu Kush Sector 7N</span>
                <span className="mono text-[10px] text-red-400">RISK: CRITICAL — 94/100</span>
              </div>
              <div className="mono text-[11px] text-[#94A3B8]/60">Landslide / Composite Score / 2026-06-03T04:18:22Z</div>
            </motion.div>

            {/* Factor bars */}
            <div className="space-y-4">
              {factors.map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  data-testid={`bar-factor-${i}`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] text-[#F8FAFC] font-medium">{f.label}</span>
                      <span
                        className="mono text-[9px] px-1.5 py-0.5 rounded"
                        style={{ color: f.color, backgroundColor: `${f.color}15` }}
                      >
                        {f.tag}
                      </span>
                    </div>
                    <span className="mono text-[13px] font-bold" style={{ color: f.color }}>
                      {f.pct}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: f.color }}
                      initial={{ width: "0%" }}
                      animate={isInView ? { width: `${f.pct}%` } : { width: "0%" }}
                      transition={{ duration: 0.9, delay: 0.3 + i * 0.1, ease: "easeOut" }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Total */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="mt-5 flex justify-between py-3 border-t border-white/8"
            >
              <span className="mono text-[11px] text-[#94A3B8] tracking-wider">COMPOSITE ATTRIBUTION</span>
              <span className="mono text-[11px] text-[#F8FAFC] font-bold">100%</span>
            </motion.div>
          </div>

          {/* Right — XAI explanation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="p-6 rounded border border-[#7C5CFF]/15 bg-[#0E1320] mb-6">
              <div className="mono text-[10px] text-[#7C5CFF] tracking-widest uppercase mb-4">XAI — Explainable AI</div>
              <p className="text-[14px] text-[#94A3B8] leading-relaxed">
                SARGuardian's risk engine doesn't just output a score — it provides a transparent, auditable breakdown of every contributing factor, enabling emergency teams to understand{" "}
                <span className="text-[#F8FAFC]">why a zone is flagged</span> and act with confidence.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  title: "Auditable by Design",
                  body: "Every risk decision is traceable to its source data. Analysts can drill into any factor, inspect the underlying satellite scene, and verify the attribution chain end-to-end.",
                },
                {
                  title: "SHAP-Inspired Attribution",
                  body: "Factor weights follow Shapley value principles — each contribution is computed relative to the model's baseline, ensuring additive and consistent explanations across all zones.",
                },
                {
                  title: "Regulatory Compliance",
                  body: "Full explanation logs are retained for regulatory review. Emergency authorities can document the reasoning behind any alert issued to affected jurisdictions.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="mt-1 w-1 h-1 rounded-full bg-[#7C5CFF] flex-shrink-0" />
                  <div>
                    <div className="font-['Space_Grotesk'] font-semibold text-[14px] text-[#F8FAFC] mb-1">{item.title}</div>
                    <p className="text-[13px] text-[#94A3B8] leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
