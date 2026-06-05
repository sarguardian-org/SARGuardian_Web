import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";

const hazards = [
  {
    id: "LND",
    name: "Landslides",
    color: "#7C5CFF",
    signals: ["Ground deformation", "Slope shifting", "Soil moisture variation", "DEM comparison"],
    description: "InSAR millimeter-scale displacement detects slope instability weeks before visible failure. Combined with rainfall anomalies and terrain morphology for compound risk scoring.",
    precision: "±2mm",
    coverage: "Global",
  },
  {
    id: "GLC",
    name: "Glacier Instability",
    color: "#4CA5FF",
    signals: ["Ice velocity tracking", "Structural fracturing", "Sub-glacial outburst", "Ice mass loss"],
    description: "SAR backscatter variation and coherence loss reveal fracturing ice structures and accelerating flow regimes before surface collapse events propagate downslope.",
    precision: "±5mm",
    coverage: "Polar + alpine",
  },
  {
    id: "FLD",
    name: "Floods",
    color: "#38BDF8",
    signals: ["Water extent mapping", "River basin overflow", "Surface water anomaly", "Runoff modeling"],
    description: "Sentinel-1 backscatter changes identify water surface extent within 6 hours of inundation. Temporal stacking provides flood progression mapping for evacuation routing.",
    precision: "10m resolution",
    coverage: "River basins",
  },
  {
    id: "WFR",
    name: "Wildfires",
    color: "#F97316",
    signals: ["Thermal anomaly detection", "Burn scar tracking", "Vegetation fuel mapping", "Spread corridors"],
    description: "Sentinel-2 SWIR bands detect active fire fronts at 20m resolution. Dry vegetation index maps high-risk fuel corridors up to 14 days before ignition conditions reach critical.",
    precision: "20m resolution",
    coverage: "Global dryland",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hazards() {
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
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="mono text-[11px] text-[#7C5CFF] tracking-[0.15em] uppercase">04 — Monitoring</span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-[clamp(1.8rem,4vw,3rem)] font-semibold text-[#F8FAFC] leading-tight">
            Multi-Hazard Intelligence at Planetary Scale
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {hazards.map((h) => (
            <motion.div
              key={h.id}
              variants={itemVariants}
              data-testid={`card-hazard-detail-${h.id}`}
              className="group p-6 rounded border border-white/6 bg-[#0E1320] hover:border-white/10 transition-all duration-300 border-glow"
            >
              <div className="flex items-start justify-between mb-5">
                <div>
                  <span
                    className="mono text-[10px] tracking-[0.2em] uppercase font-bold"
                    style={{ color: h.color }}
                  >
                    {h.id}
                  </span>
                  <h3
                    className="font-['Space_Grotesk'] text-[20px] font-semibold mt-1"
                    style={{ color: h.color }}
                  >
                    {h.name}
                  </h3>
                </div>
                <div className="flex gap-4 text-right">
                  <div>
                    <div className="mono text-[11px] font-bold text-[#F8FAFC]">{h.precision}</div>
                    <div className="text-[10px] text-[#94A3B8]">precision</div>
                  </div>
                  <div>
                    <div className="mono text-[11px] font-bold text-[#F8FAFC]">{h.coverage}</div>
                    <div className="text-[10px] text-[#94A3B8]">coverage</div>
                  </div>
                </div>
              </div>

              <p className="text-[13px] text-[#94A3B8] leading-relaxed mb-5">{h.description}</p>

              <div className="flex flex-wrap gap-2">
                {h.signals.map((s) => (
                  <span
                    key={s}
                    className="mono text-[10px] px-2.5 py-1 rounded border tracking-wide"
                    style={{ color: `${h.color}CC`, borderColor: `${h.color}25`, backgroundColor: `${h.color}08` }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
