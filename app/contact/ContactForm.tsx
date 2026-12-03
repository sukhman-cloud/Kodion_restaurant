'use client';

import { useState, useCallback, useRef, FormEvent } from 'react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  company: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, opts: { action: string }) => Promise<string>;
    };
  }
}

/*
 * reCAPTCHA v3 is lazy-loaded. Its ~150KB+ of Google JavaScript (plus the
 * external connection it opens) is fetched only once the visitor actually
 * engages with the form — never on initial page load or during hydration.
 * This replaces the global <GoogleReCaptchaProvider>, which loaded eagerly.
 */
let recaptchaLoader: Promise<void> | null = null;

function loadRecaptcha(): Promise<void> {
  if (!RECAPTCHA_SITE_KEY) return Promise.resolve();
  if (recaptchaLoader) return recaptchaLoader;
  recaptchaLoader = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      recaptchaLoader = null;
      reject(new Error('reCAPTCHA failed to load'));
    };
    document.head.appendChild(script);
  });
  return recaptchaLoader;
}

async function getRecaptchaToken(action: string): Promise<string> {
  if (!RECAPTCHA_SITE_KEY) return '';
  await loadRecaptcha();
  return new Promise<string>((resolve, reject) => {
    const grecaptcha = window.grecaptcha;
    if (!grecaptcha) {
      reject(new Error('reCAPTCHA unavailable'));
      return;
    }
    grecaptcha.ready(() => {
      grecaptcha
        .execute(RECAPTCHA_SITE_KEY as string, { action })
        .then(resolve)
        .catch(reject);
    });
  });
}

/* Inline SVG icons — avoids shipping the react-icons runtime to this route. */
function PaperPlaneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="1em" height="1em" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true">
      <path d="M476 3.2L12.5 270.6c-18.1 10.4-15.8 35.6 2.2 43.2L121 358.4l287.3-253.2c5.5-4.9 13.3 2.6 8.6 8.3L176 407v80.5c0 23.6 28.5 32.9 42.5 15.8L282 426l124.6 52.2c14.2 6 30.4-2.9 33-18.2l72-432C515 7.8 493.3-6.8 476 3.2z" />
    </svg>
  );
}

function CheckCircleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="1em" height="1em" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true">
      <path d="M504 256c0 137-111 248-248 248S8 393 8 256 119 8 256 8s248 111 248 248zM227.3 387.3l184-184c6.2-6.2 6.2-16.4 0-22.6l-22.6-22.6c-6.2-6.2-16.4-6.2-22.6 0L216 308.1l-70.1-70.1c-6.2-6.2-16.4-6.2-22.6 0l-22.6 22.6c-6.2 6.2-6.2 16.4 0 22.6l104 104c6.2 6.2 16.4 6.2 22.6 0z" />
    </svg>
  );
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    company: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const warmed = useRef(false);

  // Warm up reCAPTCHA the moment the visitor engages with the form, so the
  // token is ready by the time they submit — without it touching page load.
  const warmRecaptcha = useCallback(() => {
    if (warmed.current) return;
    warmed.current = true;
    loadRecaptcha().catch(() => {
      warmed.current = false;
    });
  }, []);

  const validateForm = useCallback((): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-()]+$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.company.trim()) {
      newErrors.company = 'Company is required';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      if (!validateForm()) {
        return;
      }

      setIsSubmitting(true);
      setSubmitError(null);

      try {
        let recaptchaToken = '';
        try {
          recaptchaToken = await getRecaptchaToken('contact_form');
        } catch {
          // reCAPTCHA is best-effort — never block a genuine submission on it.
        }

        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...formData, recaptchaToken }),
        });

        const data = await res.json();

        if (!res.ok || !data.success) {
          setSubmitError(data.message ?? 'Something went wrong. Please try again.');
          return;
        }

        setSubmitSuccess(true);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '', company: '' });

        setTimeout(() => setSubmitSuccess(false), 5000);
      } catch {
        setSubmitError('Network error. Please check your connection and try again.');
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData, validateForm],
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="bg-white dark:bg-black p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Send us a Message
      </h2>
      <div>
        {submitError && (
          <div className="animate-fade-in mb-6 flex items-start gap-4 p-5 rounded-xl border border-red-200 bg-gradient-to-r from-red-50 to-rose-50 shadow-sm">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-red-100">
              <span className="text-red-600 text-lg font-bold">!</span>
            </div>
            <div>
              <p className="text-red-800 font-semibold">Failed to Send</p>
              <p className="text-sm text-red-700 mt-1">{submitError}</p>
            </div>
          </div>
        )}
        {submitSuccess && (
          <div className="animate-fade-in mb-6 flex items-start gap-4 p-5 rounded-xl border border-green-200 bg-gradient-to-r from-green-50 to-emerald-50 shadow-sm backdrop-blur-sm">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-100">
              <CheckCircleIcon className="text-green-600 text-lg" />
            </div>

            <div>
              <p className="text-green-800 font-semibold">
                Message Sent Successfully
              </p>
              <p className="text-sm text-green-700 mt-1">
                Thank you for reaching out! Our team will get back to you within one business day.
              </p>
            </div>
          </div>
        )}
        <form
          onSubmit={handleSubmit}
          onFocus={warmRecaptcha}
          onPointerDown={warmRecaptcha}
          className="space-y-6"
        >
          {/* Name & Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Your Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg bg-white/50 dark:bg-gray-800/50 text-gray-900 dark:text-white backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all ${
                  errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="Your name"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg  bg-white/50 dark:bg-gray-800/50 text-gray-900 dark:text-white backdrop-blur-sm  focus:ring-2 focus:ring-primary-500 transition-all ${
                  errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                  }`}
                placeholder="your@email.com"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Phone Number
              </label>

              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg bg-white/50 dark:bg-gray-800/50 text-gray-900 dark:text-white backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all ${
                  errors.phone ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="+91 1234567890"
              />
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
            </div>
            <div>
              <label htmlFor="company" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Company Name
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all  ${errors.company ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`}
                placeholder="Your Company"
              />
              {errors.company && (
                <p className="text-red-500 text-sm mt-1">{errors.company}</p>
              )}
            </div>
          </div>

          {/* Subject */}
          <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Subject *
          </label>

            <select
              id="subject"
              name="subject"
              required
              value={formData.subject}
              onChange={handleChange}
              title="Select a subject"
              className={`w-full px-4 py-3 rounded-lg border bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
                errors.subject ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
              }`}
            >
              <option value="">Select a subject</option>
              <option value="web-development">Web Development</option>
              <option value="mobile-app">Mobile App Development</option>
              <option value="ai-development">AI Development</option>
              <option value="design">Design Services</option>
              <option value="hire-developers">Hire Developers</option>
              <option value="general">General Inquiry</option>
            </select>

            {errors.subject && (
              <p className="text-red-500 text-sm mt-1">{errors.subject}</p>
            )}
          </div>
          {/* Message */}
          <div>
            <label htmlFor='message' className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Message *
            </label>

            <textarea
              id="message"
              name="message"
              required
              value={formData.message}
              onChange={handleChange}
              rows={5}
              className={`w-full px-4 py-3 border rounded-lg bg-white/50 dark:bg-gray-800/50 text-gray-900 dark:text-white backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all resize-none ${
                errors.message ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
              }`}
              placeholder="Tell us about your project..."
            />
            {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="relative w-full py-4 rounded-lg font-semibold inline-flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:hover:scale-100"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 group-hover:scale-110 transition-transform duration-300" />
            <span className="relative z-10 text-white flex items-center gap-2">
              {isSubmitting ? (
                <>
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <PaperPlaneIcon className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </span>
          </button>
          <p className="text-center text-xs text-gray-500 dark:text-gray-500 mt-3">
            We typically respond within 24 hours on business days. We offer free initial consultations for all new projects.
          </p>
        </form>
      </div>
    </div>
  );
}
