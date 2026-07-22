"use client";

import { motion } from "framer-motion";
import { STATS } from "@/data/homepage";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeUpVariants, staggerContainer } from "@/components/ui/variants";

export default function StatsSection() {
  return (
    <section
      id="track-record"
      aria-label="Our Track Record"
      className="py-20 bg-surface border-b border-surface-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Track Record"
          subtitle="Precision-engineered growth across the globe."
          className="mb-14"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-surface-border rounded-2xl overflow-hidden"
          role="list"
          aria-label="Key statistics"
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUpVariants}
              role="listitem"
              className="flex flex-col items-center justify-center gap-2 py-12 px-6 bg-surface-card hover:bg-surface-elevated transition-colors duration-200"
            >
              <span
                className="font-display text-5xl sm:text-6xl font-bold text-gradient-blue"
                aria-label={stat.value}
              >
                {stat.value}
              </span>
              <span className="text-text-secondary text-sm font-medium uppercase tracking-wider text-center">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
