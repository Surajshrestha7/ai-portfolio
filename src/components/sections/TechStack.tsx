"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { techStack } from "@/data/content";

export default function TechStackSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const categories = [...new Set(techStack.map((t) => t.category))];

  return (
    <section
      id="stack"
      ref={ref}
      className="relative snap-section py-32 px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="02 — Stack"
          title="Tools of the trade"
          description="Technologies I use to bring ideas from concept to production."
        />

        <div className="space-y-12">
          {categories.map((category, catIndex) => (
            <div key={category}>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-purple">
                {category}
              </p>
              <div className="flex flex-wrap gap-3">
                {techStack
                  .filter((t) => t.category === category)
                  .map((tech, i) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{
                        duration: 0.4,
                        delay: catIndex * 0.1 + i * 0.05,
                      }}
                      whileHover={{ scale: 1.05, borderColor: "rgba(0, 102, 255, 0.6)" }}
                      className="border border-border bg-charcoal px-5 py-3 font-mono text-sm transition-all hover:text-electric"
                      data-cursor="pointer"
                    >
                      {tech.name}
                    </motion.div>
                  ))}
              </div>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-16 border border-border bg-charcoal p-6 font-mono text-sm scanlines relative overflow-hidden"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            <span className="h-2 w-2 rounded-full bg-yellow-500" />
            <span className="h-2 w-2 rounded-full bg-green-500" />
            <span className="ml-2 text-muted text-xs">terminal — zsh</span>
          </div>
          <p className="text-electric">$ cat skills.json</p>
          <pre className="mt-2 text-muted text-xs leading-relaxed">
{`{
  "frontend": ["React", "Next.js", "Three.js"],
  "backend": ["Node.js", "PostgreSQL", "GraphQL"],
  "design": ["Figma", "Design Systems", "Prototyping"],
  "passion": "building things that matter"
}`}
          </pre>
        </motion.div>
      </div>
    </section>
  );
}
