import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MessageCircle,
  Share2,
  Send,
  AlertCircle,
  CheckCircle2,
  Info,
  Copy,
  Check,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import { AGENT_INFO, CONTACT_CONFIG, UNIT_TYPES } from '../data/portfolioData';

const CHANNEL_ICONS = {
  facebook: Share2,
  messenger: MessageCircle,
  phone: Phone,
  email: Mail,
};

const INITIAL_FORM = {
  fullName: '',
  email: '',
  contactNumber: '',
  preferredUnit: '',
  message: '',
};

export default function ContactSection({ preselectedUnit, prefilledMessage }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | gmail-opened | success | error
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [gmailUrl, setGmailUrl] = useState('');
  const [mailtoUrl, setMailtoUrl] = useState('');

  useEffect(() => {
    if (preselectedUnit) {
      setFormData((prev) => ({
        ...prev,
        preferredUnit: preselectedUnit,
        message:
          prev.message.trim() === ''
            ? `Hello Jaydel, I would like to inquire about the ${preselectedUnit} at Kalea Heights.`
            : prev.message,
      }));
    }
  }, [preselectedUnit]);

  useEffect(() => {
    if (prefilledMessage) {
      setFormData((prev) => ({
        ...prev,
        message: prefilledMessage,
      }));
    }
  }, [prefilledMessage]);

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    const cleanedPhone = formData.contactNumber.replace(/[\s\-()+]/g, '');
    if (!formData.contactNumber.trim()) {
      newErrors.contactNumber = 'Please enter your contact number.';
    } else if (!/^\d{7,15}$/.test(cleanedPhone)) {
      newErrors.contactNumber = 'Please enter a valid phone number (7–15 digits).';
    }

    if (!formData.preferredUnit) {
      newErrors.preferredUnit = 'Please select a preferred unit type.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Please include a brief message (at least 10 characters).';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status !== 'idle') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const buildEmailSubject = () =>
    `Kalea Heights Property Inquiry — ${formData.preferredUnit} (${formData.fullName.trim()})`;

  const buildSummaryText = () =>
    [
      `Hello ${AGENT_INFO.fullName},`,
      '',
      'I would like to inquire about Kalea Heights by DMCI Homes.',
      '',
      '--- Client Details ---',
      `Full Name: ${formData.fullName.trim()}`,
      `Email Address: ${formData.email.trim()}`,
      `Contact Number: ${formData.contactNumber.trim()}`,
      `Preferred Unit Type: ${formData.preferredUnit}`,
      '',
      '--- Message ---',
      formData.message.trim(),
      '',
      'Best regards,',
      formData.fullName.trim(),
    ].join('\n');

  const buildGmailComposeUrl = () => {
    const params = new URLSearchParams({
      view: 'cm',
      fs: '1',
      su: buildEmailSubject(),
      body: buildSummaryText(),
    });
    if (CONTACT_CONFIG.recipientEmail) {
      params.set('to', CONTACT_CONFIG.recipientEmail);
    }
    return `https://mail.google.com/mail/?${params.toString()}`;
  };

  const buildMailtoUrl = () => {
    const to = CONTACT_CONFIG.recipientEmail || '';
    const params = new URLSearchParams({
      subject: buildEmailSubject(),
      body: buildSummaryText(),
    });
    return `mailto:${encodeURIComponent(to)}?${params.toString()}`;
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setStatusMessage('Please review the highlighted fields before submitting.');
      return;
    }

    setErrors({});

    // Frontend-only mode: open Gmail Compose directly with the formatted inquiry.
    if (!CONTACT_CONFIG.formEndpoint) {
      const composeUrl = buildGmailComposeUrl();
      const fallbackMailto = buildMailtoUrl();
      setGmailUrl(composeUrl);
      setMailtoUrl(fallbackMailto);
      window.open(composeUrl, '_blank', 'noopener,noreferrer');
      setStatus('gmail-opened');
      setStatusMessage(
        `Gmail Compose has been opened with your formatted inquiry for ${AGENT_INFO.fullName}. Just review and click Send in Gmail.`
      );
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(CONTACT_CONFIG.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          agent: AGENT_INFO.fullName,
          development: 'Kalea Heights by DMCI Homes',
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setStatus('success');
      setStatusMessage(
        'Thank you for your inquiry. Your message has been submitted, and Jaydel Gabuya will respond as soon as possible.'
      );
      setFormData(INITIAL_FORM);
    } catch {
      setStatus('error');
      setStatusMessage(
        'We could not deliver your inquiry right now. Please try again later or reach out through the contact channels listed beside this form.'
      );
    }
  };

  return (
    <section id="contact" className="bg-white py-24 lg:py-32">
      <div className="luxury-container">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left Column: Direct Contact Placeholders */}
          <div className="lg:col-span-5">
            <span className="section-eyebrow">Direct Inquiries</span>
            <h2 className="mt-4 font-serif text-4xl font-medium text-charcoal sm:text-5xl">
              {CONTACT_CONFIG.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {CONTACT_CONFIG.subheading}
            </p>

            {/* Editable Contact Channels */}
            <div className="mt-8 space-y-4">
              {CONTACT_CONFIG.channels.map((channel) => {
                const Icon = CHANNEL_ICONS[channel.id] || Mail;
                const inner = (
                  <div
                    className={`flex items-start gap-4 border p-4 transition-colors ${
                      channel.isPlaceholder
                        ? 'border-dashed border-charcoal/20 bg-ivory/70'
                        : 'border-charcoal/10 bg-ivory hover:border-gold'
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-charcoal text-gold">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                        {channel.label}
                      </p>
                      <p
                        className={`mt-1 truncate text-sm font-medium ${
                          channel.isPlaceholder ? 'italic text-muted' : 'text-charcoal'
                        }`}
                      >
                        {channel.value}
                      </p>
                    </div>
                  </div>
                );

                return channel.href ? (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target="_blank"
                    rel="noreferrer"
                    className="block"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={channel.id}>{inner}</div>
                );
              })}
            </div>

            {/* Project Location Reference */}
            <div className="mt-8 border-l-2 border-gold bg-ivory p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
                    Featured Property Location
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Kalea Heights — Good Shepherd Road, Banawa, Guadalupe, Cebu City, Philippines
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-charcoal/10 bg-ivory p-7 sm:p-10">
              <h3 className="font-serif text-3xl font-medium text-charcoal">
                Property Inquiry Form
              </h3>
              <p className="mt-1.5 text-xs text-muted">
                All fields marked with <span className="text-gold-dark">*</span> are required.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
                  >
                    Full Name <span className="text-gold-dark">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    className={`mt-2 w-full border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold ${
                      errors.fullName ? 'border-red-600' : 'border-charcoal/15'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" className="mt-1.5 text-xs text-red-700">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Email & Contact Number */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
                    >
                      Email Address <span className="text-gold-dark">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={`mt-2 w-full border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold ${
                        errors.email ? 'border-red-600' : 'border-charcoal/15'
                      }`}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1.5 text-xs text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contactNumber"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
                    >
                      Contact Number <span className="text-gold-dark">*</span>
                    </label>
                    <input
                      id="contactNumber"
                      name="contactNumber"
                      type="tel"
                      autoComplete="tel"
                      value={formData.contactNumber}
                      onChange={handleChange}
                      placeholder="+63 9XX XXX XXXX"
                      aria-invalid={Boolean(errors.contactNumber)}
                      aria-describedby={errors.contactNumber ? 'contactNumber-error' : undefined}
                      className={`mt-2 w-full border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold ${
                        errors.contactNumber ? 'border-red-600' : 'border-charcoal/15'
                      }`}
                    />
                    {errors.contactNumber && (
                      <p id="contactNumber-error" className="mt-1.5 text-xs text-red-700">
                        {errors.contactNumber}
                      </p>
                    )}
                  </div>
                </div>

                {/* Preferred Unit Type */}
                <div>
                  <label
                    htmlFor="preferredUnit"
                    className="block text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
                  >
                    Preferred Unit Type <span className="text-gold-dark">*</span>
                  </label>
                  <select
                    id="preferredUnit"
                    name="preferredUnit"
                    value={formData.preferredUnit}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.preferredUnit)}
                    aria-describedby={errors.preferredUnit ? 'preferredUnit-error' : undefined}
                    className={`mt-2 w-full border bg-white px-4 py-3 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold ${
                      errors.preferredUnit ? 'border-red-600' : 'border-charcoal/15'
                    }`}
                  >
                    <option value="">Select a unit type</option>
                    {UNIT_TYPES.map((unit) => (
                      <option key={unit.id} value={unit.selectValue}>
                        {unit.name}
                      </option>
                    ))}
                    <option value="General Inquiry / Undecided">
                      General Inquiry / Not Sure Yet
                    </option>
                  </select>
                  {errors.preferredUnit && (
                    <p id="preferredUnit-error" className="mt-1.5 text-xs text-red-700">
                      {errors.preferredUnit}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
                  >
                    Message <span className="text-gold-dark">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share your preferred schedule for a presentation, questions about Kalea Heights, or unit preferences..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={`mt-2 w-full resize-y border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold ${
                      errors.message ? 'border-red-600' : 'border-charcoal/15'
                    }`}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1.5 text-xs text-red-700">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Status Banners */}
                {status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 border border-red-200 bg-red-50 p-4 text-xs leading-relaxed text-red-800"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <p>{statusMessage}</p>
                  </div>
                )}

                {status === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-3 border border-emerald-200 bg-emerald-50 p-4 text-xs leading-relaxed text-emerald-900"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <p>{statusMessage}</p>
                  </div>
                )}

                {status === 'gmail-opened' && (
                  <div
                    role="status"
                    className="border border-gold/50 bg-white p-5 text-xs leading-relaxed text-charcoal"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-charcoal">
                          Gmail Compose Opened — Ready to Send
                        </p>
                        <p className="mt-1 text-muted">{statusMessage}</p>
                        {!CONTACT_CONFIG.recipientEmail && (
                          <p className="mt-2 text-[11px] text-muted">
                            Site owner note: Set{' '}
                            <code className="text-charcoal">recipientEmail</code> in{' '}
                            <code className="text-charcoal">src/data/portfolioData.js</code> to
                            pre-fill {AGENT_INFO.fullName}&apos;s Gmail address automatically.
                          </p>
                        )}
                        <div className="mt-3 flex flex-wrap gap-2">
                          {gmailUrl && (
                            <a
                              href={gmailUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 border border-charcoal bg-charcoal px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              Open Gmail Compose
                            </a>
                          )}
                          {mailtoUrl && (
                            <a
                              href={mailtoUrl}
                              className="inline-flex items-center gap-1.5 border border-charcoal/20 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-charcoal transition-colors hover:border-gold hover:bg-ivory"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              Default Email App
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={handleCopySummary}
                            className="inline-flex items-center gap-1.5 border border-charcoal/20 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-charcoal transition-colors hover:border-gold hover:bg-ivory"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-700" />
                                Copied Inquiry
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                Copy Details
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-primary w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'submitting' ? 'Sending Inquiry...' : 'Send Inquiry'}
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
