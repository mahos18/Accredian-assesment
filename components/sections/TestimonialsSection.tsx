"use client";

import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/data/homepage";
import SectionHeading from "@/components/ui/SectionHeading";
import StarRating from "@/components/ui/StarRating";
import { fadeUpVariants, staggerContainer } from "@/components/ui/variants";

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-label="Trusted by Market Leaders"
      className="py-24 bg-surface-card border-y border-surface-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Trusted by Market Leaders"
          highlightWord="Market Leaders"
          className="mb-14"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          role="list"
          aria-label="Customer testimonials"
        >
          {TESTIMONIALS.map((t) => (
            <motion.article
              key={t.id}
              variants={fadeUpVariants}
              role="listitem"
              aria-label={`Testimonial from ${t.company}`}
              className="flex flex-col gap-5 p-6 rounded-2xl bg-surface border border-surface-border hover:border-brand-blue/30 transition-colors duration-300"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-surface-elevated border border-surface-border text-white font-bold text-sm font-display">
                  {t.company.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.company}</p>
                  <p className="text-text-muted text-xs">{t.tagline}</p>
                </div>
              </div>
              <blockquote className="text-text-secondary text-sm leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <StarRating rating={t.rating} />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
