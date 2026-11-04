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

/**
 * Light split hero: copy on cream on the left, photograph bleeding to the right edge.
 * The photo starts below the header so the transparent navigation always sits on cream.
 */
export function PageHero({ eyebrow, title, subtitle, image, size = "large", children }: Props) {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div
        className={cn(
          "container-lux grid items-center gap-12 pb-16 pt-32 lg:gap-16 lg:pb-20 lg:pt-36",
          image && "lg:grid-cols-2",
          size === "full" && "lg:min-h-svh",
          size === "large" && "lg:min-h-[80svh]",
          size === "compact" && "lg:min-h-[58svh]",
        )}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-3xl"
        >
          {eyebrow && <p className="eyebrow mb-6">{eyebrow}</p>}
          <h1 className="text-4xl text-foreground sm:text-6xl lg:text-7xl xl:text-8xl">{title}</h1>
          <div className="gold-rule mt-8 w-28" />
          {subtitle && (
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-xl">{subtitle}</p>
          )}
          {children && <div className="mt-10 flex flex-wrap gap-4">{children}</div>}
        </motion.div>

        {image && (
          <div className="relative aspect-[4/3] overflow-hidden lg:absolute lg:bottom-0 lg:right-0 lg:top-24 lg:aspect-auto lg:w-[48%]">
            <motion.img
              src={image}
              alt=""
              aria-hidden
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full object-cover"
              width={1600}
              height={1008}
            />
          </div>
        )}
      </div>
    </section>
  );
}
