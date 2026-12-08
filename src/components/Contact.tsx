import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Github,
  Info,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    type: 'sent' | 'mailto-ready' | 'error';
    text: string;
    mailtoHref?: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!values.email.trim() || !EMAIL_REGEX.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      next.subject = 'Please enter a brief subject (at least 3 characters).';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim());
    const body = encodeURIComponent(
      `Hi Riya,\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyMessage = async () => {
    const formatted = `To: ${PERSONAL_INFO.email}\nSubject: ${form.subject}\nFrom: ${form.name} (${form.email})\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be unavailable in insecure contexts
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitResult(null);

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (PERSONAL_INFO.contactFormEndpoint) {
      try {
        setSubmitting(true);
        const response = await fetch(PERSONAL_INFO.contactFormEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(form),
        });
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        setSubmitResult({
          type: 'sent',
          text: 'Your message has been delivered via the configured email service.',
        });
        setForm({ name: '', email: '', subject: '', message: '' });
      } catch {
        setSubmitResult({
          type: 'error',
          text: 'Could not reach the configured email service. Please try emailing directly.',
          mailtoHref: buildMailtoHref(),
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // No backend/email endpoint configured: never fake a submission success.
    // Instead, prepare a real mailto draft and let the user launch their email client or copy it.
    const mailtoHref = buildMailtoHref();
    window.location.href = mailtoHref;
    setSubmitResult({
      type: 'mailto-ready',
      text: 'Form validated! Because no backend email endpoint is configured yet, your default email app has been opened with a pre-filled draft (or you can copy the message below).',
      mailtoHref,
    });
  };

  return (
    <section id="contact" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Build Something Together."
          description="I'm always open to interesting projects, internship opportunities, collaborations and conversations about technology."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Links */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-4"
          >
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="group flex items-center gap-4 p-5 rounded-2xl glass-card hover:border-blue-500/45 transition-all"
            >
              <span className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Mail className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Email
                </p>
                <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate">
                  {PERSONAL_INFO.email}
                </p>
              </div>
            </a>

            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-5 rounded-2xl glass-card hover:border-blue-500/45 transition-all"
            >
              <span className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Linkedin className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  LinkedIn
                </p>
                <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate">
                  linkedin.com/in/riyadv/
                </p>
              </div>
            </a>

            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-5 rounded-2xl glass-card hover:border-violet-500/45 transition-all"
            >
              <span className="w-12 h-12 rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Github className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  GitHub
                </p>
                <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate">
                  github.com/2005riyadav-sys
                </p>
              </div>
            </a>
          </motion.div>

          {/* Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl glass-card"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`w-full px-4 py-3 rounded-xl text-sm bg-white/90 dark:bg-slate-900/80 text-slate-900 dark:text-white border focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-colors ${
                      errors.name
                        ? 'border-rose-500'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 text-xs text-rose-500 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`w-full px-4 py-3 rounded-xl text-sm bg-white/90 dark:bg-slate-900/80 text-slate-900 dark:text-white border focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-colors ${
                      errors.email
                        ? 'border-rose-500'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 text-xs text-rose-500 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship inquiry, project collaboration, or hello"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`w-full px-4 py-3 rounded-xl text-sm bg-white/90 dark:bg-slate-900/80 text-slate-900 dark:text-white border focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-colors ${
                    errors.subject
                      ? 'border-rose-500'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    className="mt-1.5 text-xs text-rose-500 flex items-center gap-1"
                  >
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share what you'd like to discuss..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`w-full px-4 py-3 rounded-xl text-sm bg-white/90 dark:bg-slate-900/80 text-slate-900 dark:text-white border focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-colors resize-y ${
                    errors.message
                      ? 'border-rose-500'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 text-xs text-rose-500 flex items-center gap-1"
                  >
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.message}
                  </p>
                )}
              </div>

              {submitResult && (
                <div
                  role="status"
                  className={`p-4 rounded-xl text-xs sm:text-sm border space-y-2 ${
                    submitResult.type === 'error'
                      ? 'bg-rose-500/10 border-rose-500/25 text-rose-600 dark:text-rose-300'
                      : submitResult.type === 'sent'
                        ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-700 dark:text-emerald-300'
                        : 'bg-blue-500/10 border-blue-500/25 text-blue-700 dark:text-blue-300'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <Info className="w-4 h-4 shrink-0 mt-0.5" />
                    <p>{submitResult.text}</p>
                  </div>
                  {submitResult.mailtoHref && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <a
                        href={submitResult.mailtoHref}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-500 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Open Email Draft
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/80 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy Message
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 disabled:opacity-60 shadow-lg shadow-blue-600/25 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
