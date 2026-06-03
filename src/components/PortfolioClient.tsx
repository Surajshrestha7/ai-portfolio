"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import LoadingScreen from "@/components/ui/LoadingScreen";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import TechStackSection from "@/components/sections/TechStack";
import Projects from "@/components/sections/Projects";
import DesignShowcase from "@/components/sections/DesignShowcase";
import Experience from "@/components/sections/Experience";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useScrollProgress } from "@/hooks/useScrollProgress";

const CodingUniverse = dynamic(
  () => import("@/components/three/CodingUniverse"),
  { ssr: false }
);

export default function PortfolioClient() {
  const [loaded, setLoaded] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const mouse = useMousePosition();
  const scrollProgress = useScrollProgress();

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
    setTimeout(() => setShowContent(true), 100);
  }, []);

  return (
    <>
      {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}

      {showContent && (
        <SmoothScroll>
          <CustomCursor />
          <CodingUniverse scrollProgress={scrollProgress} mouse={mouse} />
          <div className="grain-overlay" />
          <div className="vignette" />

          <Navbar />

          <main className="relative z-10 snap-y snap-proximity">
            <Hero />
            <About />
            <TechStackSection />
            <Projects />
            <DesignShowcase />
            <Experience />
            <Services />
            <Contact />
          </main>

          <Footer />
        </SmoothScroll>
      )}
    </>
  );
}
