"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { COURSE_SEGMENTS } from "@/data/homepage";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeInScaleVariants, staggerContainer } from "@/components/ui/variants";

export default function CourseSegmentSection() {
  return (
    <section
      id="resources"
      aria-label="Tailored Course Segmentation"
      className="py-24 bg-surface-card border-y border-surface-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Tailored Course Segmentation"
          highlightWord="Course Segmentation"
          subtitle="Flexible paths for diverse organizational needs."
          className="mb-14"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          role="list"
          aria-label="Course segmentation types"
        >
          {COURSE_SEGMENTS.map((segment) => (
            <motion.div
              key={segment.id}
              variants={fadeInScaleVariants}
              role="listitem"
              className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-surface-border cursor-pointer"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.25 }}
            >
              <Image
                src={segment.image}
                alt={segment.alt}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-brand-blue text-[10px] font-semibold uppercase tracking-widest mb-1">
                  {segment.category}
                </p>
                <h3 className="font-display font-bold text-white text-lg leading-tight">
                  {segment.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
