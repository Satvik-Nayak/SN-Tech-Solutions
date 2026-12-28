"use client";

import { trackEvent } from "@/lib/analytics";

import React, { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Check,
  Copy,
  Globe,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { companyConfig } from "@/config/company";
import { SectionHeading } from "@/components/ui/section-heading";

const quoteFormSchema = z.object({
  fullName: z.string().trim().min(2, "Name or organization is required."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim().min(7, "Enter a valid phone number."),
  serviceTopic: z.string().trim().min(2, "Select a topic."),
  location: z.string().trim().min(2, "Enter your city or site location."),
  message: z.string().trim().min(10, "Describe your requirements or internship details (10+ chars)."),
  website: z.string().optional(),
});

type QuoteFormValues = z.infer<typeof quoteFormSchema>;

const isPages = process.env.NEXT_PUBLIC_GITHUB_PAGES === "1";

export function ContactQuoteSection({
  preselectedTopic,
}: {
  preselectedTopic: string | null;
}) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text?: string;
    mailto?: string;
  }>({ type: "idle" });

  const groupedServices = useMemo(() => {
    return companyConfig.verticalSummaries.map((v) => ({
      label: v.title,
      items: companyConfig.servicesCatalogue.filter((s) => s.category === v.id),
    }));
  }, []);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      serviceTopic: "General enquiry",
      website: "",
    },
  });

  useEffect(() => {
    if (preselectedTopic) {
      setValue("serviceTopic", preselectedTopic);
    }
  }, [preselectedTopic, setValue]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(companyConfig.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const onSubmit = async (values: QuoteFormValues) => {
    const mailto = `mailto:${companyConfig.email}?subject=${encodeURIComponent(
      `[${values.serviceTopic}] ${values.fullName}`
    )}&body=${encodeURIComponent(
      `Name / Organization: ${values.fullName}\nPhone: ${values.phone}\nEmail: ${values.email}\nLocation: ${values.location}\n\n${values.message}`
    )}`;

    if (isPages) {
      trackEvent("enquiry_intent");
      window.location.href = mailto;
      return;
    }

    setStatus({ type: "idle" });
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !json.ok) {
        setStatus({
          type: "error",
          text: json.error || "Unable to send via API right now.",
          mailto,
        });
        return;
      }

      trackEvent("generate_lead");
      reset();
      setStatus({
        type: "success",
        text: "Enquiry submitted! SN Tech Solutions will respond shortly.",
      });
    } catch {
      setStatus({
        type: "error",
        text: `Network error. Please email ${companyConfig.email} directly.`,
      });
    }
  };

  return (
    <>
      <section id="contact" className="sn-section sn-section-alt">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Contact"
            title="Request a quote or support"
            description="Tell us what you need, where it’s needed, and any deadlines you have. You can also call or reach us on WhatsApp."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="glass-card rounded-2xl p-5">
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">Business Email</p>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${companyConfig.email}`}
                    className="flex items-center gap-2 text-sm font-semibold sn-accent-hover"
                  >
                    <Mail className="h-4 w-4 sn-accent" />
                    {companyConfig.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium dark:border-slate-700"
                  >
                    {copiedEmail ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedEmail ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5">
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">Phone Lines</p>
                <div className="mt-1.5 space-y-1 text-sm font-semibold">
                  <a href={`tel:${companyConfig.phone.replace(/\s+/g, "")}`} className="flex items-center gap-2 sn-accent-hover">
                    <Phone className="h-4 w-4 sn-accent" />
                    {companyConfig.phone}
                  </a>
                  <a href={`tel:${companyConfig.alternatePhone.replace(/\s+/g, "")}`} className="flex items-center gap-2 sn-accent-hover">
                    <Phone className="h-4 w-4 sn-secondary-accent" />
                    {companyConfig.alternatePhone} (Alternate)
                  </a>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5">
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">Location</p>
                <p className="mt-1.5 flex items-start gap-2 text-sm font-semibold">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 sn-accent" />
                  <span>{companyConfig.headquarters}</span>
                </p>
                <p className="mt-1 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Globe className="h-3.5 w-3.5 sn-accent" />
                  Serving clients across {companyConfig.serviceCoverage}
                </p>
                <p className="mt-2 text-sm font-medium">Open daily: 9 AM–8 PM</p>
                <a href="https://www.google.com/maps/place/SN+TECH+SOLUTIONS/data=!4m2!3m1!1s0x0:0x2ff57083e70001d3" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 text-sm font-semibold sn-accent-hover">
                  <MapPin className="h-4 w-4 sn-accent" />
                  View our business on Google Maps
                </a>
              </div>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="glass-card space-y-4 rounded-3xl p-7 sm:p-8 lg:col-span-7"
              noValidate
            >
              <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...register("website")} />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="mb-1.5 block text-xs font-semibold">
                    Name / Organization
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Your name or business name"
                    {...register("fullName")}
                    className="w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80"
                  />
                  {errors.fullName ? <p className="mt-1 text-xs text-rose-500">{errors.fullName.message}</p> : null}
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-semibold">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    {...register("email")}
                    className="w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80"
                  />
                  {errors.email ? <p className="mt-1 text-xs text-rose-500">{errors.email.message}</p> : null}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+91 ..."
                    {...register("phone")}
                    className="w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80"
                  />
                  {errors.phone ? <p className="mt-1 text-xs text-rose-500">{errors.phone.message}</p> : null}
                </div>

                <div>
                  <label htmlFor="location" className="mb-1.5 block text-xs font-semibold">
                    City / Site Location
                  </label>
                  <input
                    id="location"
                    type="text"
                    placeholder="e.g., Ankola / Bengaluru"
                    {...register("location")}
                    className="w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80"
                  />
                  {errors.location ? <p className="mt-1 text-xs text-rose-500">{errors.location.message}</p> : null}
                </div>
              </div>

              <div>
                <label htmlFor="serviceTopic" className="mb-1.5 block text-xs font-semibold">
                  What can we help with?
                </label>
                <select
                  id="serviceTopic"
                  {...register("serviceTopic")}
                  className="w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80"
                >
                  <option value="General enquiry">General enquiry</option>
                  <option value="Internship enquiry">Internship enquiry</option>
                  {groupedServices.map((group) => (
                    <optgroup key={group.label} label={group.label}>
                      {group.items.map((item) => (
                        <option key={item.id} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-semibold">
                  Your message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Share project scope, support requirements, or your course & preferred internship dates..."
                  {...register("message")}
                  className="w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80"
                />
                {errors.message ? <p className="mt-1 text-xs text-rose-500">{errors.message.message}</p> : null}
              </div>

              {status.type === "success" ? (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  {status.text}
                </div>
              ) : null}

              {status.type === "error" ? (
                <div className="space-y-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-700 dark:text-amber-300">
                  <p>{status.text}</p>
                  {status.mailto ? (
                    <a href={status.mailto} className="inline-block font-semibold underline">
                      Open pre-filled enquiry in your email client &rarr;
                    </a>
                  ) : null}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl theme-action px-6 py-3 text-sm font-semibold shadow-lg transition hover:opacity-95 disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Enquiry...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>{isPages ? "Open Email Draft" : "Send Enquiry"}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      <a
        href={companyConfig.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with SN Tech Solutions on WhatsApp"
        className="fixed bottom-6 right-5 z-40 inline-flex items-center gap-2 sn-whatsapp px-4 py-3 text-xs font-bold transition hover:-translate-y-0.5"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </>
  );
}
