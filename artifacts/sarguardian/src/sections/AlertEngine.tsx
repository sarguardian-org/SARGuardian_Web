import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    id: "01",
    label: "Raw Anomaly Detection",
    detail: "Automated queue identifies statistical outliers in the displacement, optical change, or thermal signature feeds.",
    status: "AUTO",
    color: "#94A3B8",
  },
  {
    id: "02",
    label: "Persistence Check",
    detail: "Anomaly confirmed across consecutive satellite passes — ephemeral artifacts and noise are filtered before escalation.",
    status: "AUTO",
    color: "#7C5CFF",
  },
  {
    id: "03",
    label: "Confidence Check",
    detail: "Cross-reference with multi-sensor fusion score. Threshold must exceed calibrated confidence boundary for zone type.",
    status: "AUTO",
    color: "#4CA5FF",
  },
  {
    id: "04",
    label: "Human Review",
    detail: "Internal analyst verification for reliability assurance. Full attribution chain and satellite evidence presented for rapid decision.",
    status: "HUMAN",
    color: "#F59E0B",
  },
  {
    id: "05",
    label: "Emergency Broadcast",
    detail: "Verified alert dispatched to registered emergency authorities with full evidence package, confidence score, and recommended response zone.",
    status: "DISPATCH",
    color: "#10B981",
  },
];

export default function AlertEngine() {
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
            <span className="mono text-[11px] text-[#7C5CFF] tracking-[0.15em] uppercase">11 — Alert Engine</span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-[clamp(1.8rem,4vw,3rem)] font-semibold text-[#F8FAFC] leading-tight mb-4">
            Intelligent Verification
            <br />
            <span className="text-gradient-violet">Before the Alarm Sounds.</span>
          </h2>
          <p className="text-[15px] text-[#94A3B8] max-w-xl leading-relaxed">
            False alarms erode trust. SARGuardian's multi-stage verification engine ensures every broadcast is backed by corroborated, multi-pass satellite evidence.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-10 items-start">
          {/* Flow diagram */}
          <div className="lg:col-span-2">
            <div className="relative">
              {/* Connecting line */}
              <div className="absolute left-6 top-8 bottom-8 w-px bg-white/5" />
              <motion.div
                className="absolute left-6 top-8 w-px bg-gradient-to-b from-[#94A3B8] via-[#7C5CFF] via-[#4CA5FF] via-[#F59E0B] to-[#10B981]"
                initial={{ height: "0%" }}
                animate={isInView ? { height: "calc(100% - 64px)" } : { height: "0%" }}
                transition={{ duration: 1.2, delay: 0.3, ease: "easeInOut" }}
              />

              <div className="space-y-4 pl-16 relative">
                {steps.map((step, i) => (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.14 }}
                    data-testid={`step-alert-${step.id}`}
                    className="relative group"
                  >
                    {/* Node */}
                    <div
                      className="absolute -left-[46px] top-4 w-5 h-5 rounded-full border-2 flex items-center justify-center z-10"
                      style={{ borderColor: step.color, backgroundColor: `${step.color}20` }}
                    >
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: step.color }} />
                    </div>

                    <div className="p-5 rounded border border-white/6 bg-[#0E1320] hover:border-white/10 transition-all duration-300">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <span className="mono text-[10px] font-bold" style={{ color: step.color }}>{step.id}</span>
                          <span className="font-['Space_Grotesk'] font-semibold text-[14px] text-[#F8FAFC]">{step.label}</span>
                        </div>
                        <span
                          className="mono text-[9px] tracking-widest uppercase px-2 py-0.5 rounded"
                          style={{ color: step.color, backgroundColor: `${step.color}15` }}
                        >
                          {step.status}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#94A3B8] leading-relaxed">{step.detail}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="space-y-4"
          >
            <div className="p-5 rounded border border-[#10B981]/20 bg-[#10B981]/5">
              <div className="mono text-[10px] text-[#10B981] tracking-widest uppercase mb-2">Alert Accuracy</div>
              <div className="font-['Space_Grotesk'] font-bold text-[36px] text-[#10B981] leading-none mb-1">&gt;96%</div>
              <div className="text-[12px] text-[#94A3B8]">Verified alert precision rate</div>
            </div>

            <div className="p-5 rounded border border-white/6 bg-[#0E1320]">
              <div className="mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-3">Alert Delivery</div>
              <div className="space-y-2">
                {["Email notification", "API webhook push", "SMS gateway", "Dashboard live feed", "GeoJSON shapefile"].map((d) => (
                  <div key={d} className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-[#10B981]/60" />
                    <span className="mono text-[10px] text-[#94A3B8]">{d}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded border border-white/6 bg-[#0E1320]">
              <div className="mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-2">False Alarm Rate</div>
              <div className="font-['Space_Grotesk'] font-bold text-[36px] text-[#7C5CFF] leading-none mb-1">&lt;4%</div>
              <div className="text-[12px] text-[#94A3B8]">Multi-pass persistence filter</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
