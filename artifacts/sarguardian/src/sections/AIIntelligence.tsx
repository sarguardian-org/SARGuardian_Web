import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const scoringFactors = [
  {
    num: "01",
    title: "Geomorphology & Terrain",
    detail: "Slope angle, surface curvature, lithology classification, and geological susceptibility indices derived from high-resolution DEM datasets.",
    weight: "High",
    color: "#7C5CFF",
  },
  {
    num: "02",
    title: "Environmental Inputs",
    detail: "Rainfall accumulation thresholds, NDVI vegetation change detection, land surface temperature anomalies, and seasonal moisture indices.",
    weight: "High",
    color: "#8B6EFF",
  },
  {
    num: "03",
    title: "Hydrological & Human Factors",
    detail: "Proximity to drainage networks, road infrastructure vulnerability, urban exposure indices, and historical disaster event log integration.",
    weight: "Medium",
    color: "#4CA5FF",
  },
  {
    num: "04",
    title: "Active Kinematics",
    detail: "Live glacier velocity vectors from InSAR time-series, structural terrain shift rates, and coherence decay patterns indicating subsurface instability.",
    weight: "Critical",
    color: "#38BDF8",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function AIIntelligence() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="architecture" className="py-28 lg:py-36 px-6 border-t border-white/5 bg-[#0E1320]/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="mono text-[11px] text-[#7C5CFF] tracking-[0.15em] uppercase">06 — AI Risk Engine</span>
            </div>
            <h2 className="font-['Space_Grotesk'] text-[clamp(1.8rem,4vw,3rem)] font-semibold text-[#F8FAFC] leading-tight mb-6">
              AI selects which places deserve attention first.
            </h2>
            <p className="text-[15px] text-[#94A3B8] leading-relaxed mb-8">
              Not every anomaly is a hazard. SARGuardian's terrain risk scoring engine synthesizes geospatial, environmental, and kinematic data into a single prioritized queue — so response teams focus precisely where the threat is real.
            </p>

            {/* Priority visualization */}
            <div className="p-5 rounded border border-white/6 bg-[#06070A]">
              <div className="mono text-[10px] text-[#94A3B8] tracking-wider uppercase mb-4">Priority Queue — Active Zones</div>
              {[
                { zone: "Hindu Kush — Sector 7N", score: 94, type: "LND" },
                { zone: "Greenland Ice Sheet — G22", score: 87, type: "GLC" },
                { zone: "Brahmaputra Basin — BN-4", score: 76, type: "FLD" },
                { zone: "Borneo Highland — BH-11", score: 61, type: "WFR" },
              ].map((z, i) => (
                <div key={i} className="flex items-center gap-3 py-2.5 border-b border-white/4 last:border-0">
                  <span className="mono text-[10px] text-[#94A3B8]/60 w-4">{String(i + 1).padStart(2, "0")}</span>
                  <div className="flex-1">
                    <div className="text-[12px] text-[#F8FAFC] font-medium">{z.zone}</div>
                  </div>
                  <span className="mono text-[10px] px-1.5 py-0.5 rounded" style={{
                    color: z.type === "LND" ? "#7C5CFF" : z.type === "GLC" ? "#4CA5FF" : z.type === "FLD" ? "#38BDF8" : "#F97316",
                    backgroundColor: z.type === "LND" ? "#7C5CFF18" : z.type === "GLC" ? "#4CA5FF18" : z.type === "FLD" ? "#38BDF818" : "#F9731618",
                  }}>
                    {z.type}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1 rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${z.score}%`,
                          background: z.score > 85 ? "#EF4444" : z.score > 70 ? "#F97316" : "#EAB308",
                        }}
                      />
                    </div>
                    <span className="mono text-[11px] font-bold text-[#F8FAFC] w-8">{z.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — scoring factors */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-4"
          >
            {scoringFactors.map((f) => (
              <motion.div
                key={f.num}
                variants={itemVariants}
                data-testid={`card-factor-${f.num}`}
                className="p-5 rounded border border-white/6 bg-[#0E1320] hover:border-white/10 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="mono text-[10px] font-bold" style={{ color: f.color }}>{f.num}</span>
                    <h3 className="font-['Space_Grotesk'] font-semibold text-[14px] text-[#F8FAFC]">{f.title}</h3>
                  </div>
                  <span
                    className="mono text-[9px] tracking-widest uppercase px-2 py-0.5 rounded"
                    style={{ color: f.color, backgroundColor: `${f.color}15` }}
                  >
                    {f.weight}
                  </span>
                </div>
                <p className="text-[12px] text-[#94A3B8] leading-relaxed">{f.detail}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
