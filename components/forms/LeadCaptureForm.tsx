"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { leadFormSchema, type LeadFormValues } from "@/lib/validations";
import { ORGANIZATION_SIZE_OPTIONS } from "@/constants/site";
import Button from "@/components/ui/Button";
import { cn } from "@/utils/cn";

type FormState = "idle" | "loading" | "success" | "error";

interface FieldProps {
  label: string;
  id: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}

function Field({ label, id, error, required, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-medium text-text-secondary"
      >
        {label}
        {required && (
          <span className="text-brand-blue ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-center gap-1.5 text-xs text-red-400"
        >
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

const inputBase =
  "w-full px-3.5 py-2.5 rounded-lg bg-surface border border-surface-border text-white text-sm placeholder:text-text-muted focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors duration-200 disabled:opacity-50";

export default function LeadCaptureForm() {
  const [formState, setFormState] = useState<FormState>("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
  });

  const onSubmit = async (data: LeadFormValues) => {
    setFormState("loading");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Server error");

      setFormState("success");
      toast.success("Message sent!", {
        description: "Our team will reach out within 24 hours.",
      });
      reset();

      // Reset to idle after 4 seconds
      setTimeout(() => setFormState("idle"), 4000);
    } catch {
      setFormState("error");
      toast.error("Something went wrong", {
        description: "Please try again or email us directly.",
      });
      setTimeout(() => setFormState("idle"), 3000);
    }
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {formState === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center gap-4 py-14 text-center"
          >
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20">
              <CheckCircle className="w-8 h-8 text-green-400" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display font-bold text-white text-xl mb-1">
                Message Sent!
              </h3>
              <p className="text-text-secondary text-sm">
                Our team will get back to you within 24 hours.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            aria-label="Contact and lead capture form"
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            <Field
              label="Full Name"
              id="fullName"
              error={errors.fullName?.message}
              required
            >
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                aria-required="true"
                aria-describedby={errors.fullName ? "fullName-error" : undefined}
                className={cn(
                  inputBase,
                  errors.fullName && "border-red-500 focus:border-red-500 focus:ring-red-500"
                )}
                placeholder="Jane Smith"
                disabled={formState === "loading"}
                {...register("fullName")}
              />
            </Field>

            <Field
              label="Company Name"
              id="companyName"
              error={errors.companyName?.message}
              required
            >
              <input
                id="companyName"
                type="text"
                autoComplete="organization"
                aria-required="true"
                aria-describedby={errors.companyName ? "companyName-error" : undefined}
                className={cn(
                  inputBase,
                  errors.companyName && "border-red-500 focus:border-red-500 focus:ring-red-500"
                )}
                placeholder="Acme Corp"
                disabled={formState === "loading"}
                {...register("companyName")}
              />
            </Field>

            <Field
              label="Work Email"
              id="workEmail"
              error={errors.workEmail?.message}
              required
            >
              <input
                id="workEmail"
                type="email"
                autoComplete="email"
                aria-required="true"
                aria-describedby={errors.workEmail ? "workEmail-error" : undefined}
                className={cn(
                  inputBase,
                  errors.workEmail && "border-red-500 focus:border-red-500 focus:ring-red-500"
                )}
                placeholder="jane@acme.com"
                disabled={formState === "loading"}
                {...register("workEmail")}
              />
            </Field>

            <Field
              label="Phone Number"
              id="phoneNumber"
              error={errors.phoneNumber?.message}
              required
            >
              <input
                id="phoneNumber"
                type="tel"
                autoComplete="tel"
                aria-required="true"
                aria-describedby={errors.phoneNumber ? "phoneNumber-error" : undefined}
                className={cn(
                  inputBase,
                  errors.phoneNumber && "border-red-500 focus:border-red-500 focus:ring-red-500"
                )}
                placeholder="+1 555 000 0000"
                disabled={formState === "loading"}
                {...register("phoneNumber")}
              />
            </Field>

            <Field
              label="Organization Size"
              id="organizationSize"
              error={errors.organizationSize?.message}
              required
            >
              <select
                id="organizationSize"
                aria-required="true"
                aria-describedby={
                  errors.organizationSize ? "organizationSize-error" : undefined
                }
                className={cn(
                  inputBase,
                  "appearance-none cursor-pointer",
                  errors.organizationSize &&
                    "border-red-500 focus:border-red-500 focus:ring-red-500"
                )}
                disabled={formState === "loading"}
                defaultValue=""
                {...register("organizationSize")}
              >
                <option value="" disabled>
                  Select size
                </option>
                {ORGANIZATION_SIZE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt} employees
                  </option>
                ))}
              </select>
            </Field>

            <Field
              label="Message"
              id="message"
              error={errors.message?.message}
              required
            >
              <textarea
                id="message"
                rows={4}
                aria-required="true"
                aria-describedby={errors.message ? "message-error" : undefined}
                className={cn(
                  inputBase,
                  "resize-none sm:col-span-2",
                  errors.message && "border-red-500 focus:border-red-500 focus:ring-red-500"
                )}
                placeholder="Tell us about your team's learning goals..."
                disabled={formState === "loading"}
                {...register("message")}
              />
            </Field>

            <div className="sm:col-span-2 flex justify-center pt-2">
              <Button
                type="submit"
                size="lg"
                loading={formState === "loading"}
                className="min-w-[180px]"
                aria-label={
                  formState === "loading" ? "Sending your message..." : "Submit enquiry form"
                }
              >
                {formState === "loading" ? "Sending…" : "Send Message"}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
