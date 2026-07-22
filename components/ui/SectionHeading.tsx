"use client";

import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

interface SectionHeadingProps {
  title: string;
  highlightWord?: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  title,
  highlightWord,
  subtitle,
  align = "center",
  className,
}: SectionHeadingProps) {
  const titleParts = highlightWord ? title.split(highlightWord) : [title];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">
        {highlightWord && titleParts.length > 1 ? (
          <>
            {titleParts[0]}
            <span className="text-gradient-blue">{highlightWord}</span>
            {titleParts[1]}
          </>
        ) : (
          title
        )}
      </h2>
      {subtitle && (
        <p className="text-text-secondary text-base max-w-xl">{subtitle}</p>
      )}
    </motion.div>
  );
}
