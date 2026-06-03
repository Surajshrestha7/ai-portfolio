"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline";
  className?: string;
  type?: "button" | "submit" | "reset";
}

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      setPosition({ x: x * 0.25, y: y * 0.25 });
    };

    const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const baseStyles = cn(
    "relative inline-flex items-center justify-center px-8 py-4 font-mono text-sm uppercase tracking-widest transition-colors duration-300",
    variant === "primary"
      ? "bg-electric text-white hover:bg-[#0055dd]"
      : "border border-border bg-transparent text-foreground hover:border-electric hover:text-electric",
    className
  );

  const motionProps = {
    style: { x: position.x, y: position.y },
    transition: { type: "spring" as const, stiffness: 150, damping: 15, mass: 0.1 },
  };

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        className={baseStyles}
        {...motionProps}
        whileTap={{ scale: 0.97 }}
      >
        <span className="relative z-10">{children}</span>
        {variant === "primary" && (
          <span className="absolute inset-0 bg-electric opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        )}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      className={baseStyles}
      {...motionProps}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
}
