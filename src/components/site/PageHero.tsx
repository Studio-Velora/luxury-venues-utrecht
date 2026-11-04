import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
  size?: "full" | "large" | "compact";
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, subtitle, image, size = "large", children }: Props) {
  return (
    <section
      className={cn(
        "relative flex items-end overflow-hidden",
        size === "full" && "min-h-svh",
        size === "large" && "min-h-[78svh]",
        size === "compact" && "min-h-[52svh]",
      )}
    >
      {image ? (
        <motion.img
          src={image}
          alt=""
          aria-hidden
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
          width={1600}
          height={1008}
        />
      ) : (
        <div className="absolute inset-0 bg-card" aria-hidden />
      )}
      <div className="bg-hero-overlay absolute inset-0" aria-hidden />
      <div className="container-lux relative z-10 pb-20 pt-40 md:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          {eyebrow && <p className="eyebrow mb-6">{eyebrow}</p>}
          <h1 className="text-4xl text-foreground sm:text-6xl md:text-7xl lg:text-8xl">{title}</h1>
          <div className="gold-rule mt-8 w-28" />
          {subtitle && (
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-foreground/80 md:text-xl">{subtitle}</p>
          )}
          {children && <div className="mt-10 flex flex-wrap gap-4">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
