import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const audiences = [
  {
    title: "Emergency Management Organizations",
    detail: "Verified, actionable alerts with full evidence chains — enabling pre-positioning of response assets before disaster confirmation on the ground.",
    color: "#7C5CFF",
  },
  {
    title: "Government Agencies",
    detail: "Jurisdiction-scale monitoring with regulatory-grade explainability reports for policy-level risk assessment and civil protection mandates.",
    color: "#4CA5FF",
  },
  {
    title: "Research Institutions",
    detail: "Full time-series displacement archives, coherence maps, and processed InSAR stacks for geomorphological and climate research programs.",
    color: "#38BDF8",
  },
  {
    title: "Infrastructure Operators",
    detail: "Continuous monitoring of pipeline corridors, dam catchments, transport networks, and critical infrastructure in high-risk terrain zones.",
    color: "#10B981",
  },
  {
    title: "Civil Protection Authorities",
    detail: "Standardized GeoJSON alert packages, zone classification maps, and multi-language broadcast infrastructure for regional coordination.",
    color: "#F59E0B",
  },
  {
    title: "Insurance & Risk Analysts",
    detail: "Historical risk exposure data, site-level displacement records, and probabilistic hazard maps for actuarial modeling and portfolio risk.",
    color: "#F97316",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Impact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 lg:py-36 px-6 border-t border-white/5 bg-[#0E1320]/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="mono text-[11px] text-[#7C5CFF] tracking-[0.15em] uppercase">14 — Human Impact</span>
            </div>
            <h2 className="font-['Space_Grotesk'] text-[clamp(1.8rem,4vw,3rem)] font-semibold text-[#F8FAFC] leading-tight mb-6">
              Seeing Disaster
              <br />
              <span className="text-gradient-violet">Before It Happens.</span>
            </h2>
            <p className="text-[15px] text-[#94A3B8] leading-relaxed mb-8">
              The gap between a detected precursor and a confirmed disaster is measured in hours. In that window, lives can be evacuated, infrastructure can be protected, and response assets can be pre-positioned. SARGuardian exists to make that window actionable.
            </p>

            <div className="space-y-4">
              {[
                { metric: "Hours → Minutes", context: "Detection-to-alert latency improvement over traditional systems" },
                { metric: "Millimeter accuracy", context: "Precursor detection threshold — before macroscopic failure" },
                { metric: "All-weather capability", context: "SAR penetrates cloud, smoke, and darkness where optical fails" },
              ].map((item) => (
                <div key={item.metric} className="flex gap-4 p-4 rounded border border-white/6 bg-[#0E1320]">
                  <div className="font-['Space_Grotesk'] font-bold text-[14px] text-[#7C5CFF] flex-shrink-0 w-36">
                    {item.metric}
                  </div>
                  <div className="text-[13px] text-[#94A3B8] leading-relaxed">{item.context}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-3"
          >
            <div className="mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-4">Who Uses SARGuardian</div>
            {audiences.map((a) => (
              <motion.div
                key={a.title}
                variants={itemVariants}
                data-testid={`card-audience-${a.title.replace(/\s+/g, "-").toLowerCase()}`}
                className="group flex gap-4 p-4 rounded border border-white/5 bg-[#0E1320] hover:border-white/10 transition-all duration-300"
              >
                <div
                  className="mt-1 w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: a.color }}
                />
                <div>
                  <div className="font-['Space_Grotesk'] font-semibold text-[13px] text-[#F8FAFC] mb-1">{a.title}</div>
                  <p className="text-[12px] text-[#94A3B8] leading-relaxed">{a.detail}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
