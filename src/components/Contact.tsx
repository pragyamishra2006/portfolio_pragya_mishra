import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '../data/portfolio';

interface ContactProps {
  onDownloadResume: () => void;
  onUnconfiguredLink: (label: string, hint: string) => void;
}

interface FormValues {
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

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact({
  onDownloadResume,
  onUnconfiguredLink,
}: ContactProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'info' | 'success' | 'error';
    title: string;
    detail: string;
  } | null>(null);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (form: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject.';
    }
    if (form.message.trim().length < 15) {
      next.message = 'Please include a message of at least 15 characters.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (statusMessage) setStatusMessage(null);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.socials.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setStatusMessage({
        type: 'info',
        title: SITE_CONFIG.socials.email,
        detail: 'Clipboard access was blocked. You can copy the email address directly.',
      });
    }
  };

  const handleCopyMessage = async () => {
    const formatted = `To: ${SITE_CONFIG.socials.email}\nFrom: ${values.name.trim()} (${values.email.trim()})\nSubject: ${values.subject.trim()}\n\n${values.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2400);
    } catch {
      setStatusMessage({
        type: 'error',
        title: 'Clipboard unavailable',
        detail:
          'Your browser blocked clipboard access. Please copy the message directly from the fields above.',
      });
    }
  };

  const handleOpenEmailApp = () => {
    const mailtoUrl = `mailto:${encodeURIComponent(
      SITE_CONFIG.socials.email
    )}?subject=${encodeURIComponent(
      values.subject.trim()
    )}&body=${encodeURIComponent(
      `Hi Pragya,\n\n${values.message.trim()}\n\nBest regards,\n${values.name.trim()}\n${values.email.trim()}`
    )}`;
    window.location.href = mailtoUrl;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatusMessage({
        type: 'error',
        title: 'Please check the highlighted fields',
        detail: 'All fields are required before sending your message.',
      });
      return;
    }

    if (SITE_CONFIG.contactFormEndpoint) {
      setSubmitting(true);
      setStatusMessage(null);
      try {
        const res = await fetch(SITE_CONFIG.contactFormEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            _subject: `Portfolio Inquiry: ${values.subject.trim()}`,
            message: values.message.trim(),
            _template: 'table',
          }),
        });

        const data = await res.json().catch(() => null);
        if (!res.ok || (data && data.success === 'false')) {
          throw new Error(data?.message || `HTTP ${res.status}`);
        }

        setStatusMessage({
          type: 'success',
          title: 'Message sent to Pragya Mishra',
          detail:
            'Thank you for reaching out! Your message has been submitted to pragya.mishra.0806@gmail.com.',
        });
        setValues({ name: '', email: '', subject: '', message: '' });
      } catch {
        setStatusMessage({
          type: 'error',
          title: 'Could not send directly right now',
          detail:
            'Direct form delivery is temporarily unavailable. Click "Open in Email App" below to send straight to pragya.mishra.0806@gmail.com, or copy your message.',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setStatusMessage({
      type: 'info',
      title: 'Ready to send via email',
      detail: `Send your validated message directly to ${SITE_CONFIG.socials.email} using the button below.`,
    });
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 relative overflow-hidden"
    >
      {/* Warm Soft Peach Closing Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#fcf8f3] via-[#fae7d7]/75 to-[#f6dcc5]/85"
      />

      <div className="max-w-6xl mx-auto px-6">
        <div className="rounded-[2.25rem] bg-[#fffdf9] border border-[#1d1714]/8 shadow-[0_32px_70px_-34px_rgba(122,52,20,0.28)] p-7 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Closing Headline & Links */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-7"
          >
            <div>
              <p className="font-mono text-sm font-medium text-[#b5421c] mb-3">
                08 · Contact
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#1d1714] leading-[1.06]">
                Have an interesting problem?{' '}
                <span className="text-[#c44a22]">Let&apos;s build something.</span>
              </h2>
              <p className="mt-4 text-base text-[#5b4e45] leading-relaxed">
                Open to software engineering internships, AI/ML collaborations,
                and thoughtful engineering conversations.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="rounded-2xl bg-[#fcf6ef] hover:bg-[#fbe8da] border border-[#1d1714]/8 px-4 py-3.5 flex items-center justify-between gap-3 transition-colors">
                <a
                  href={`mailto:${SITE_CONFIG.socials.email}`}
                  className="flex items-center gap-3.5 min-w-0 flex-1"
                >
                  <Mail className="w-4 h-4 text-[#c44a22] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-[#7a685b]">Email</p>
                    <p className="text-sm font-medium text-[#1d1714] truncate">
                      {SITE_CONFIG.socials.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="w-8 h-8 rounded-full bg-white border border-[#1d1714]/10 text-[#5b4e45] hover:text-[#c44a22] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <a
                href={SITE_CONFIG.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-[#fcf6ef] hover:bg-[#fbe8da] border border-[#1d1714]/8 px-4 py-3.5 flex items-center gap-3.5 transition-colors"
              >
                <Github className="w-4 h-4 text-[#1d1714] shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] font-mono text-[#7a685b]">GitHub</p>
                  <p className="text-sm font-medium text-[#1d1714] truncate">
                    github.com/pragyamishra2006
                  </p>
                </div>
              </a>

              {SITE_CONFIG.socials.linkedin ? (
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl bg-[#fcf6ef] hover:bg-[#fbe8da] border border-[#1d1714]/8 px-4 py-3.5 flex items-center gap-3.5 transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#c44a22] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-[#7a685b]">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-[#1d1714] truncate">
                      linkedin.com/in/pragya-mishra
                    </p>
                  </div>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    onUnconfiguredLink(
                      'LinkedIn Profile',
                      'Set SITE_CONFIG.socials.linkedin in src/data/portfolio.ts to activate your LinkedIn link.'
                    )
                  }
                  className="w-full text-left rounded-2xl bg-[#fcf6ef] hover:bg-[#fbe8da] border border-[#1d1714]/8 px-4 py-3.5 flex items-center gap-3.5 transition-colors cursor-pointer"
                >
                  <Linkedin className="w-4 h-4 text-[#c44a22] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-[#7a685b]">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-[#1d1714] truncate">
                      Add URL in src/data/portfolio.ts
                    </p>
                  </div>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#1d1714] bg-[#fbe8da] hover:bg-[#f6d6bf] rounded-full transition-colors cursor-pointer min-h-[44px]"
            >
              <Download className="w-4 h-4 text-[#c44a22]" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </motion.div>

          {/* Right Contact Form */}
          <motion.form
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-semibold text-[#1d1714] mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={values.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full px-4 py-3 rounded-2xl bg-[#fcf8f3] border border-[#1d1714]/12 text-sm text-[#1d1714] placeholder:text-[#8f7e72] focus:outline-none focus:border-[#c44a22] focus:ring-2 focus:ring-[#c44a22]/15 transition-colors min-h-[46px]"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-[#b42318] font-medium">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-semibold text-[#1d1714] mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full px-4 py-3 rounded-2xl bg-[#fcf8f3] border border-[#1d1714]/12 text-sm text-[#1d1714] placeholder:text-[#8f7e72] focus:outline-none focus:border-[#c44a22] focus:ring-2 focus:ring-[#c44a22]/15 transition-colors min-h-[46px]"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-[#b42318] font-medium">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-sm font-semibold text-[#1d1714] mb-2"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={values.subject}
                onChange={(e) => handleChange('subject', e.target.value)}
                placeholder="Internship opportunity / Project collaboration"
                aria-invalid={Boolean(errors.subject)}
                className="w-full px-4 py-3 rounded-2xl bg-[#fcf8f3] border border-[#1d1714]/12 text-sm text-[#1d1714] placeholder:text-[#8f7e72] focus:outline-none focus:border-[#c44a22] focus:ring-2 focus:ring-[#c44a22]/15 transition-colors min-h-[46px]"
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-[#b42318] font-medium">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-semibold text-[#1d1714] mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={values.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Tell me about the problem, team, or project..."
                aria-invalid={Boolean(errors.message)}
                className="w-full px-4 py-3 rounded-2xl bg-[#fcf8f3] border border-[#1d1714]/12 text-sm text-[#1d1714] placeholder:text-[#8f7e72] focus:outline-none focus:border-[#c44a22] focus:ring-2 focus:ring-[#c44a22]/15 transition-colors resize-y"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-[#b42318] font-medium">
                  {errors.message}
                </p>
              )}
            </div>

            {statusMessage && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-2xl border p-4 text-sm space-y-3 ${
                  statusMessage.type === 'success'
                    ? 'border-emerald-600/25 bg-emerald-50 text-emerald-950'
                    : statusMessage.type === 'error'
                      ? 'border-rose-600/25 bg-rose-50 text-rose-950'
                      : 'border-[#c44a22]/25 bg-[#fcf2ea] text-[#1d1714]'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {statusMessage.type === 'success' ? (
                    <Check className="w-4 h-4 mt-0.5 text-emerald-700 shrink-0" />
                  ) : (
                    <AlertCircle
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        statusMessage.type === 'error'
                          ? 'text-rose-700'
                          : 'text-[#c44a22]'
                      }`}
                    />
                  )}
                  <div>
                    <p className="font-semibold">{statusMessage.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#5b4e45]">
                      {statusMessage.detail}
                    </p>
                  </div>
                </div>

                {(statusMessage.type === 'info' ||
                  statusMessage.type === 'error') && (
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleOpenEmailApp}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#c44a22] hover:bg-[#a63a17] rounded-full transition-colors cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#1d1714] bg-white border border-[#1d1714]/12 hover:bg-[#f5e7da] rounded-full transition-colors cursor-pointer"
                    >
                      {copiedMsg ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#c44a22] hover:bg-[#a63a17] disabled:opacity-60 rounded-full shadow-[0_14px_30px_-12px_rgba(196,74,34,0.5)] transition-all cursor-pointer min-h-[48px]"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>

              <a
                href={`mailto:${SITE_CONFIG.socials.email}`}
                className="text-xs font-medium text-[#5b4e45] hover:text-[#c44a22] transition-colors"
              >
                Or email directly → {SITE_CONFIG.socials.email}
              </a>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
