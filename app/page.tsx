import { Suspense, lazy } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import DomainSection from "@/components/sections/DomainSection";

// Lazy-load below-the-fold sections for performance
const CourseSegmentSection = lazy(
  () => import("@/components/sections/CourseSegmentSection")
);
const SkillEnhancementSection = lazy(
  () => import("@/components/sections/SkillEnhancementSection")
);
const ProcessSection = lazy(
  () => import("@/components/sections/ProcessSection")
);
const FAQSection = lazy(() => import("@/components/sections/FAQSection"));
const TestimonialsSection = lazy(
  () => import("@/components/sections/TestimonialsSection")
);
const CTASection = lazy(() => import("@/components/sections/CTASection"));

function SectionSkeleton() {
  return (
    <div
      className="py-24 animate-pulse"
      aria-hidden="true"
      role="presentation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-8 bg-surface-elevated rounded-lg w-64 mx-auto mb-4" />
        <div className="h-4 bg-surface-elevated rounded w-80 mx-auto" />
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-[100] bg-brand-blue text-white px-4 py-2 rounded-lg font-medium focus:outline-none"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1}>
        {/* Critical above-the-fold — eager */}
        <HeroSection />
        <StatsSection />
        <DomainSection />

        {/* Below-fold — lazy */}
        <Suspense fallback={<SectionSkeleton />}>
          <CourseSegmentSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <SkillEnhancementSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <ProcessSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <FAQSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <TestimonialsSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <CTASection />
        </Suspense>
      </main>

      <Footer />
    </>
  );
}
