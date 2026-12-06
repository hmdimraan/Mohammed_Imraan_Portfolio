"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { Card } from "@/components/ui/Card";
import { ResumeDownloadButton } from "@/components/ui/ResumeDownloadButton";
import { MagneticAction } from "@/components/ui/MagneticAction";
import { Footer } from "@/components/layout/Footer";

interface ContactSectionProps {
  onBackToTop: () => void;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  companyUrl: string;
}

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  companyUrl: "",
};

const EMAIL_PATTERN =
  /^[^\s@<>()[\]\\,;:"\r\n]+@[^\s@<>()[\]\\,;:"\r\n]+\.[^\s@<>()[\]\\,;:"\r\n]{2,}$/;

export function ContactSection({ onBackToTop }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const verifiedSocials = PROFILE_DATA.socials.filter(
    (social): social is { id: "linkedin" | "github" | "leetcode"; label: string; url: string } =>
      Boolean(social.url),
  );

  const telUrl = `tel:${PROFILE_DATA.phone}`;

  const handleCopy = async (field: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const validateClient = (form: FormValues): Record<string, string> => {
    const errors: Record<string, string> = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (name.length < 2 || name.length > 100) {
      errors.name = "Please enter a valid name (2–100 characters).";
    }
    if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (subject.length < 3 || subject.length > 150) {
      errors.subject = "Please enter a subject (3–150 characters).";
    }
    if (message.length < 10 || message.length > 4000) {
      errors.message = "Please enter a message (10–4000 characters).";
    }

    return errors;
  };

  const handleChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (submitStatus?.type === "error") {
      setSubmitStatus(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current || isSubmitting) return;

    setSubmitStatus(null);
    const clientErrors = validateClient(values);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setSubmitStatus({
        type: "error",
        text: "Please complete all required fields before sending.",
      });
      return;
    }

    submittingRef.current = true;
    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          companyUrl: values.companyUrl,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors && typeof data.fieldErrors === "object") {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitStatus({
          type: "error",
          text:
            data.error ||
            "Unable to deliver message right now. Your inputs have been preserved.",
        });
        return;
      }

      setValues(INITIAL_VALUES);
      setFieldErrors({});
      setSubmitStatus({
        type: "success",
        text: data.message || "Message sent successfully. Thank you for reaching out.",
      });
    } catch {
      setSubmitStatus({
        type: "error",
        text: "Network error while sending message. Your entered details have been preserved.",
      });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <SectionContainer
      id="contact"
      slideNumber="09"
      eyebrow="Contact"
      title="Let's Connect"
      subtitle="Send a message directly to my inbox for software engineering internships, full-stack roles, or applied AI collaborations."
      className="pb-12 sm:pb-16"
    >
      <Card highlighted className="relative overflow-hidden p-6 sm:p-8 lg:p-10">
        {/* Subtle studio glow */}
        <div
          aria-hidden="true"
          className="aura-pulse pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.18),rgba(139,30,63,0.14)_45%,transparent_72%)] blur-3xl"
        />

        <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Details, Phone, Resume & Social Links */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <p className="font-ui text-xs tracking-[0.28em] text-[#F97316] uppercase">
                  Direct Inbox
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 break-all font-mono text-sm font-semibold text-[#F5F0EB] sm:text-base">
                    <Mail className="h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                    <span>{PROFILE_DATA.email}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy("email", PROFILE_DATA.email)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#25232B] bg-[#08080B] px-2.5 py-1 font-mono text-[11px] text-[#A19FA8] transition-colors hover:border-[#F97316]/70 hover:text-[#F5F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                  >
                    {copiedField === "email" ? (
                      <>
                        <Check className="h-3 w-3 text-[#F97316]" aria-hidden="true" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 text-[#F97316]" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="border-t border-[#25232B] pt-5">
                <p className="font-ui text-xs tracking-[0.26em] text-[#F97316] uppercase">
                  Phone
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={telUrl}
                    className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-[#F5F0EB] transition-colors hover:text-[#FDBA74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] sm:text-base"
                  >
                    <Phone className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                    <span>{PROFILE_DATA.phone}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy("phone", PROFILE_DATA.phone)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#25232B] bg-[#08080B] px-2.5 py-1 font-mono text-[11px] text-[#A19FA8] transition-colors hover:border-[#F97316]/70 hover:text-[#F5F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                  >
                    {copiedField === "phone" ? (
                      <>
                        <Check className="h-3 w-3 text-[#F97316]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 text-[#F97316]" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="border-t border-[#25232B] pt-5">
                <p className="font-ui mb-3 text-xs tracking-[0.26em] text-[#76747E] uppercase">
                  Resume Document
                </p>
                <ResumeDownloadButton
                  resumePdfUrl={PROFILE_DATA.resumePdfUrl}
                  resumeFileName={PROFILE_DATA.resumeFileName}
                  variant="secondary"
                />
              </div>
            </div>

            {verifiedSocials.length > 0 ? (
              <div className="border-t border-[#25232B] pt-5">
                <p className="font-ui mb-3 text-xs tracking-[0.26em] text-[#76747E] uppercase">
                  Social Profiles
                </p>
                <div className="flex flex-wrap gap-2">
                  {verifiedSocials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-ui inline-flex items-center gap-1.5 rounded-lg border border-[#25232B] bg-[#08080B] px-3.5 py-2 text-xs tracking-[0.18em] text-[#F5F0EB] uppercase transition-colors hover:border-[#F97316]/70 hover:text-[#FDBA74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {/* Right Column: Primary Server-Side Contact Form */}
          <div className="border-t border-[#25232B] pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <div className="mb-5">
              <p className="font-ui text-xs tracking-[0.26em] text-[#F97316] uppercase">
                Recruiter &amp; Engineering Inquiry
              </p>
              <h3 className="mt-1 text-lg font-bold text-[#F5F0EB] sm:text-xl">
                Send a Direct Message
              </h3>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Honeypot anti-spam trap */}
              <div className="sr-only pointer-events-none" aria-hidden="true">
                <label htmlFor="contact-company-url">Company URL</label>
                <input
                  id="contact-company-url"
                  name="companyUrl"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.companyUrl}
                  onChange={(e) => handleChange("companyUrl", e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-ui mb-1.5 block text-xs tracking-[0.2em] text-[#A19FA8] uppercase"
                  >
                    Name <span className="text-[#F97316]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Your full name"
                    value={values.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                    className={`w-full rounded-lg border bg-[#060506] px-3.5 py-2.5 text-sm text-[#F5F0EB] placeholder-[#5F5D66] transition-colors focus:border-[#F97316] focus:outline-none focus:ring-1 focus:ring-[#F97316] ${
                      fieldErrors.name ? "border-red-500/80" : "border-[#25232B]"
                    }`}
                  />
                  {fieldErrors.name ? (
                    <p id="contact-name-error" className="mt-1 text-xs text-red-400">
                      {fieldErrors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-ui mb-1.5 block text-xs tracking-[0.2em] text-[#A19FA8] uppercase"
                  >
                    Email <span className="text-[#F97316]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={values.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                    className={`w-full rounded-lg border bg-[#060506] px-3.5 py-2.5 text-sm text-[#F5F0EB] placeholder-[#5F5D66] transition-colors focus:border-[#F97316] focus:outline-none focus:ring-1 focus:ring-[#F97316] ${
                      fieldErrors.email ? "border-red-500/80" : "border-[#25232B]"
                    }`}
                  />
                  {fieldErrors.email ? (
                    <p id="contact-email-error" className="mt-1 text-xs text-red-400">
                      {fieldErrors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="font-ui mb-1.5 block text-xs tracking-[0.2em] text-[#A19FA8] uppercase"
                >
                  Subject <span className="text-[#F97316]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={150}
                  placeholder="Role, opportunity, or project inquiry"
                  value={values.subject}
                  onChange={(e) => handleChange("subject", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={fieldErrors.subject ? "contact-subject-error" : undefined}
                  className={`w-full rounded-lg border bg-[#060506] px-3.5 py-2.5 text-sm text-[#F5F0EB] placeholder-[#5F5D66] transition-colors focus:border-[#F97316] focus:outline-none focus:ring-1 focus:ring-[#F97316] ${
                    fieldErrors.subject ? "border-red-500/80" : "border-[#25232B]"
                  }`}
                />
                {fieldErrors.subject ? (
                  <p id="contact-subject-error" className="mt-1 text-xs text-red-400">
                    {fieldErrors.subject}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="font-ui mb-1.5 block text-xs tracking-[0.2em] text-[#A19FA8] uppercase"
                >
                  Message <span className="text-[#F97316]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  maxLength={4000}
                  placeholder="Share details about the opportunity, engineering team, or collaboration..."
                  value={values.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                  className={`w-full resize-y rounded-lg border bg-[#060506] px-3.5 py-2.5 text-sm leading-relaxed text-[#F5F0EB] placeholder-[#5F5D66] transition-colors focus:border-[#F97316] focus:outline-none focus:ring-1 focus:ring-[#F97316] ${
                    fieldErrors.message ? "border-red-500/80" : "border-[#25232B]"
                  }`}
                />
                {fieldErrors.message ? (
                  <p id="contact-message-error" className="mt-1 text-xs text-red-400">
                    {fieldErrors.message}
                  </p>
                ) : null}
              </div>

              {submitStatus ? (
                <div
                  role={submitStatus.type === "error" ? "alert" : "status"}
                  aria-live="polite"
                  className={`flex items-start gap-2.5 rounded-lg border px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                    submitStatus.type === "success"
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                      : "border-red-500/45 bg-red-500/10 text-red-200"
                  }`}
                >
                  {submitStatus.type === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                  )}
                  <span>{submitStatus.text}</span>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="font-mono text-[11px] text-[#76747E]">
                  Delivered server-side to {PROFILE_DATA.email}
                </p>

                <MagneticAction>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-[#060506] shadow-[0_12px_30px_-10px_rgba(249,115,22,0.75)] transition-colors hover:bg-[#FB923C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </MagneticAction>
              </div>
            </form>
          </div>
        </div>
      </Card>

      <Footer onBackToTop={onBackToTop} />
    </SectionContainer>
  );
}
