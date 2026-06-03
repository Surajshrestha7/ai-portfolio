"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/content";

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="projects"
      ref={ref}
      className="relative snap-section py-32 px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="03 — Projects"
          title="Featured work"
          description="Selected projects showcasing full stack development and interactive experiences."
        />

        <div className="space-y-6">
          {projects.map((project, i) => (
            <motion.a
              key={project.title}
              href={project.link}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group block border-glow border border-border bg-charcoal p-8 transition-all hover:bg-charcoal-light md:p-10"
              data-cursor="pointer"
            >
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
                <div className="flex-1">
                  <div className="mb-3 flex items-center gap-4">
                    <span className="font-mono text-xs text-electric">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-xs text-muted">{project.year}</span>
                  </div>
                  <h3 className="mb-3 text-2xl font-bold transition-colors group-hover:text-electric md:text-3xl">
                    {project.title}
                  </h3>
                  <p className="max-w-2xl text-muted">{project.description}</p>
                </div>

                <div className="flex flex-wrap gap-2 md:max-w-xs md:justify-end">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-border px-3 py-1 font-mono text-xs text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-electric opacity-0 transition-opacity group-hover:opacity-100">
                View Project
                <span className="transition-transform group-hover:translate-x-2">→</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
