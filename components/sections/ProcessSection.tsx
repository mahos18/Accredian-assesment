"use client";

import { motion } from "framer-motion";
import { Search, Map, CheckCircle, type LucideIcon } from "lucide-react";
import { PROCESS_STEPS } from "@/data/homepage";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeUpVariants, staggerContainerSlow } from "@/components/ui/variants";

const iconMap: Record<string, LucideIcon> = { Search, Map, CheckCircle };

export default function ProcessSection() {
  return (
    <section
      id="how-we-deliver"
      aria-label="How We Deliver Results"
      className="py-24 bg-surface-card border-y border-surface-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="How We Deliver Results" className="mb-16" />

        <motion.div
          variants={staggerContainerSlow}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="relative grid grid-cols-1 md:grid-cols-3 gap-8"
          role="list"
          aria-label="Three-step delivery process"
        >
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-10 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-px bg-gradient-to-r from-transparent via-brand-blue/40 to-transparent"
          />

          {PROCESS_STEPS.map((step, index) => {
            const Icon = iconMap[step.icon] ?? CheckCircle;
            return (
              <motion.div
                key={step.id}
                variants={fadeUpVariants}
                role="listitem"
                className="flex flex-col items-center text-center gap-5"
              >
                <div
                  className="relative flex items-center justify-center w-12 h-12 rounded-full bg-surface-elevated border border-surface-border text-text-secondary text-sm font-bold z-10"
                  aria-label={`Step ${index + 1}`}
                >
                  <span>{step.number}</span>
                </div>
                <div className="flex flex-col items-center gap-3 p-6 rounded-xl bg-surface border border-surface-border w-full">
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-lg bg-brand-blue/10 text-brand-blue"
                    aria-hidden="true"
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-semibold text-white text-base">
                    {step.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
