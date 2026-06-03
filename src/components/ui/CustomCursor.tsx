"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { lerp } from "@/lib/utils";

export default function CustomCursor() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMouse({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };

    const onEnter = () => setVisible(true);
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mouseleave", onLeave);

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest("a, button, [data-cursor='pointer']");
      setHovering(!!interactive);
    };

    document.addEventListener("mouseover", handleHover);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseover", handleHover);
    };
  }, [visible]);

  useEffect(() => {
    let raf: number;
    const animate = () => {
      setCursor((prev) => ({
        x: lerp(prev.x, mouse.x, 0.15),
        y: lerp(prev.y, mouse.y, 0.15),
      }));
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [mouse]);

  if (typeof window !== "undefined" && window.innerWidth < 768) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[9999] mix-blend-difference"
        style={{
          left: cursor.x,
          top: cursor.y,
          opacity: visible ? 1 : 0,
        }}
        animate={{
          width: hovering ? 48 : 8,
          height: hovering ? 48 : 8,
          x: hovering ? -24 : -4,
          y: hovering ? -24 : -4,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <div
          className={`h-full w-full border transition-colors duration-200 ${
            hovering ? "border-white bg-white/10" : "border-electric bg-electric"
          }`}
        />
      </motion.div>
      <motion.div
        className="pointer-events-none fixed z-[9999] h-1 w-1 bg-electric"
        style={{
          left: mouse.x - 2,
          top: mouse.y - 2,
          opacity: visible ? 1 : 0,
        }}
      />
    </>
  );
}
