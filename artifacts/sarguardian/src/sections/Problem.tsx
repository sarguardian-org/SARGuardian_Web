import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";

const hazards = [
  {
    id: "LND",
    name: "Landslides",
    description: "Accelerated slope failures endangering mountain communities. Ground deformation detectable weeks before visible movement.",
    stat: "4,000+",
    statLabel: "fatalities/year globally",
    color: "#7C5CFF",
  },
  {
    id: "GLC",
    name: "Glacier Collapse",
    description: "Rapidly fracturing ice reserves creating sudden downslope threats. Sub-glacial outburst events with no ground-level warning.",
    stat: "60%",
    statLabel: "glaciers in decline since 1990",
    color: "#4CA5FF",
  },
  {
    id: "FLD",
    name: "Floods",
    description: "Unpredictable water volume expansion overwhelming regional infrastructure. River basin overflow without surface visibility.",
    stat: "$82B",
    statLabel: "annual global flood damage",
    color: "#38BDF8",
  },
  {
    id: "WFR",
    name: "Wildfires",
    description: "Uncontrolled thermal spread destroying ecological and human habitats. Dry vegetation corridors visible only from orbit.",
    stat: "420M",
    statLabel: "hectares burned last decade",
    color: "#F97316",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Problem() {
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
            <span className="mono text-[11px] text-[#7C5CFF] tracking-[0.15em] uppercase">01 — The Problem</span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-[clamp(1.8rem,4vw,3rem)] font-semibold text-[#F8FAFC] leading-tight max-w-3xl">
            Disaster risk is rising faster than
            <br />
            <span className="text-[#94A3B8] font-normal">traditional monitoring systems can react.</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {hazards.map((h) => (
            <motion.div
              key={h.id}
              variants={itemVariants}
              data-testid={`card-hazard-${h.id}`}
              className="relative group p-6 rounded border border-white/6 bg-[#0E1320] hover:border-white/12 transition-all duration-300 border-glow overflow-hidden"
            >
              {/* ID badge */}
              <div className="flex items-center justify-between mb-5">
                <span
                  className="mono text-[10px] tracking-[0.2em] uppercase font-bold px-2 py-0.5 rounded"
                  style={{ color: h.color, backgroundColor: `${h.color}18` }}
                >
                  {h.id}
                </span>
                <div
                  className="w-2 h-2 rounded-full opacity-60 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: h.color, boxShadow: `0 0 8px ${h.color}` }}
                />
              </div>

              <h3 className="font-['Space_Grotesk'] text-[18px] font-semibold text-[#F8FAFC] mb-3">
                {h.name}
              </h3>
              <p className="text-[13px] text-[#94A3B8] leading-relaxed mb-6">
                {h.description}
              </p>

              <div className="border-t border-white/5 pt-4">
                <div className="font-['Space_Grotesk'] font-bold text-[22px]" style={{ color: h.color }}>
                  {h.stat}
                </div>
                <div className="text-[11px] text-[#94A3B8]/70 mt-0.5 leading-relaxed">
                  {h.statLabel}
                </div>
              </div>

              {/* Corner accent */}
              <div
                className="absolute bottom-0 right-0 w-16 h-16 opacity-5 group-hover:opacity-10 transition-opacity"
                style={{
                  background: `radial-gradient(circle at bottom right, ${h.color}, transparent)`,
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
