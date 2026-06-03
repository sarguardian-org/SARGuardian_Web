import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

function StatCard({ value, suffix, label, sub, delay }: {
  value: number; suffix: string; label: string; sub: string; delay: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (!isInView) return;
    let current = 0;
    const steps = 60;
    const increment = value / steps;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) { setCount(value); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, 1800 / steps);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="p-6 rounded border border-white/6 bg-[#0E1320] hover:border-[#7C5CFF]/20 transition-all duration-300 text-center group"
    >
      <div className="font-['Space_Grotesk'] font-bold text-[clamp(2rem,5vw,3rem)] leading-none mb-1">
        <span className="text-gradient-violet">{count}</span>
        <span className="text-[#7C5CFF]/70 text-[60%]">{suffix}</span>
      </div>
      <div className="font-['Space_Grotesk'] font-semibold text-[13px] text-[#F8FAFC] mb-1">{label}</div>
      <div className="mono text-[10px] text-[#94A3B8]">{sub}</div>
    </motion.div>
  );
}

const stats = [
  { value: 24, suffix: "/7", label: "Continuous monitoring", sub: "No operational downtime" },
  { value: 6, suffix: "day", label: "Revisit frequency", sub: "Sentinel-1 orbital cycle" },
  { value: 96, suffix: "%+", label: "Alert precision rate", sub: "Multi-pass verification" },
  { value: 5, suffix: "+", label: "Data source streams", sub: "Fused in real-time" },
  { value: 45, suffix: "min", label: "Processing latency", sub: "Scene to displacement" },
  { value: 100, suffix: "M+", label: "km² coverage", sub: "Per processing cycle" },
];

const systems = [
  { name: "SAR Ingestion", uptime: "99.97%" },
  { name: "InSAR Engine", uptime: "99.94%" },
  { name: "ML Risk Scorer", uptime: "99.99%" },
  { name: "Alert Dispatcher", uptime: "99.98%" },
];

export default function ScaleReliability() {
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true, margin: "-80px" });

  return (
    <section className="py-28 lg:py-36 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="mono text-[11px] text-[#7C5CFF] tracking-[0.15em] uppercase">13 — Scale & Reliability</span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-[clamp(1.8rem,4vw,3rem)] font-semibold text-[#F8FAFC] leading-tight mb-4">
            Operational at Planetary Scale.
            <br />
            <span className="text-gradient-violet">Built for Mission-Critical Environments.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} {...stat} delay={i * 0.1} />
          ))}
        </div>

        {/* System status board */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="p-6 rounded border border-white/6 bg-[#0E1320]"
        >
          <div className="flex items-center justify-between mb-5">
            <div className="mono text-[10px] text-[#94A3B8] tracking-widest uppercase">System Status Board</div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="mono text-[10px] text-emerald-400 tracking-wider">All Systems Operational</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {systems.map((sys) => (
              <div key={sys.name} className="p-3 rounded border border-white/4 bg-white/[0.01]">
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="mono text-[9px] text-emerald-400 tracking-widest">Nominal</span>
                </div>
                <div className="text-[12px] text-[#F8FAFC] font-medium mb-1">{sys.name}</div>
                <div className="mono text-[10px] text-[#94A3B8]">Uptime: {sys.uptime}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
