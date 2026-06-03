import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const combinations = [
  {
    sensors: ["Deformation", "Coherence Drop"],
    result: "Active surface displacement and physical ground disturbance",
    confidence: 94,
    hazard: "Landslide",
    color: "#7C5CFF",
  },
  {
    sensors: ["Optical Change", "Rainfall Anomaly"],
    result: "Flash flood accumulation or active landslide preparation phase",
    confidence: 87,
    hazard: "Flood / LND",
    color: "#4CA5FF",
  },
  {
    sensors: ["Terrain Risk", "Thermal Spikes"],
    result: "Active wildfire movement corridors along high-risk slope terrain",
    confidence: 91,
    hazard: "Wildfire",
    color: "#F97316",
  },
];

const layers = [
  { label: "Deformation Layer", color: "#7C5CFF", desc: "InSAR displacement field" },
  { label: "Rainfall Layer", color: "#4CA5FF", desc: "Precipitation anomaly grid" },
  { label: "Optical Layer", color: "#38BDF8", desc: "Sentinel-2 change detection" },
  { label: "Terrain Layer", color: "#10B981", desc: "DEM slope and curvature" },
];

export default function SensorFusion() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 lg:py-36 px-6 border-t border-white/5 bg-[#0E1320]/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="mono text-[11px] text-[#7C5CFF] tracking-[0.15em] uppercase">10 — Sensor Fusion</span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-[clamp(1.8rem,4vw,3rem)] font-semibold text-[#F8FAFC] leading-tight mb-4">
            One Signal Is Not Enough.
            <br />
            <span className="text-gradient-violet">The Truth Comes From Fusion.</span>
          </h2>
          <p className="text-[15px] text-[#94A3B8] max-w-xl mx-auto leading-relaxed">
            When multiple independent sensors agree, confidence compounds. SARGuardian's fusion engine computes cross-sensor corroboration scores before any alert is issued.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — stacked layers visual */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              {layers.map((layer, i) => (
                <motion.div
                  key={layer.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.12 }}
                  className="relative mb-2"
                  style={{ marginLeft: `${i * 12}px`, marginRight: `${(3 - i) * 4}px` }}
                >
                  <div
                    className="p-4 rounded border flex items-center gap-4"
                    style={{
                      borderColor: `${layer.color}25`,
                      backgroundColor: `${layer.color}08`,
                    }}
                  >
                    <div
                      className="w-3 h-3 rounded-sm flex-shrink-0"
                      style={{ backgroundColor: layer.color, opacity: 0.7 }}
                    />
                    <div>
                      <div className="font-['Space_Grotesk'] font-semibold text-[13px] text-[#F8FAFC]">{layer.label}</div>
                      <div className="text-[11px] text-[#94A3B8] mt-0.5">{layer.desc}</div>
                    </div>
                    <div className="ml-auto mono text-[10px] font-bold" style={{ color: layer.color }}>
                      ACTIVE
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Fusion arrow */}
              <motion.div
                initial={{ opacity: 0, scaleY: 0 }}
                animate={isInView ? { opacity: 1, scaleY: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="flex flex-col items-center my-4"
              >
                <div className="w-px h-8 bg-gradient-to-b from-[#7C5CFF]/30 to-[#7C5CFF]" />
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                  <path d="M6 8L0 0h12L6 8z" fill="#7C5CFF" />
                </svg>
              </motion.div>

              {/* Composite output */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 1.0 }}
                className="p-5 rounded border border-[#7C5CFF]/30 bg-[#7C5CFF]/8 glow-violet text-center"
              >
                <div className="mono text-[10px] text-[#7C5CFF] tracking-widest uppercase mb-2">Composite Risk Score</div>
                <div className="font-['Space_Grotesk'] font-bold text-[42px] text-gradient-violet leading-none">94</div>
                <div className="text-[12px] text-[#94A3B8] mt-1">High confidence — multi-sensor corroboration</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right — confidence matrix */}
          <div className="space-y-5">
            {combinations.map((combo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
                data-testid={`card-fusion-${i}`}
                className="p-5 rounded border border-white/6 bg-[#0E1320] hover:border-white/10 transition-all duration-300"
              >
                {/* Sensor pair */}
                <div className="flex items-center gap-2 mb-3">
                  {combo.sensors.map((s, j) => (
                    <span key={j}>
                      <span
                        className="mono text-[10px] px-2 py-0.5 rounded"
                        style={{ color: combo.color, backgroundColor: `${combo.color}15` }}
                      >
                        {s}
                      </span>
                      {j < combo.sensors.length - 1 && (
                        <span className="mx-1 text-[#94A3B8]/40 text-[11px]">+</span>
                      )}
                    </span>
                  ))}
                  <span className="ml-auto mono text-[10px] text-[#94A3B8]/60">{combo.hazard}</span>
                </div>

                <p className="text-[13px] text-[#94A3B8] leading-relaxed mb-4">{combo.result}</p>

                {/* Confidence bar */}
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-1.5 rounded-full bg-white/5">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: combo.color }}
                      initial={{ width: "0%" }}
                      animate={isInView ? { width: `${combo.confidence}%` } : { width: "0%" }}
                      transition={{ duration: 0.8, delay: 0.5 + i * 0.15, ease: "easeOut" }}
                    />
                  </div>
                  <span className="mono text-[12px] font-bold" style={{ color: combo.color }}>
                    {combo.confidence}%
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
