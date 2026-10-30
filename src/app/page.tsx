import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Challenge } from "@/components/sections/Challenge";
import { WhatWeDeliver } from "@/components/sections/WhatWeDeliver";
import { Architecture } from "@/components/sections/Architecture";
import { MultiModel } from "@/components/sections/MultiModel";
import { ResearchWorkflow } from "@/components/sections/ResearchWorkflow";
import { UseCase } from "@/components/sections/UseCase";
import { Dashboard } from "@/components/sections/Dashboard";
import { RiskControls } from "@/components/sections/RiskControls";
import { SolutionDesign } from "@/components/sections/SolutionDesign";
import { EngagementOptions } from "@/components/sections/EngagementOptions";
import { Implementation } from "@/components/sections/Implementation";
import { TrustTransparency } from "@/components/sections/TrustTransparency";
import { WhyYouNeedThis } from "@/components/sections/WhyYouNeedThis";
import { WhyActNow } from "@/components/sections/WhyActNow";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Challenge />
        <WhatWeDeliver />
        <Architecture />
        <MultiModel />
        <ResearchWorkflow />
        <UseCase />
        <Dashboard />
        <RiskControls />
        <SolutionDesign />
        <EngagementOptions />
        <Implementation />
        <TrustTransparency />
        <WhyYouNeedThis />
        <WhyActNow />
        <ClosingCTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
