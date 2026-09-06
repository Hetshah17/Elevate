import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ContactFormData } from '../types';
import { PROJECT_TYPES } from '../data/agencyData';

interface ContactSectionProps {
  initialService?: string;
  initialMessage?: string;
}

const ease = [0.16, 1, 0.3, 1] as const;

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialService,
  initialMessage,
}) => {
  const reduceMotion = useReducedMotion();
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    projectType: PROJECT_TYPES[0],
    message: '',
    newsletter: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (initialService) {
      const match = PROJECT_TYPES.find((type) => {
        const firstWord = initialService.toLowerCase().split(' ')[0];
        if (['ai', 'rag', 'machine', 'voice', 'computer', 'document', 'integration'].includes(firstWord)) {
          return type === 'AI / Automation Integration';
        }
        if (['custom', 'saas', 'web', 'mobile', 'frontend', 'backend', 'devops', 'cloud'].includes(firstWord)) {
          return type === 'SaaS Product Development';
        }
        if (['data', 'business', 'power', 'real-time', 'etl', 'dashboard'].includes(firstWord)) {
          return type === 'Full Technical Audit';
        }
        return type.toLowerCase().includes(firstWord);
      });
      setFormData((prev) => ({
        ...prev,
        projectType: match ?? prev.projectType,
        message: `Interested in: ${initialService}. Let's discuss our requirements.`,
      }));
    }
  }, [initialService]);

  useEffect(() => {
    if (initialMessage) {
      setFormData((prev) => ({
        ...prev,
        message: prev.message ? `${prev.message}\n\n${initialMessage}` : initialMessage,
      }));
    }
  }, [initialMessage]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!formData.name.trim()) nextErrors.name = 'Please provide your name';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      nextErrors.email = 'Valid email required';
    }
    if (!formData.message.trim() || formData.message.length < 10) {
      nextErrors.message = 'Please describe your project (at least 10 characters)';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setSubmitError('Form is not configured. Please try again later.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Elevate inquiry — ${formData.projectType}`,
          from_name: formData.name.trim(),
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim() || 'Not provided',
          projectType: formData.projectType,
          message: formData.message.trim(),
          newsletter: formData.newsletter ? 'Yes' : 'No',
          replyto: formData.email.trim(),
        }),
      });

      const result = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to send inquiry');
      }

      setIsSubmitted(true);
    } catch {
      setSubmitError('Something went wrong sending your inquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="contact-section relative isolate overflow-hidden bg-surface-container-lowest py-20 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-px bg-outline/10" />
        <div className="hero-noise absolute inset-0 opacity-[0.18]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-12 gap-x-gutter gap-y-12 px-margin-mobile lg:gap-y-0 lg:px-margin-desktop">
        <div className="col-span-12 lg:col-span-5 lg:pr-8">
          <motion.p
            className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-primary/70"
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease }}
          >
            Contact
          </motion.p>
          <motion.h2
            className="section-display text-on-surface"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.04, ease }}
          >
            Ready to start
            <br className="hidden sm:block" /> a project?
          </motion.h2>
          <motion.p
            className="mt-4 max-w-[40ch] text-[15px] leading-[1.7] text-on-surface-variant"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.08, ease }}
          >
            Tell us what you&apos;re building and the outcome you need. An engineering lead will
            reply within 24 hours.
          </motion.p>

          <motion.ul
            className="mt-8 space-y-3 border-t border-outline/10 pt-7"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.12, ease }}
          >
            {[
              'AI agents & automation',
              'Enterprise platforms',
              'Cloud & infrastructure',
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-[13px] text-on-surface-variant"
              >
                <span className="h-1 w-1 rounded-full bg-[#0B9C4A]/70" aria-hidden="true" />
                {item}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          className="col-span-12 lg:col-span-7"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, delay: 0.1, ease }}
        >
          {isSubmitted ? (
            <div className="contact-panel contact-panel--success" role="status">
              <span
                className="material-symbols-outlined mb-3 text-[28px] text-[#0B9C4A]"
                aria-hidden="true"
              >
                check_circle
              </span>
              <h3 className="font-display text-[1.25rem] font-medium tracking-[-0.02em] text-on-surface">
                Inquiry received
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-on-surface-variant">
                Thank you. We&apos;ll review your brief and respond within 24 hours
                {formData.email ? (
                  <>
                    {' '}
                    at <span className="text-on-surface">{formData.email}</span>
                  </>
                ) : null}
                .
              </p>
            </div>
          ) : (
            <form className="contact-panel space-y-8" onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="contact-field">
                  <label htmlFor="full-name" className="contact-label">
                    Full Name
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="contact-input"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="contact-error">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className="contact-field">
                  <label htmlFor="email" className="contact-label">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="jane@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="contact-input"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="contact-error">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="phone" className="contact-label">
                  Phone <span className="font-normal text-on-surface-variant">(optional)</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="contact-input"
                />
              </div>

              <div className="contact-field relative">
                <label htmlFor="project-type" className="contact-label">
                  Project Type
                </label>
                <select
                  id="project-type"
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="contact-input appearance-none pr-8"
                >
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                <span
                  className="material-symbols-outlined pointer-events-none absolute bottom-3 right-0 text-[18px] text-outline/50"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </div>

              <div className="contact-field">
                <label htmlFor="message" className="contact-label">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={3}
                  placeholder="What are you building, and what does success look like?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="contact-input resize-none"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="contact-error">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitError ? (
                <p className="contact-error" role="alert">
                  {submitError}
                </p>
              ) : null}

              <div className="flex flex-col items-start justify-between gap-5 border-t border-outline/10 pt-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2.5">
                  <input
                    id="newsletter"
                    type="checkbox"
                    checked={formData.newsletter}
                    onChange={(e) =>
                      setFormData({ ...formData, newsletter: e.target.checked })
                    }
                    className="contact-check"
                  />
                  <label
                    htmlFor="newsletter"
                    className="cursor-pointer text-[13px] text-on-surface-variant"
                  >
                    Occasional product updates
                  </label>
                </div>
                <button type="submit" disabled={isSubmitting} className="contact-submit group">
                  {isSubmitting ? 'Sending…' : 'Send inquiry'}
                  <span
                    className="material-symbols-outlined text-[17px] transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
