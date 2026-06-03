"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { designWork } from "@/data/content";

export default function DesignShowcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="design"
      ref={ref}
      className="relative snap-section py-32 px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="04 — Design"
          title="Figma showcase"
          description="UI/UX design work — from design systems to mobile apps and brand identities."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {designWork.map((work, i) => (
            <motion.div
              key={work.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative overflow-hidden border border-border bg-charcoal"
              data-cursor="pointer"
            >
              <div
                className="relative h-48 overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${work.color}22 0%, #050505 100%)`,
                }}
              >
                <div className="absolute inset-0 grid-pattern opacity-50" />
                <div
                  className="absolute bottom-4 left-4 h-16 w-24 border border-border"
                  style={{ borderColor: work.color + "66" }}
                />
                <div
                  className="absolute bottom-8 left-8 h-12 w-32 border border-border"
                  style={{ borderColor: work.color + "44" }}
                />
                <div
                  className="absolute top-4 right-4 h-8 w-8 rounded-full"
                  style={{ backgroundColor: work.color + "33", border: `1px solid ${work.color}66` }}
                />
                <motion.div
                  className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${work.color}15 0%, transparent 70%)`,
                  }}
                />
              </div>

              <div className="p-6">
                <h3 className="mb-2 text-xl font-bold group-hover:text-electric transition-colors">
                  {work.title}
                </h3>
                <p className="mb-4 text-sm text-muted">{work.description}</p>
                <div className="flex flex-wrap gap-2">
                  {work.tools.map((tool) => (
                    <span
                      key={tool}
                      className="font-mono text-[10px] uppercase tracking-widest text-muted"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
