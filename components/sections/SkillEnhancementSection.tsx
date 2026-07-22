"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Monitor, Briefcase, Rocket, Crown, type LucideIcon } from "lucide-react";
import { SKILL_ENHANCEMENTS } from "@/data/homepage";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeLeftVariants, staggerContainer } from "@/components/ui/variants";

const iconMap: Record<string, LucideIcon> = { Monitor, Briefcase, Rocket, Crown };

export default function SkillEnhancementSection() {
  return (
    <section id="entreprise" aria-label="Strategic Skill Enhancement" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading
              title="Strategic Skill Enhancement"
              highlightWord="Skill Enhancement"
              subtitle="We bridge the gap between academic theory and industry implementation through a methodical enhancement framework."
              align="left"
              className="mb-10"
            />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
              role="list"
              aria-label="Skill enhancement target groups"
            >
              {SKILL_ENHANCEMENTS.map((item) => {
                const Icon = iconMap[item.icon] ?? Monitor;
                return (
                  <motion.div
                    key={item.id}
                    variants={fadeLeftVariants}
                    role="listitem"
                    className="flex flex-col gap-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className="flex items-center justify-center w-8 h-8 rounded-lg bg-brand-blue/10 text-brand-blue flex-shrink-0"
                        aria-hidden="true"
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-display font-semibold text-white text-sm">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-text-muted text-xs leading-relaxed pl-10">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-surface-border shadow-2xl shadow-black/30"
          >
            <Image
              src="/images/skill-enhancement.jpg"
              alt="Professional working on skill enhancement in a modern workspace"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-surface/40 via-transparent to-transparent"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
