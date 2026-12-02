"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  RotateCcw,
  Send,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useReducedMotion,
} from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { site } from "@/data/site";

type Status = "idle" | "loading" | "success";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

// ---------- Yahan se edit karo ----------
const LOCATION = "Gujranwala, Pakistan"; // sirf "Pakistan" bhi likh sakte ho
const RESPONSE_NOTE = "I usually reply within 24 hours."; // sirf wahi likho jo sach ho
const TOPICS = ["Web App", "AI Feature", "API / Backend", "Job Opportunity", "Something else"];
const MAX = 600;
// ----------------------------------------

const socials = [
  { label: "GitHub", short: "GH", href: site.github },
  { label: "LinkedIn", short: "in", href: site.linkedin },
].filter((s) => s.href && s.href !== "#");

function useKarachiTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Karachi",
      }).format(new Date());

    setTime(format());
    const id = window.setInterval(() => setTime(format()), 30000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

// ---------- Floating label field ----------
type FieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
  rows?: number;
  maxLength?: number;
  disabled?: boolean;
};

function FloatingField({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  multiline,
  rows = 5,
  maxLength,
  disabled,
}: FieldProps) {
  const [focused, setFocused] = useState(false);
  const floated = focused || value.length > 0;

  const shared = {
    id,
    name: id,
    value,
    disabled,
    maxLength,
    autoComplete,
    "aria-invalid": !!error,
    "aria-describedby": error ? `${id}-error` : undefined,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    className:
      "w-full resize-none bg-transparent px-4 pt-7 pb-3 text-sm text-text focus:outline-none disabled:opacity-60",
  };

  return (
    <div>
      <div
        className={`relative overflow-hidden rounded-xl border bg-surface/70 transition-colors duration-200 ${
          error
            ? "border-error/70"
            : focused
              ? "border-violet/60"
              : "border-outline-variant/50 hover:border-outline"
        }`}
      >
        {multiline ? (
          <textarea {...shared} rows={rows} onChange={(e) => onChange(e.target.value)} />
        ) : (
          <input {...shared} type={type} onChange={(e) => onChange(e.target.value)} />
        )}

        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-4 font-mono transition-all duration-200 ${
            floated
              ? "top-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-cyan-bright"
              : "top-4 text-sm text-outline"
          }`}
        >
          {label}
        </label>

        <motion.span
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-violet-bright to-cyan-bright"
          initial={false}
          animate={{ scaleX: focused ? 1 : 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          aria-hidden="true"
        />
      </div>

      <AnimatePresence>
        {error ? (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-1.5 text-xs text-error"
          >
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

// ---------- Success screen ----------
function SuccessView({ onReset }: { onReset: () => void }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      key="success"
      initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="flex min-h-[420px] flex-col items-center justify-center gap-5 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="relative">
        {!reduce ? (
          <span
            className="absolute inset-0 animate-ping rounded-full bg-mint/20 [animation-duration:2.4s]"
            aria-hidden="true"
          />
        ) : null}
        <svg viewBox="0 0 52 52" className="relative h-20 w-20" aria-hidden="true">
          <motion.circle
            cx="26"
            cy="26"
            r="24"
            fill="none"
            stroke="#4edea3"
            strokeWidth="2"
            initial={{ pathLength: reduce ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          <motion.path
            d="M14 27 l8 8 l16 -18"
            fill="none"
            stroke="#4edea3"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: reduce ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, delay: reduce ? 0 : 0.5, ease: "easeOut" }}
          />
        </svg>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="font-heading text-2xl font-bold text-text">Message sent</h3>
        <p className="max-w-sm text-sm leading-7 text-muted">
          Thanks for reaching out. I have received your message and will get back to you soon.
        </p>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 font-heading text-[13px] font-medium text-text transition-colors hover:border-violet/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet"
      >
        <RotateCcw size={14} aria-hidden="true" />
        Send another message
      </button>
    </motion.div>
  );
}

// ---------- Main ----------
export function Contact() {
  const reduce = useReducedMotion();
  const controls = useAnimationControls();
  const time = useKarachiTime();

  const [status, setStatus] = useState<Status>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [topic, setTopic] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  function clearError(key: keyof Errors) {
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validate(): Errors {
    const found: Errors = {};
    if (name.trim().length < 2) found.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) found.email = "Please enter a valid email address.";
    if (message.trim().length < 10) found.message = "Message should be at least 10 characters.";
    return found;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;

    const found = validate();
    setErrors(found);
    setServerError("");

    if (Object.keys(found).length > 0) {
      if (!reduce) controls.start({ x: [0, -10, 10, -6, 6, 0], transition: { duration: 0.4 } });
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: topic ? `[${topic}]\n\n${message.trim()}` : message.trim(),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Something went wrong.");
      setStatus("success");
    } catch (err) {
      setStatus("idle");
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  function reset() {
    setName("");
    setEmail("");
    setMessage("");
    setTopic(null);
    setErrors({});
    setServerError("");
    setStatus("idle");
  }

  const loading = status === "loading";

  return (
    <section
      id="contact"
      className="relative w-full overflow-x-clip px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-12"
    >
      <motion.div
        className="pointer-events-none absolute top-1/4 left-1/4 -z-10 h-[320px] w-[520px] rounded-full bg-violet-bright/15 blur-[140px]"
        animate={reduce ? undefined : { opacity: [0.6, 1, 0.6], scale: [1, 1.12, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <motion.div
        className="pointer-events-none absolute right-0 bottom-1/4 -z-10 h-[300px] w-[460px] rounded-full bg-cyan/15 blur-[130px]"
        animate={reduce ? undefined : { opacity: [1, 0.55, 1], scale: [1.1, 1, 1.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <Reveal className="mb-12 flex flex-col gap-4">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-bright">
            {"// CONTACT"}
          </span>
          <h1 className="max-w-3xl font-heading text-4xl leading-tight font-bold tracking-[-0.02em] text-text md:text-5xl lg:text-6xl">
            Let&apos;s build something{" "}
            <span className="text-accent-gradient drop-shadow-[0_0_35px_rgba(160,120,255,0.4)]">
              together
            </span>
          </h1>
          <p className="max-w-xl text-base leading-7 text-muted md:text-lg">
            Have a project or an opportunity in mind? Send me a message and tell me what you want to build.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left column */}
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            <Reveal>
              <div className="glass-card rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-3 w-3 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-mint" />
                  </span>
                  <p className="font-heading text-base font-semibold text-text">
                    Available for new projects
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2">
                    <MapPin size={14} className="shrink-0 text-cyan-bright" aria-hidden="true" />
                    <span className="truncate font-mono text-xs text-muted">{LOCATION}</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2">
                    <Clock size={14} className="shrink-0 text-cyan-bright" aria-hidden="true" />
                    <span className="font-mono text-xs text-muted">
                      {time ? `${time} PKT` : "PKT"}
                    </span>
                  </div>
                </div>

                {RESPONSE_NOTE ? (
                  <p className="mt-3 text-sm text-outline">{RESPONSE_NOTE}</p>
                ) : null}
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="glass-card group flex items-center gap-4 rounded-2xl p-4 transition-colors hover:border-violet/40">
                <a
                  href={`mailto:${site.email}`}
                  className="flex min-w-0 flex-1 items-center gap-4 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet/15 text-violet-soft transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <Mail size={20} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-outline">
                      Email
                    </span>
                    <span className="block truncate text-sm text-text">{site.email}</span>
                  </span>
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet ${
                    copied
                      ? "border-mint/50 bg-mint/10 text-mint-bright"
                      : "border-outline-variant/40 bg-surface-highest text-muted hover:border-violet/40 hover:text-violet-soft"
                  }`}
                >
                  {copied ? "Copied" : "Copy"}
                  {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                </button>
              </div>
            </Reveal>

            {socials.map((social, i) => (
              <Reveal key={social.label} delay={0.14 + i * 0.06}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card group flex items-center gap-4 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan/10 font-heading text-sm font-bold text-cyan-bright transition-transform duration-300 group-hover:scale-110">
                    {social.short}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-outline">
                      Find me on
                    </span>
                    <span className="block text-sm text-text">{social.label}</span>
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-outline transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-bright"
                    aria-hidden="true"
                  />
                </a>
              </Reveal>
            ))}
          </div>

          {/* Right column: message window */}
          <Reveal className="min-w-0 lg:col-span-7" delay={0.1}>
            <motion.div
              animate={controls}
              className="overflow-hidden rounded-3xl border border-violet/30 bg-canvas/90 shadow-[0_0_30px_rgba(160,120,255,0.2),0_0_60px_rgba(76,215,246,0.1)] backdrop-blur-xl"
            >
              <div className="flex items-center gap-2 border-b border-outline-variant/40 bg-surface-high/90 px-5 py-3">
                <span className="h-3 w-3 rounded-full bg-error/90" aria-hidden="true" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/90" aria-hidden="true" />
                <span className="h-3 w-3 rounded-full bg-mint-bright/90" aria-hidden="true" />
                <span className="ml-2 truncate font-mono text-xs font-medium text-text">
                  new-message.ts
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <SuccessView onReset={reset} />
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={onSubmit}
                      noValidate
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col gap-5"
                    >
                      <fieldset className="flex flex-col gap-3" disabled={loading}>
                        <legend className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-outline">
                          What is this about? <span className="text-outline/60">(optional)</span>
                        </legend>
                        <div className="flex flex-wrap gap-2">
                          {TOPICS.map((t) => {
                            const on = topic === t;
                            return (
                              <button
                                key={t}
                                type="button"
                                aria-pressed={on}
                                onClick={() => setTopic(on ? null : t)}
                                className={`relative rounded-full border px-4 py-2 font-mono text-xs font-semibold tracking-[0.04em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet ${
                                  on
                                    ? "border-transparent text-canvas"
                                    : "border-outline-variant/50 bg-white/5 text-muted hover:border-violet/40 hover:text-text"
                                }`}
                              >
                                {on ? (
                                  <motion.span
                                    layoutId="contact-topic"
                                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-bright via-violet-soft to-cyan-bright shadow-[0_0_20px_rgba(160,120,255,0.4)]"
                                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                  />
                                ) : null}
                                <span className="relative z-10">{t}</span>
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <FloatingField
                          id="name"
                          label="Your name"
                          value={name}
                          autoComplete="name"
                          disabled={loading}
                          error={errors.name}
                          onChange={(v) => {
                            setName(v);
                            clearError("name");
                          }}
                        />
                        <FloatingField
                          id="email"
                          label="Your email"
                          type="email"
                          value={email}
                          autoComplete="email"
                          disabled={loading}
                          error={errors.email}
                          onChange={(v) => {
                            setEmail(v);
                            clearError("email");
                          }}
                        />
                      </div>

                      <div>
                        <FloatingField
                          id="message"
                          label="Tell me about your project"
                          value={message}
                          multiline
                          rows={6}
                          maxLength={MAX}
                          disabled={loading}
                          error={errors.message}
                          onChange={(v) => {
                            setMessage(v);
                            clearError("message");
                          }}
                        />
                        <p
                          className={`mt-1.5 text-right font-mono text-[11px] ${
                            message.length > MAX - 60 ? "text-yellow-400" : "text-outline"
                          }`}
                        >
                          {message.length}/{MAX}
                        </p>
                      </div>

                      <AnimatePresence>
                        {serverError ? (
                          <motion.p
                            role="alert"
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="rounded-lg border border-error/40 bg-error/10 px-4 py-3 text-sm text-error"
                          >
                            {serverError} You can also email me directly at {site.email}.
                          </motion.p>
                        ) : null}
                      </AnimatePresence>

                      <button
                        type="submit"
                        disabled={loading}
                        className="group/send inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-violet-bright via-violet-soft to-cyan-bright px-8 py-4 font-heading text-[13px] font-semibold text-canvas shadow-[0_0_30px_rgba(160,120,255,0.4)] transition-[filter,transform] hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                      >
                        {loading ? (
                          <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                        ) : (
                          <Send
                            size={16}
                            className="transition-transform duration-300 group-hover/send:-translate-y-0.5 group-hover/send:translate-x-1"
                            aria-hidden="true"
                          />
                        )}
                        {loading ? "Sending..." : "Send Message"}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}