"use client";

import { motion } from "framer-motion";
import {
  MapPin, Bot, Users, BarChart2, Settings, Globe, TrendingUp, Sparkles,
  type LucideIcon,
} from "lucide-react";
import { DOMAIN_CARDS } from "@/data/homepage";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeUpVariants, staggerContainerFast } from "@/components/ui/variants";
import { cn } from "@/utils/cn";

const iconMap: Record<string, LucideIcon> = {
  MapPin, Bot, Users, BarChart2, Settings, Globe, TrendingUp, Sparkles,
};

export default function DomainSection() {
  return (
    <section id="programs" aria-label="Domain Expertise" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Domain Expertise"
          highlightWord="Expertise"
          subtitle="Strategic programs designed to lead market shifts."
          align="left"
          className="mb-12"
        />

        <motion.div
          variants={staggerContainerFast}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          role="list"
          aria-label="Domain expertise areas"
        >
          {DOMAIN_CARDS.map((card) => {
            const Icon = iconMap[card.icon] ?? Sparkles;
            const isCustom = card.id === "custom";

            return (
              <motion.div
                key={card.id}
                variants={fadeUpVariants}
                role="listitem"
                className={cn(
                  "group relative flex flex-col gap-3 p-5 rounded-xl border border-surface-border transition-all duration-300 cursor-default",
                  isCustom
                    ? "bg-brand-blue/5 border-brand-blue/30 hover:border-brand-blue/60 hover:bg-brand-blue/10"
                    : "bg-surface-card hover:bg-surface-elevated hover:border-brand-blue/30"
                )}
              >
                <div
                  className={cn(
                    "flex items-center justify-center w-9 h-9 rounded-lg transition-colors",
                    isCustom
                      ? "bg-brand-blue/20 text-brand-blue"
                      : "bg-surface-elevated text-brand-blue group-hover:bg-brand-blue/10"
                  )}
                  aria-hidden="true"
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white text-sm mb-1">
                    {card.title}
                  </h3>
                  <p className="text-text-muted text-xs leading-relaxed">
                    {card.description}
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
