"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "@/components/ui/SectionHeading";

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "40+", label: "Projects Delivered" },
  { value: "15+", label: "Happy Clients" },
  { value: "100%", label: "Commitment" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(contentRef.current!.children, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "bottom 20%",
          scrub: 1,
        },
        y: 60,
        opacity: 0,
        stagger: 0.1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative snap-section py-32 px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="01 — About"
          title="Engineering meets design"
          description="I bridge the gap between robust backend systems and intuitive user experiences."
        />

        <div ref={contentRef} className="grid gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-6 text-lg leading-relaxed text-muted">
              I&apos;m Suraz Shrestha — a full stack developer and Figma designer who
              believes the best digital products are born when engineering precision
              meets creative vision. I don&apos;t just write code or push pixels; I
              architect experiences.
            </p>
            <p className="mb-6 text-lg leading-relaxed text-muted">
              From real-time collaboration platforms to cinematic landing pages, I
              specialize in building performant, accessible, and visually striking
              applications that users love and businesses rely on.
            </p>
            <div className="border-l-2 border-electric pl-6">
              <p className="font-mono text-sm text-electric">
                // Currently exploring WebGL, AI integrations, and design systems
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border-glow border border-border bg-charcoal p-6"
              >
                <p className="text-3xl font-bold text-electric md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
