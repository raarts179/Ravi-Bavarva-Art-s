import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
} from 'lucide-react';
import { getWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import { OrnamentDivider } from './ui/BrandMarks';

const easeOutLuxury = [0.22, 1, 0.36, 1] as const;

interface ContactProps {
  selectedService: string;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export const Contact: React.FC<ContactProps> = ({ selectedService }) => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    service: selectedService || SITE_CONFIG.contactSection.serviceOptions[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync service dropdown whenever a Creation card or Gallery piece triggers an inquiry
  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({ ...prev, service: selectedService }));
      setSubmitted(false);
    }
  }, [selectedService]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitsOnly = data.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.message.trim() || data.message.trim().length < 12) {
      nextErrors.message =
        'Share a few details about your piece, size, or target date (at least 12 characters).';
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  const handleReset = () => {
    setValues({
      name: '',
      phone: '',
      email: '',
      service: selectedService || SITE_CONFIG.contactSection.serviceOptions[0],
      message: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  const customWhatsappSummary = getWhatsAppUrl(
    `Hello ${SITE_CONFIG.brand.name} Studio, my name is ${values.name || 'a collector'}. I am inquiring about ${values.service}: ${values.message}`
  );

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0B0B0C] py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="studio-spotlight pointer-events-none absolute inset-x-0 top-0 h-80"
      />

      <div className="relative mx-auto grid max-w-[1260px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Studio Contact Details & Social Circles */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: easeOutLuxury }}
          className="flex flex-col justify-between lg:col-span-5"
        >
          <div>
            <h2 className="font-serif text-4xl font-normal tracking-wide text-white sm:text-[46px]">
              {SITE_CONFIG.contactSection.heading}
            </h2>
            <OrnamentDivider align="left" className="my-5" />
            <p className="max-w-[46ch] text-[15.5px] leading-[1.75] text-white/70">
              {SITE_CONFIG.contactSection.subtitle}
            </p>

            {/* Structured Contact List */}
            <div className="mt-8 space-y-5">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="group flex items-center gap-4 text-white/85 transition-colors hover:text-white"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.02] text-[#CFC6B8] transition-colors group-hover:border-white/55">
                  <Phone className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <div>
                  <span className="block text-xs tracking-wide text-white/45">
                    Call Studio
                  </span>
                  <span className="text-[15px] tabular-nums">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 text-white/85 transition-colors hover:text-white"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.02] text-[#CFC6B8] transition-colors group-hover:border-white/55">
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <div>
                  <span className="block text-xs tracking-wide text-white/45">
                    WhatsApp Direct
                  </span>
                  <span className="text-[15px] tabular-nums">
                    {SITE_CONFIG.contact.whatsappDisplay}
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="group flex items-center gap-4 text-white/85 transition-colors hover:text-white"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.02] text-[#CFC6B8] transition-colors group-hover:border-white/55">
                  <Mail className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs tracking-wide text-white/45">
                    Email Atelier
                  </span>
                  <span className="block truncate text-[15px]">
                    {SITE_CONFIG.contact.email}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 text-white/85">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.02] text-[#CFC6B8]">
                  <MapPin className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <div>
                  <span className="block text-xs tracking-wide text-white/45">
                    Studio &amp; Shipping
                  </span>
                  <span className="text-[15px]">
                    {SITE_CONFIG.contact.location} · Worldwide Delivery
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-white/85">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.02] text-[#CFC6B8]">
                  <Clock className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <div>
                  <span className="block text-xs tracking-wide text-white/45">
                    Studio Hours
                  </span>
                  <span className="text-[15px]">{SITE_CONFIG.contact.hours}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links Row */}
          <div className="mt-10 border-t border-white/[0.12] pt-6">
            <p className="text-xs tracking-wide text-white/45">Follow the Studio</p>
            <div className="mt-3.5 flex items-center gap-3">
              {SITE_CONFIG.social.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${SITE_CONFIG.brand.name} on ${soc.name}`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/75 transition-all duration-200 hover:border-[#CFC6B8]/70 hover:bg-white/[0.06] hover:text-white hover:shadow-[0_0_18px_rgba(207,198,184,0.18)]"
                >
                  {soc.name === 'Instagram' && (
                    <Instagram className="h-4 w-4" strokeWidth={1.5} />
                  )}
                  {soc.name === 'WhatsApp' && (
                    <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  )}
                  {soc.name !== 'Instagram' && soc.name !== 'WhatsApp' && (
                    <Share2 className="h-4 w-4" strokeWidth={1.5} />
                  )}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Luxury Dark Commission Form */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: easeOutLuxury }}
          className="lg:col-span-7"
        >
          <div className="card-luxury-shadow rounded-[16px] border border-white/[0.14] bg-[#101011] p-6 sm:p-9">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success-state"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: easeOutLuxury }}
                  className="flex flex-col items-center py-10 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#CFC6B8]/60 bg-[#CFC6B8]/10 text-[#CFC6B8]">
                    <Check className="h-7 w-7" strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-6 font-serif text-3xl font-normal text-white">
                    Inquiry Received
                  </h3>
                  <OrnamentDivider align="center" className="my-4" />
                  <p className="max-w-[44ch] text-[15px] leading-relaxed text-white/75">
                    Thank you, <span className="text-white">{values.name}</span>. Your
                    request for <span className="text-[#CFC6B8]">{values.service}</span>{' '}
                    has been noted. We will reply personally within 12 hours with a
                    tailored studio quote and timeline.
                  </p>

                  <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
                    <a
                      href={customWhatsappSummary}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-medium text-[#050505] transition-all hover:shadow-[0_0_24px_rgba(255,255,255,0.2)] sm:w-auto"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-white/30 px-6 py-2.5 text-sm text-white transition-colors hover:border-white/70 hover:bg-white/[0.06] sm:w-auto"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="inquiry-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/[0.1] pb-4">
                    <h3 className="font-serif text-2xl font-normal text-white sm:text-[28px]">
                      Request a Private Quote
                    </h3>
                    <span className="text-xs text-[#CFC6B8]/80">
                      Complimentary consultation
                    </span>
                  </div>

                  {/* Row 1: Name & Phone */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <div className="relative">
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={values.name}
                          onChange={handleChange}
                          placeholder=" "
                          autoComplete="name"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'error-name' : undefined}
                          className={`peer block w-full rounded-[12px] border bg-[#070708] px-4 pb-2.5 pt-6 text-[15px] text-white transition-all duration-200 focus:border-white/70 focus:shadow-[0_0_0_3px_rgba(255,255,255,0.08)] focus:outline-none ${
                            errors.name ? 'border-rose-300/70' : 'border-white/[0.16]'
                          }`}
                        />
                        <label
                          htmlFor="contact-name"
                          className="pointer-events-none absolute left-4 top-2 origin-left text-[11.5px] tracking-wide text-white/50 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-[14.5px] peer-focus:top-2 peer-focus:text-[11.5px] peer-focus:text-[#CFC6B8]"
                        >
                          Full Name *
                        </label>
                      </div>
                      {errors.name && (
                        <p
                          id="error-name"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-200"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="relative">
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          value={values.phone}
                          onChange={handleChange}
                          placeholder=" "
                          autoComplete="tel"
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'error-phone' : undefined}
                          className={`peer block w-full rounded-[12px] border bg-[#070708] px-4 pb-2.5 pt-6 text-[15px] text-white transition-all duration-200 focus:border-white/70 focus:shadow-[0_0_0_3px_rgba(255,255,255,0.08)] focus:outline-none ${
                            errors.phone ? 'border-rose-300/70' : 'border-white/[0.16]'
                          }`}
                        />
                        <label
                          htmlFor="contact-phone"
                          className="pointer-events-none absolute left-4 top-2 origin-left text-[11.5px] tracking-wide text-white/50 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-[14.5px] peer-focus:top-2 peer-focus:text-[11.5px] peer-focus:text-[#CFC6B8]"
                        >
                          Phone / WhatsApp *
                        </label>
                      </div>
                      {errors.phone && (
                        <p
                          id="error-phone"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-200"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Email & Service Category */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <div className="relative">
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={values.email}
                          onChange={handleChange}
                          placeholder=" "
                          autoComplete="email"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'error-email' : undefined}
                          className={`peer block w-full rounded-[12px] border bg-[#070708] px-4 pb-2.5 pt-6 text-[15px] text-white transition-all duration-200 focus:border-white/70 focus:shadow-[0_0_0_3px_rgba(255,255,255,0.08)] focus:outline-none ${
                            errors.email ? 'border-rose-300/70' : 'border-white/[0.16]'
                          }`}
                        />
                        <label
                          htmlFor="contact-email"
                          className="pointer-events-none absolute left-4 top-2 origin-left text-[11.5px] tracking-wide text-white/50 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-[14.5px] peer-focus:top-2 peer-focus:text-[11.5px] peer-focus:text-[#CFC6B8]"
                        >
                          Email Address *
                        </label>
                      </div>
                      {errors.email && (
                        <p
                          id="error-email"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-200"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div className="relative">
                      <select
                        id="contact-service"
                        name="service"
                        value={values.service}
                        onChange={handleChange}
                        className="block w-full appearance-none rounded-[12px] border border-white/[0.16] bg-[#070708] px-4 pb-2.5 pt-6 text-[15px] text-white transition-all duration-200 focus:border-white/70 focus:shadow-[0_0_0_3px_rgba(255,255,255,0.08)] focus:outline-none"
                      >
                        {SITE_CONFIG.contactSection.serviceOptions.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#0B0B0C] text-white">
                            {opt}
                          </option>
                        ))}
                      </select>
                      <label
                        htmlFor="contact-service"
                        className="pointer-events-none absolute left-4 top-2 text-[11.5px] tracking-wide text-[#CFC6B8]"
                      >
                        Creation Category
                      </label>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <div className="relative">
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={values.message}
                        onChange={handleChange}
                        placeholder=" "
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'error-message' : undefined}
                        className={`peer block w-full resize-y rounded-[12px] border bg-[#070708] px-4 pb-3 pt-6 text-[15px] text-white transition-all duration-200 focus:border-white/70 focus:shadow-[0_0_0_3px_rgba(255,255,255,0.08)] focus:outline-none ${
                          errors.message ? 'border-rose-300/70' : 'border-white/[0.16]'
                        }`}
                      />
                      <label
                        htmlFor="contact-message"
                        className="pointer-events-none absolute left-4 top-2 origin-left text-[11.5px] tracking-wide text-white/50 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-[14.5px] peer-focus:top-2 peer-focus:text-[11.5px] peer-focus:text-[#CFC6B8]"
                      >
                        Tell us about your piece, size, or occasion *
                      </label>
                    </div>
                    {errors.message && (
                      <p
                        id="error-message"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-200"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                    <p className="text-xs text-white/45">
                      No commitment required · Average reply under 12 hours
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group inline-flex min-h-[50px] w-full items-center justify-center gap-3 rounded-full bg-white px-8 py-3 text-[15px] font-medium tracking-wide text-[#050505] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_26px_rgba(255,255,255,0.22)] active:scale-[0.98] disabled:opacity-60 sm:w-auto"
                    >
                      <span>{isSubmitting ? 'Sending...' : 'Send Commission Inquiry'}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.9}
                      />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Hairline section divider */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.14]"
      />
    </section>
  );
};
