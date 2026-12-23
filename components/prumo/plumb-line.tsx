"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type PlumbLineProps = {
  /** Inclinação em graus. Sem valor, o fio balança até parar no eixo. */
  angle?: number;
  className?: string;
};

export function PlumbLine({ angle, className }: PlumbLineProps) {
  const reduced = useReducedMotion();
  const settle = angle === undefined;
  return (
    <motion.div
      aria-hidden
      className={cn("pointer-events-none flex origin-top flex-col items-center", className)}
      initial={settle && !reduced ? { rotate: 11 } : false}
      animate={{ rotate: settle ? (reduced ? 0 : [11, -7.5, 5, -3, 1.6, -0.7, 0]) : angle }}
      transition={
        settle
          ? { duration: 5.2, ease: "easeInOut" }
          : { type: "spring", stiffness: 60, damping: 7 }
      }
    >
      <span className="w-px flex-1 bg-primary" />
      <svg viewBox="0 0 28 60" className="h-14 w-7 shrink-0">
        <path d="M9 0h10v7H9z" fill="#8f6d38" />
        <path d="M3 7h22l-4 31-7 22-7-22z" fill="#ddb067" />
        <path d="M14 7h11l-4 31-7 22z" fill="#b98d49" />
      </svg>
    </motion.div>
  );
}
