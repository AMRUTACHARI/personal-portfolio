"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { profileConfig } from "@/data/profile";
import { contactSchema } from "@/lib/validations/contact";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactFormSection({ compact = false }: { compact?: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [missingEnv, setMissingEnv] = useState<string[]>([]);
  const [emailConfigured, setEmailConfigured] = useState<boolean | null>(null);
  const [dbConfigured, setDbConfigured] = useState<boolean | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/contact")
      .then((res) => res.json())
      .then(
        (data: {
          configured?: boolean;
          emailConfigured?: boolean;
          dbConfigured?: boolean;
          missingEnv?: string[];
        }) => {
          if (cancelled) return;
          const isReady = data.emailConfigured ?? data.configured ?? false;
          setEmailConfigured(isReady);
          setDbConfigured(data.dbConfigured ?? false);
          if (!isReady && Array.isArray(data.missingEnv)) {
            setMissingEnv(data.missingEnv);
          }
        }
      )
      .catch(() => {
        // Ignore silent status check errors
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const buildMailtoHref = () => {
    const mailSubject = subject.trim() || "Portfolio Inquiry";
    const bodyLines = [
      name.trim() ? `From: ${name.trim()}${email.trim() ? ` (${email.trim()})` : ""}` : "",
      "",
      message.trim(),
    ]
      .filter((l, idx, arr) => l !== "" || (idx > 0 && idx < arr.length - 1))
      .join("\n");
    return `mailto:${profileConfig.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(bodyLines)}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileConfig.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard unsupported
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setServerMessage("");

    const parsed = contactSchema.safeParse({
      name,
      email,
      subject,
      message,
      website,
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        missingEnv?: string[];
      };

      if (!response.ok || !payload.ok) {
        setStatus("error");
        if (Array.isArray(payload.missingEnv) && payload.missingEnv.length > 0) {
          setMissingEnv(payload.missingEnv);
        }
        setServerMessage(
          payload.error ||
            "Unable to deliver your message right now. Please check configuration or try again later."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        payload.message || "Thank you! Your message has been saved and delivered."
      );
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setServerMessage("Network error while sending message. Please try again.");
    }
  };

  return (
    <section
      className={
        compact
          ? "mx-auto max-w-6xl px-4 pb-28 pt-20 sm:px-8 sm:py-24"
          : "mx-auto max-w-6xl px-4 pb-28 pt-28 sm:px-8 sm:pb-24 sm:pt-36"
      }
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Heading + Direct Contact Info */}
        <div className="lg:col-span-5">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-green)]" />
            <span>{profileConfig.availability}</span>
          </div>

          <h1 className="text-section font-editorial font-semibold text-[var(--text-primary)]">
            Let&apos;s build something incredible together.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Whether you&apos;re hiring for a frontend or full-stack internship, collaborating on an
            AI product prototype, or just want to say hello—send a note below.
          </p>

          {/* Copy Email Card */}
          <div className="mt-8 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
              Direct Email
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <a
                href={`mailto:${profileConfig.email}`}
                className="flex min-w-0 items-center gap-2 break-all text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-orange)] sm:text-base"
              >
                <Mail className="h-4 w-4 shrink-0 text-[var(--accent-orange)]" />
                <span>{profileConfig.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-orange)]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent-green)]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            {profileConfig.socials.github.configured ? (
              <a
                href={profileConfig.socials.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-orange)]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            ) : (
              <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 text-xs text-[var(--text-secondary)]">
                <p className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                  <Github className="h-4 w-4" /> GitHub
                </p>
                <p className="mt-1">Add URL in profile.ts</p>
              </div>
            )}

            {profileConfig.socials.linkedin.configured ? (
              <a
                href={profileConfig.socials.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-orange)]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            ) : (
              <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 text-xs text-[var(--text-secondary)]">
                <p className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </p>
                <p className="mt-1">Add URL in profile.ts</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Validated Backend Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-card sm:p-8"
          >
            {/* Honeypot hidden input */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent-orange)] focus:outline-none"
                />
                {fieldErrors.name && (
                  <p className="mt-1 text-xs text-red-500">{fieldErrors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent-orange)] focus:outline-none"
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-xs text-red-500">{fieldErrors.email}</p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Internship opportunity / Project collaboration"
                className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent-orange)] focus:outline-none"
              />
              {fieldErrors.subject && (
                <p className="mt-1 text-xs text-red-500">{fieldErrors.subject}</p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, idea, or timeline..."
                className="w-full resize-y rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent-orange)] focus:outline-none"
              />
              {fieldErrors.message && (
                <p className="mt-1 text-xs text-red-500">{fieldErrors.message}</p>
              )}
            </div>

            {/* Animated Status Banner */}
            <AnimatePresence>
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[var(--accent-green)]/40 bg-[var(--accent-green)]/10 p-4 text-sm text-[var(--text-primary)]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-green)]" />
                  <p>{serverMessage}</p>
                </motion.div>
              )}

              {missingEnv.length > 0 && status !== "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 rounded-2xl border border-[#F59563]/50 bg-[var(--accent-soft)] p-4 text-sm text-[var(--text-primary)]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-orange)]" />
                    <div className="space-y-2">
                      <p className="font-semibold">
                        Direct email via Mail App ready — optional server setup needed for 1-click web send
                      </p>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {serverMessage ? (
                          serverMessage
                        ) : (
                          <>
                            Add{" "}
                            <code className="font-mono text-[var(--text-primary)]">
                              {missingEnv.join(", ")}
                            </code>{" "}
                            to <code className="font-mono">.env.local</code> to deliver messages directly to{" "}
                            <code className="font-mono text-[var(--text-primary)]">{profileConfig.email}</code>{" "}
                            without leaving this page (Supabase archival is optional).
                          </>
                        )}
                      </p>
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex touch-manipulation items-center gap-1.5 rounded-full bg-[var(--bg-button)] px-4 py-2 text-xs font-semibold text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-orange)] hover:text-[#141819]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open Mail App to Send Now</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}

              {status === "error" && missingEnv.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 flex flex-col gap-2.5 rounded-2xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-[var(--text-primary)]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                    <p>{serverMessage}</p>
                  </div>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex w-fit touch-manipulation items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-orange)]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[var(--accent-orange)]" />
                    <span>Send via Mail App instead</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                {emailConfigured
                  ? dbConfigured
                    ? "Validated via Zod · Emailed via Resend · Saved to Supabase"
                    : "Validated via Zod · Direct email via Resend"
                  : "Validated via Zod · Direct Mail App or Resend API"}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={buildMailtoHref()}
                  className="inline-flex touch-manipulation items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-orange)] sm:text-sm"
                >
                  <Mail className="h-3.5 w-3.5 text-[var(--accent-orange)]" />
                  <span>Direct Email</span>
                </a>

                <MagneticButton
                  type="submit"
                  disabled={status === "submitting"}
                  className="touch-manipulation rounded-full bg-[var(--bg-button)] px-6 py-3 text-sm font-semibold text-[var(--bg-primary)] hover:bg-[var(--accent-orange)] hover:text-[#141819] sm:px-7"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </MagneticButton>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
