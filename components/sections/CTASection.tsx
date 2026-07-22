import Link from "next/link";
import { ArrowRight, MessageSquare } from "lucide-react";
import Button from "@/components/ui/Button";
import LeadCaptureForm from "@/components/forms/LeadCaptureForm";

export default function CTASection() {
  return (
    <>
      {/* Blue CTA banner */}
      <section
        id="cta"
        aria-label="Ready to scale your team's expertise"
        className="py-20 bg-brand-blue relative overflow-hidden"
      >
        {/* Subtle pattern */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.2) 0%, transparent 50%)",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Ready to scale your<br />team&rsquo;s expertise?
          </h2>
          <p className="text-white/75 text-base sm:text-lg mb-10 max-w-lg mx-auto">
            Get expert guidance tailored to your business. Join 200+ companies
            already training with Accredian.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-white text-brand-blue hover:bg-white/90 shadow-xl shadow-black/20"
            >
              <Link href="#contact" className="flex items-center gap-2">
                Contact Us Now
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Button>
            <button className="inline-flex items-center gap-2.5 px-7 py-3.5 text-base font-medium text-white border border-white/30 hover:border-white/60 rounded-lg transition-all duration-200 hover:bg-white/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              Talk to an Expert
            </button>
          </div>
        </div>
      </section>

      {/* Lead capture form section */}
      <section
        id="contact"
        aria-label="Contact form"
        className="py-24 bg-surface border-t border-surface-border"
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold text-white mb-3">
              Get in Touch
            </h2>
            <p className="text-text-secondary text-base">
              Fill in your details and we&rsquo;ll connect you with the right team.
            </p>
          </div>
          <div className="p-6 sm:p-8 rounded-2xl bg-surface-card border border-surface-border shadow-2xl shadow-black/30">
            <LeadCaptureForm />
          </div>
        </div>
      </section>
    </>
  );
}
