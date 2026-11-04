import { useRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import { useRouterState } from "@tanstack/react-router";

/** Soft fade between pages; the first server-rendered paint is not animated. */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const first = useRef(true);
  const animate = !first.current;
  first.current = false;

  return (
    <motion.main
      key={pathname}
      initial={animate ? { opacity: 0, y: 14 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-svh"
    >
      {children}
    </motion.main>
  );
}
