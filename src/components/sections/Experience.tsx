"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/data/content";

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      ref={ref}
      className="relative snap-section py-32 px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="05 — Journey"
          title="Experience timeline"
          description="My professional path building products and leading development teams."
        />

        <div className="relative">
          <div className="absolute left-0 top-0 hidden h-full w-px bg-border md:left-8 md:block" />

          <div className="space-y-12">
            {experience.map((item, i) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative md:pl-20"
              >
                <div className="absolute left-0 top-2 hidden h-4 w-4 border border-electric bg-charcoal md:left-[26px] md:block" />

                <div className="border border-border bg-charcoal p-8">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-electric">{item.period}</span>
                    <span className="font-mono text-xs text-muted">{item.company}</span>
                  </div>
                  <h3 className="mb-3 text-xl font-bold md:text-2xl">{item.role}</h3>
                  <p className="text-muted leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
