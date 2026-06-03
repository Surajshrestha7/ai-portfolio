"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const bootLines = [
  "> initializing workspace...",
  "> loading modules [████████░░] 80%",
  "> compiling assets...",
  "> establishing connection...",
  "> rendering 3D environment...",
  "> system ready.",
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [lines, setLines] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let lineIndex = 0;
    const lineInterval = setInterval(() => {
      if (lineIndex < bootLines.length) {
        setLines((prev) => [...prev, bootLines[lineIndex]]);
        lineIndex++;
      } else {
        clearInterval(lineInterval);
      }
    }, 280);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            setDone(true);
            setTimeout(onComplete, 600);
          }, 400);
          return 100;
        }
        return prev + 2;
      });
    }, 40);

    return () => {
      clearInterval(lineInterval);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#050505]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="w-full max-w-lg px-8">
            <div className="mb-8 flex items-center gap-3">
              <div className="h-3 w-3 bg-electric animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted">
                suraz.dev — boot sequence
              </span>
            </div>

            <div className="mb-6 h-48 overflow-hidden font-mono text-sm">
              {lines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="mb-1 text-electric/80"
                >
                  {line}
                </motion.div>
              ))}
              <span className="inline-block h-4 w-2 animate-pulse bg-electric" />
            </div>

            <div className="border border-border p-4">
              <div className="mb-2 flex justify-between font-mono text-xs text-muted">
                <span>LOADING</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1 w-full bg-charcoal-light">
                <motion.div
                  className="h-full bg-electric"
                  style={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
