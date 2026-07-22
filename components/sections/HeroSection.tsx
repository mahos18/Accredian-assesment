"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Hero — Next-Gen Expertise For Your Enterprise"
      className="relative min-h-[calc(100vh-3.5rem)] flex items-center pt-14 overflow-hidden bg-surface"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-hero-grid bg-grid opacity-40 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-brand-blue/5 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse" />
                Enterprise Section
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight"
            >
              Next-Gen{" "}
              <span className="text-gradient-blue">Expertise</span>
              <br />
              For Your Enterprise
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-text-secondary text-base sm:text-lg leading-relaxed max-w-md"
            >
              Scale high-performance teams with our industry-led strategic skill
              enhancement programs designed for the modern tech landscape.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3"
            >
              <Button size="lg" className="group">
                <Link href="#contact" className="flex items-center gap-2">
                  Get Started
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
              <button
                className="inline-flex items-center gap-2.5 px-5 py-3 text-sm text-text-secondary hover:text-white border border-surface-border hover:border-brand-blue/40 rounded-lg transition-all duration-200 hover:bg-surface-elevated active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                aria-label="Watch product demo video"
              >
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10">
                  <Play className="w-3 h-3 fill-white text-white ml-0.5" aria-hidden="true" />
                </span>
                Watch Demo
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, x: 24 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
            className="relative w-full aspect-[4/3] lg:aspect-[3/2] rounded-2xl overflow-hidden border border-surface-border shadow-2xl shadow-black/40"
          >
            <Image
              src="/images/hero-team.jpg"
              alt="Enterprise team collaborating in a modern tech workspace"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-tr from-surface/60 via-transparent to-transparent"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
