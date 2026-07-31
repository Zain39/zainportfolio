"use client";

import { useCallback, useEffect, useState } from "react";
import { MarketingLoader } from "@/components/MarketingLoader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Testimonials } from "@/components/Testimonials";
import { Contact, Footer } from "@/components/Contact";

export default function Home() {
  const [ready, setReady] = useState(false);
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("za-funnel-opened");
    if (seen) {
      setReady(true);
      return;
    }
    setShowLoader(true);
  }, []);

  const onComplete = useCallback(() => {
    sessionStorage.setItem("za-funnel-opened", "1");
    setReady(true);
    setShowLoader(false);
  }, []);

  return (
    <>
      {showLoader && <MarketingLoader onComplete={onComplete} />}
      <div
        className={`transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
      >
        <Navbar />
        <main>
          <Hero />
          <Stats />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
