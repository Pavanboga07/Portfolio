import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import About from "./About";
import Contact from "./Contact";
import Cursor from "./Cursor";
import FAQ from "./FAQ";
import Hero from "./Hero";
import Navbar from "./Navbar";
import Pricing from "./Pricing";
import Process from "./Process";
import Services from "./Services";
import Skills from "./Skills";
import Work from "./Work";

gsap.registerPlugin(ScrollTrigger);

const MainContainer = () => {
  const [selectedPackage, setSelectedPackage] = useState("");

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // Gentle entrance for hero items (stays readable immediately — short, crisp)
      gsap.from(".hero-copy > *", {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".hero-visual", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        delay: 0.15,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });

      // Scroll-reveal sections using standard free GSAP ScrollTrigger
      const revealEls = gsap.utils.toArray<HTMLElement>(".reveal");
      revealEls.forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="portfolio-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Cursor />
      <Navbar />
      <main id="main-content">
        <Hero />
        <div className="section-divider" aria-hidden="true" />
        <Work />
        <div className="section-divider" aria-hidden="true" />
        <Services />
        <div className="section-divider" aria-hidden="true" />
        <Pricing onSelectPackage={setSelectedPackage} />
        <div className="section-divider" aria-hidden="true" />
        <Process />
        <div className="section-divider" aria-hidden="true" />
        <About />
        <div className="section-divider" aria-hidden="true" />
        <Skills />
        <div className="section-divider" aria-hidden="true" />
        <FAQ />
        <div className="section-divider" aria-hidden="true" />
        <Contact selectedPackage={selectedPackage} />
      </main>
    </div>
  );
};

export default MainContainer;
