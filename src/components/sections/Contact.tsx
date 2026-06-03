"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import { siteConfig } from "@/data/content";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative snap-section py-32 px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="07 — Contact"
          title="Let's build together"
          description="Have a project in mind? I'd love to hear about it."
        />

        <div className="grid gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-8 text-lg text-muted leading-relaxed">
              Whether you need a full application built from scratch, a design system
              created, or technical consulting — I&apos;m ready to dive in. Drop me a
              message and let&apos;s start the conversation.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-4 font-mono text-sm transition-colors hover:text-electric"
                data-cursor="pointer"
              >
                <span className="text-electric">→</span>
                {siteConfig.email}
              </a>
              {Object.entries(siteConfig.social).map(([key, url]) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 font-mono text-sm capitalize text-muted transition-colors hover:text-electric"
                  data-cursor="pointer"
                >
                  <span className="text-electric">→</span>
                  {key}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {[
              { id: "name", label: "Name", type: "text" },
              { id: "email", label: "Email", type: "email" },
            ].map((field) => (
              <div key={field.id}>
                <label
                  htmlFor={field.id}
                  className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted"
                >
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type={field.type}
                  required
                  value={formState[field.id as keyof typeof formState]}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, [field.id]: e.target.value }))
                  }
                  className="w-full border border-border bg-charcoal px-4 py-3 font-mono text-sm text-foreground outline-none transition-colors focus:border-electric"
                />
              </div>
            ))}

            <div>
              <label
                htmlFor="message"
                className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted"
              >
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={formState.message}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, message: e.target.value }))
                }
                className="w-full resize-none border border-border bg-charcoal px-4 py-3 font-mono text-sm text-foreground outline-none transition-colors focus:border-electric"
              />
            </div>

            <MagneticButton type="submit" variant="primary" className="w-full md:w-auto">
              {submitted ? "Message Sent ✓" : "Send Message"}
            </MagneticButton>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
