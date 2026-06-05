import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";

const sources = [
  {
    id: "S1",
    name: "Sentinel-1 SAR",
    color: "#7C5CFF",
    type: "Radar",
    description: "All-weather, day-and-night synthetic aperture radar interferometry for ground deformation detection at millimeter precision.",
    specs: ["C-band radar", "6-day revisit", "20m resolution", "Cloud-penetrating"],
  },
  {
    id: "S2",
    name: "Sentinel-2 Optical",
    color: "#4CA5FF",
    type: "Optical",
    description: "Multi-spectral surface visualization enabling vegetation health mapping, water body delineation, and burn scar identification.",
    specs: ["13 spectral bands", "5-day revisit", "10m resolution", "NDVI / NDWI"],
  },
  {
    id: "DEM",
    name: "Digital Elevation Models",
    color: "#38BDF8",
    type: "Terrain",
    description: "Precision slope, aspect, curvature, and terrain topography extraction from high-resolution DEM datasets including SRTM and Copernicus.",
    specs: ["30m resolution", "Global coverage", "Slope / aspect", "Flow modeling"],
  },
  {
    id: "CLI",
    name: "Climate Infrastructure",
    color: "#10B981",
    type: "Environmental",
    description: "Real-time rainfall grids, thermal sensor networks, and atmospheric moisture data providing environmental trigger context.",
    specs: ["Hourly granularity", "ERA5 reanalysis", "CHIRPS rainfall", "MODIS thermal"],
  },
  {
    id: "HIS",
    name: "Historical Catalogs",
    color: "#F59E0B",
    type: "Reference",
    description: "Global disaster inventories, land cover classification layers, and historical event logs enabling baseline calibration and recurrence modeling.",
    specs: ["GDIS catalog", "ESA CCI land cover", "EMDAT events", "50+ year depth"],
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function DataEcosystem() {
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
            <span className="mono text-[11px] text-[#7C5CFF] tracking-[0.15em] uppercase">08 — Data Sources</span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-[clamp(1.8rem,4vw,3rem)] font-semibold text-[#F8FAFC] leading-tight mb-4">
            Powered by a robust multi-source
            <br />
            <span className="text-gradient-violet">planetary data ecosystem.</span>
          </h2>
          <p className="text-[15px] text-[#94A3B8] max-w-xl leading-relaxed">
            No single sensor captures the full picture. SARGuardian integrates five primary data streams into a unified planetary observation layer.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {sources.map((s) => (
            <motion.div
              key={s.id}
              variants={itemVariants}
              data-testid={`card-source-${s.id}`}
              className="group p-6 rounded border border-white/6 bg-[#0E1320] hover:border-white/10 transition-all duration-300 border-glow"
            >
              <div className="flex items-start justify-between mb-5">
                <div
                  className="w-10 h-10 rounded border flex items-center justify-center"
                  style={{ borderColor: `${s.color}30`, backgroundColor: `${s.color}10` }}
                >
                  <span className="mono text-[10px] font-bold" style={{ color: s.color }}>{s.id}</span>
                </div>
                <span
                  className="mono text-[9px] tracking-widest uppercase px-2 py-0.5 rounded"
                  style={{ color: s.color, backgroundColor: `${s.color}12` }}
                >
                  {s.type}
                </span>
              </div>

              <h3 className="font-['Space_Grotesk'] font-semibold text-[16px] text-[#F8FAFC] mb-3">
                {s.name}
              </h3>
              <p className="text-[12px] text-[#94A3B8] leading-relaxed mb-5">{s.description}</p>

              <div className="grid grid-cols-2 gap-1.5">
                {s.specs.map((spec) => (
                  <div
                    key={spec}
                    className="mono text-[10px] px-2 py-1 rounded bg-white/[0.03] text-[#94A3B8] border border-white/4"
                  >
                    {spec}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Fusion connector card */}
          <motion.div
            variants={itemVariants}
            className="p-6 rounded border border-[#7C5CFF]/20 bg-[#7C5CFF]/5 flex flex-col justify-center items-center text-center"
          >
            <div className="w-12 h-12 rounded-full border border-[#7C5CFF]/30 flex items-center justify-center mb-4 glow-violet">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 2v16M2 10h16M5 5l10 10M15 5L5 15" stroke="#7C5CFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
              </svg>
            </div>
            <div className="font-['Space_Grotesk'] font-semibold text-[15px] text-[#7C5CFF] mb-2">Multi-Sensor Fusion</div>
            <p className="text-[12px] text-[#94A3B8] leading-relaxed">
              All 5 data streams are fused in real-time into a single composite risk layer with confidence-weighted attribution.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
