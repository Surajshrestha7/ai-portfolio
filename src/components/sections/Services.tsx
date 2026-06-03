"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/data/content";

const icons: Record<string, string> = {
  code: "</>",
  design: "◆",
  cube: "⬡",
  consult: "◎",
};

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="services"
      ref={ref}
      className="relative snap-section py-32 px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="06 — Services"
          title="What I offer"
          description="End-to-end capabilities from architecture to pixel-perfect delivery."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="border-glow group border border-border bg-charcoal p-8 transition-all"
              data-cursor="pointer"
            >
              <span className="mb-6 inline-block font-mono text-2xl text-electric">
                {icons[service.icon]}
              </span>
              <h3 className="mb-3 text-xl font-bold group-hover:text-electric transition-colors">
                {service.title}
              </h3>
              <p className="text-muted leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
