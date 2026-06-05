import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";

const blindSpots = [
  {
    num: "01",
    title: "Remote Terrain",
    body: "Crucial hazard zones are physically inaccessible for regular ground inspection. Mountain ranges, glacial basins, and dense forest canopies remain blind to ground teams.",
  },
  {
    num: "02",
    title: "Delayed Inspection",
    body: "Manual field reports take days or weeks to process. By the time data reaches analysts, the event horizon has already shifted — often past the point of effective intervention.",
  },
  {
    num: "03",
    title: "Missing Visibility",
    body: "Heavy cloud cover and nighttime conditions blind traditional optical tracking. Optical satellites cannot penetrate cloud, smoke, or darkness — exactly when hazards accelerate.",
  },
  {
    num: "04",
    title: "Reactive Response",
    body: "Action is typically taken after a ground-shifting event has already begun. Systems wait for confirmation of failure rather than detecting precursors before collapse.",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function WhyFails() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 lg:py-36 px-6 border-t border-white/5 bg-[#0E1320]/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — heading */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="mono text-[11px] text-[#7C5CFF] tracking-[0.15em] uppercase">02 — Blind Spots</span>
            </div>
            <h2 className="font-['Space_Grotesk'] text-[clamp(1.8rem,4vw,3rem)] font-semibold text-[#F8FAFC] leading-tight mb-6">
              By the time danger is visible on the ground,
              <br />
              <span className="text-[#7C5CFF]">it may already be too late.</span>
            </h2>
            <p className="text-[15px] text-[#94A3B8] leading-relaxed max-w-md">
              Traditional monitoring approaches were designed for a different era — before satellite constellation density, before AI-scale data processing, and before real-time fusion was possible.
            </p>

            <div className="mt-10 p-5 rounded border border-[#7C5CFF]/20 bg-[#7C5CFF]/5">
              <div className="mono text-[11px] text-[#7C5CFF] tracking-[0.12em] uppercase mb-2">Critical Gap</div>
              <p className="text-[13px] text-[#94A3B8] leading-relaxed">
                The average detection-to-alert lag in traditional systems is <span className="text-[#F8FAFC] font-medium">72 to 168 hours</span>. In SAR-based automated systems, this drops to <span className="text-[#7C5CFF] font-medium">under 2 hours</span>.
              </p>
            </div>
          </motion.div>

          {/* Right — blind spots */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-4"
          >
            {blindSpots.map((spot) => (
              <motion.div
                key={spot.num}
                variants={itemVariants}
                data-testid={`card-blindspot-${spot.num}`}
                className="group flex gap-5 p-5 rounded border border-white/6 bg-[#0E1320] hover:border-[#7C5CFF]/20 transition-all duration-300"
              >
                <div className="flex-shrink-0">
                  <span className="mono text-[11px] text-[#7C5CFF]/60 tracking-widest font-bold">
                    {spot.num}
                  </span>
                </div>
                <div>
                  <h3 className="font-['Space_Grotesk'] font-semibold text-[15px] text-[#F8FAFC] mb-2">
                    {spot.title}
                  </h3>
                  <p className="text-[13px] text-[#94A3B8] leading-relaxed">{spot.body}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
