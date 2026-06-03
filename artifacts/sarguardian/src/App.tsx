import Nav from "@/sections/Nav";
import Hero from "@/sections/Hero";
import Problem from "@/sections/Problem";
import WhyFails from "@/sections/WhyFails";
import Solution from "@/sections/Solution";
import Hazards from "@/sections/Hazards";
import WhyDifferent from "@/sections/WhyDifferent";
import AIIntelligence from "@/sections/AIIntelligence";
import ExplainableAI from "@/sections/ExplainableAI";
import DataEcosystem from "@/sections/DataEcosystem";
import InSARTech from "@/sections/InSARTech";
import SensorFusion from "@/sections/SensorFusion";
import AlertEngine from "@/sections/AlertEngine";
import Architecture from "@/sections/Architecture";
import ScaleReliability from "@/sections/ScaleReliability";
import Impact from "@/sections/Impact";
import FinalCTA from "@/sections/FinalCTA";

export default function App() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <WhyFails />
        <Solution />
        <Hazards />
        <WhyDifferent />
        <AIIntelligence />
        <ExplainableAI />
        <DataEcosystem />
        <InSARTech />
        <SensorFusion />
        <AlertEngine />
        <Architecture />
        <ScaleReliability />
        <Impact />
        <FinalCTA />
      </main>
    </div>
  );
}
