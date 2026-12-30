import React, {useEffect, useMemo, useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {AlertCircle, CheckCircle2, Copy, Mail, Send} from 'lucide-react';
import {z} from 'zod';
import {SERVICES} from '../data/services';
import {SITE_CONFIG} from '../data/siteConfig';
import {useDocumentMeta} from '../hooks/useDocumentMeta';
import {ActionButton} from '../components/Button';
import {Reveal} from '../components/Reveal';

const contactFormSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  businessName: z.string().trim().min(1, 'Please enter your business or brand name.').max(140),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  country: z.string().trim().min(2, 'Please enter your country.').max(100),
  phone: z
    .string()
    .trim()
    .max(40)
    .refine(
      (val) => val === '' || /^[+\d\s\-()]{6,40}$/.test(val),
      'Please enter a valid phone number or leave blank.',
    ),
  service: z.string().trim().min(1, 'Please select a service.'),
  budget: z.string().trim().min(1, 'Please select an estimated budget range.'),
  description: z
    .string()
    .trim()
    .min(20, 'Please share at least a short project summary (20+ characters).')
    .max(3000),
  companyWebsite: z.string().max(200).optional(),
});

type FormValues = z.infer<typeof contactFormSchema>;
type FieldErrors = Partial<Record<keyof FormValues, string>>;

type SubmitState =
  | {status: 'idle'}
  | {status: 'submitting'}
  | {status: 'delivered'; referenceId?: string; message: string}
  | {status: 'not-configured'; message: string}
  | {status: 'error'; message: string};

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Multiple Services / Full Digital Partnership',
];

const BUDGET_OPTIONS = [
  'Under $2,500',
  '$2,500 – $5,000',
  '$5,000 – $10,000',
  '$10,000 – $25,000',
  '$25,000+',
  'Monthly Retainer / Ongoing Support',
  'To Be Discussed',
];

export function ContactPage() {
  useDocumentMeta({
    title: 'Contact',
    description:
      'Start a conversation with Aveniq Digital. Share your project brief to discuss websites, mobile apps, advertising, social media, or creative production.',
  });

  const [searchParams] = useSearchParams();
  const initialService = useMemo(() => {
    const param = searchParams.get('service');
    if (param && SERVICE_OPTIONS.includes(param)) return param;
    return SERVICE_OPTIONS[0];
  }, [searchParams]);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    businessName: '',
    email: '',
    country: '',
    phone: '',
    service: initialService,
    budget: '',
    description: '',
    companyWebsite: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({status: 'idle'});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const param = searchParams.get('service');
    if (param && SERVICE_OPTIONS.includes(param)) {
      setValues((prev) => ({...prev, service: param}));
    }
  }, [searchParams]);

  const updateField = <K extends keyof FormValues>(key: K, val: string) => {
    setValues((prev) => ({...prev, [key]: val}));
    if (errors[key]) {
      setErrors((prev) => {
        const next = {...prev};
        delete next[key];
        return next;
      });
    }
  };

  const summaryText = useMemo(() => {
    return [
      `Name: ${values.fullName}`,
      `Business: ${values.businessName}`,
      `Email: ${values.email}`,
      `Country: ${values.country}`,
      values.phone ? `Phone: ${values.phone}` : null,
      `Service: ${values.service}`,
      `Estimated Budget: ${values.budget}`,
      '',
      'Project Description:',
      values.description,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');
  }, [values]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `Project Inquiry — ${values.businessName || values.fullName || 'AVENIQ DIGITAL'}`,
    );
    const body = encodeURIComponent(summaryText);
    return `mailto:${SITE_CONFIG.contact.email}?subject=${subject}&body=${body}`;
  }, [summaryText, values.businessName, values.fullName]);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setSubmitState({status: 'idle'});

    const parsed = contactFormSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const pathKey = issue.path[0] as keyof FormValues | undefined;
        if (pathKey && !fieldErrors[pathKey]) {
          fieldErrors[pathKey] = issue.message;
        }
      }
      setErrors(fieldErrors);
      setSubmitState({
        status: 'error',
        message: 'Please review the highlighted fields before sending your brief.',
      });
      const firstErrorKey = Object.keys(fieldErrors)[0];
      if (firstErrorKey) {
        document.getElementById(firstErrorKey)?.focus();
      }
      return;
    }

    setSubmitState({status: 'submitting'});

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(parsed.data),
      });

      const payload = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        delivered?: boolean;
        configured?: boolean;
        referenceId?: string;
        message?: string;
        errors?: FieldErrors;
      };

      if (res.ok && payload.ok && payload.delivered) {
        setSubmitState({
          status: 'delivered',
          referenceId: payload.referenceId,
          message:
            payload.message ||
            'Your inquiry has been delivered to our team. We will respond with next steps shortly.',
        });
        setValues({
          fullName: '',
          businessName: '',
          email: '',
          country: '',
          phone: '',
          service: SERVICE_OPTIONS[0],
          budget: '',
          description: '',
          companyWebsite: '',
        });
        return;
      }

      if (res.status === 503 && payload.configured === false) {
        setSubmitState({
          status: 'not-configured',
          message:
            payload.message ||
            'Your inquiry passed validation, but outbound email delivery is not connected on this server yet.',
        });
        return;
      }

      if (payload.errors) {
        setErrors(payload.errors);
      }

      setSubmitState({
        status: 'error',
        message:
          payload.message ||
          'We could not submit your inquiry right now. Please try again or email us directly.',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'Unable to reach the server right now. Please check your connection or use the email address listed on this page.',
      });
    }
  };

  const inputBase =
    'w-full bg-white border px-4 py-3 text-[15px] text-[#171717] placeholder:text-[#767676] rounded-[3px] transition-colors focus:border-[#4568FF] focus:outline-none min-h-[46px]';

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-[#EAEAEA] py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="max-w-3xl">
            <p className="font-display text-[12px] font-semibold tracking-[0.18em] uppercase text-[#4568FF] mb-4">
              Contact
            </p>
            <h1 className="font-display text-[clamp(2.4rem,4.6vw,3.9rem)] font-bold leading-[1.05] tracking-[-0.035em] text-[#171717] mb-5">
              Tell us what you&apos;re building.
            </h1>
            <p className="text-[17px] leading-[1.65] text-[#707070] max-w-[56ch]">
              Share your idea with us. We&apos;ll help you explore the right digital solution.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            {/* Left Form Column */}
            <div className="lg:col-span-8">
              <Reveal>
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-7 border border-[#EAEAEA] p-6 sm:p-8 md:p-11 bg-white"
                >
                  {/* Honeypot spam protection field — hidden from users & screen readers */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="companyWebsite">Company Website</label>
                    <input
                      id="companyWebsite"
                      name="companyWebsite"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.companyWebsite}
                      onChange={(e) => updateField('companyWebsite', e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-[13.5px] font-medium text-[#171717] mb-2"
                      >
                        Full name <span className="text-[#4568FF]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        value={values.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="Your full name"
                        className={`${inputBase} ${errors.fullName ? 'border-red-600' : 'border-[#EAEAEA]'}`}
                      />
                      {errors.fullName && (
                        <p id="fullName-error" className="mt-1.5 text-[12.5px] text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="businessName"
                        className="block text-[13.5px] font-medium text-[#171717] mb-2"
                      >
                        Business name <span className="text-[#4568FF]">*</span>
                      </label>
                      <input
                        id="businessName"
                        name="businessName"
                        type="text"
                        required
                        autoComplete="organization"
                        aria-invalid={Boolean(errors.businessName)}
                        aria-describedby={errors.businessName ? 'businessName-error' : undefined}
                        value={values.businessName}
                        onChange={(e) => updateField('businessName', e.target.value)}
                        placeholder="Company or brand name"
                        className={`${inputBase} ${errors.businessName ? 'border-red-600' : 'border-[#EAEAEA]'}`}
                      />
                      {errors.businessName && (
                        <p id="businessName-error" className="mt-1.5 text-[12.5px] text-red-700">
                          {errors.businessName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[13.5px] font-medium text-[#171717] mb-2"
                      >
                        Email <span className="text-[#4568FF]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        value={values.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="you@company.com"
                        className={`${inputBase} ${errors.email ? 'border-red-600' : 'border-[#EAEAEA]'}`}
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1.5 text-[12.5px] text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="country"
                        className="block text-[13.5px] font-medium text-[#171717] mb-2"
                      >
                        Country <span className="text-[#4568FF]">*</span>
                      </label>
                      <input
                        id="country"
                        name="country"
                        type="text"
                        required
                        autoComplete="country-name"
                        aria-invalid={Boolean(errors.country)}
                        aria-describedby={errors.country ? 'country-error' : undefined}
                        value={values.country}
                        onChange={(e) => updateField('country', e.target.value)}
                        placeholder="United Kingdom, India, USA..."
                        className={`${inputBase} ${errors.country ? 'border-red-600' : 'border-[#EAEAEA]'}`}
                      />
                      {errors.country && (
                        <p id="country-error" className="mt-1.5 text-[12.5px] text-red-700">
                          {errors.country}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[13.5px] font-medium text-[#171717] mb-2"
                      >
                        Phone <span className="text-[#707070] font-normal">(optional)</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        value={values.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+1 555 000 0000"
                        className={`${inputBase} ${errors.phone ? 'border-red-600' : 'border-[#EAEAEA]'}`}
                      />
                      {errors.phone && (
                        <p id="phone-error" className="mt-1.5 text-[12.5px] text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="budget"
                        className="block text-[13.5px] font-medium text-[#171717] mb-2"
                      >
                        Estimated budget <span className="text-[#4568FF]">*</span>
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        required
                        aria-invalid={Boolean(errors.budget)}
                        aria-describedby={errors.budget ? 'budget-error' : undefined}
                        value={values.budget}
                        onChange={(e) => updateField('budget', e.target.value)}
                        className={`${inputBase} ${errors.budget ? 'border-red-600' : 'border-[#EAEAEA]'}`}
                      >
                        <option value="">Select a range</option>
                        {BUDGET_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.budget && (
                        <p id="budget-error" className="mt-1.5 text-[12.5px] text-red-700">
                          {errors.budget}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-[13.5px] font-medium text-[#171717] mb-2"
                    >
                      Service interested in <span className="text-[#4568FF]">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'service-error' : undefined}
                      value={values.service}
                      onChange={(e) => updateField('service', e.target.value)}
                      className={`${inputBase} ${errors.service ? 'border-red-600' : 'border-[#EAEAEA]'}`}
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="service-error" className="mt-1.5 text-[12.5px] text-red-700">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="description"
                      className="block text-[13.5px] font-medium text-[#171717] mb-2"
                    >
                      Project description <span className="text-[#4568FF]">*</span>
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      required
                      rows={5}
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={
                        errors.description ? 'description-error description-hint' : 'description-hint'
                      }
                      value={values.description}
                      onChange={(e) => updateField('description', e.target.value)}
                      placeholder="Outline your goals, key deliverables, timeline, and any references."
                      className={`w-full bg-white border px-4 py-3 text-[15px] text-[#171717] placeholder:text-[#767676] rounded-[3px] transition-colors focus:border-[#4568FF] focus:outline-none resize-y ${
                        errors.description ? 'border-red-600' : 'border-[#EAEAEA]'
                      }`}
                    />
                    <div className="mt-1.5 flex items-center justify-between gap-4">
                      {errors.description ? (
                        <p id="description-error" className="text-[12.5px] text-red-700">
                          {errors.description}
                        </p>
                      ) : (
                        <span />
                      )}
                      <p
                        id="description-hint"
                        className={`text-[12px] tabular-nums shrink-0 ${
                          values.description.trim().length >= 20
                            ? 'text-emerald-700'
                            : 'text-[#707070]'
                        }`}
                      >
                        {values.description.trim().length} / 20 min characters
                      </p>
                    </div>
                  </div>

                  {/* Honest Submission Feedback States */}
                  {submitState.status === 'delivered' && (
                    <div
                      role="status"
                      className="border border-emerald-200 bg-emerald-50 p-5 flex items-start gap-3 text-[14px] text-emerald-900"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <p className="font-semibold">Inquiry delivered</p>
                        <p>{submitState.message}</p>
                        {submitState.referenceId && (
                          <p className="text-[12.5px] text-emerald-800 tabular-nums">
                            Reference: {submitState.referenceId}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {submitState.status === 'not-configured' && (
                    <div
                      role="status"
                      className="border border-[#4568FF]/30 bg-[#4568FF]/5 p-5 space-y-4 text-[14px] text-[#171717]"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-[#4568FF] shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <p className="font-semibold">
                            Brief validated — email delivery not yet connected
                          </p>
                          <p className="text-[#707070] leading-relaxed">{submitState.message}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-3 pt-1">
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] text-[13px] font-medium bg-[#4568FF] text-white rounded-[4px] hover:bg-[#2F52EB] transition-colors"
                        >
                          <Mail className="w-4 h-4" />
                          Open Email Draft
                        </a>
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] text-[13px] font-medium bg-white text-[#171717] border border-[#EAEAEA] rounded-[4px] hover:border-[#171717] transition-colors cursor-pointer"
                        >
                          <Copy className="w-4 h-4" />
                          {copied ? 'Copied Summary' : 'Copy Inquiry Summary'}
                        </button>
                      </div>
                    </div>
                  )}

                  {submitState.status === 'error' && (
                    <div
                      role="alert"
                      className="border border-red-200 bg-red-50 p-5 flex items-start gap-3 text-[14px] text-red-900"
                    >
                      <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Submission not completed</p>
                        <p className="mt-0.5 text-red-800">{submitState.message}</p>
                      </div>
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <ActionButton
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={submitState.status === 'submitting'}
                    >
                      {submitState.status === 'submitting' ? (
                        'Validating & Sending...'
                      ) : (
                        <>
                          Send Project Brief
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </ActionButton>
                    <p className="text-[12.5px] text-[#707070]">
                      No chatbots, no spam — you talk directly with our team within 1 business day.
                    </p>
                  </div>
                </form>
              </Reveal>
            </div>

            {/* Right Configurable Contact Details Column */}
            <aside className="lg:col-span-4 space-y-8">
              <div className="border border-[#EAEAEA] bg-[#F4F5F7] p-8 space-y-6">
                <h2 className="font-display text-[20px] font-semibold text-[#171717]">
                  Direct Contact Details
                </h2>

                <div className="space-y-5 text-[14.5px]">
                  <div>
                    <p className="text-[12px] text-[#707070] uppercase tracking-[0.08em] mb-1">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="font-medium text-[#171717] hover:text-[#4568FF] transition-colors break-all"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>

                  <div>
                    <p className="text-[12px] text-[#707070] uppercase tracking-[0.08em] mb-1">
                      Phone
                    </p>
                    <p className="font-medium text-[#171717] tabular-nums">
                      {SITE_CONFIG.contact.phone}
                    </p>
                  </div>

                  <div>
                    <p className="text-[12px] text-[#707070] uppercase tracking-[0.08em] mb-1">
                      Location
                    </p>
                    <p className="text-[#171717]">{SITE_CONFIG.contact.location}</p>
                    <p className="text-[13px] text-[#707070] mt-1">
                      {SITE_CONFIG.contact.responseNote}
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#EAEAEA] text-[12.5px] leading-relaxed text-[#707070]">
                  These contact details are configurable placeholders. Update them in{' '}
                  <code className="text-[#171717] bg-white px-1 py-0.5 border border-[#EAEAEA]">
                    src/data/siteConfig.ts
                  </code>{' '}
                  and connect email delivery via environment variables.
                </div>
              </div>

              <div className="border border-[#EAEAEA] p-8 space-y-4">
                <h3 className="font-display text-[17px] font-semibold text-[#171717]">
                  What happens next?
                </h3>
                <ol className="space-y-3 text-[14px] leading-relaxed text-[#707070]">
                  <li>
                    <span className="font-semibold text-[#171717] tabular-nums mr-1.5">01.</span>
                    Our team reads your brief directly — no chatbots or automated scripts.
                  </li>
                  <li>
                    <span className="font-semibold text-[#171717] tabular-nums mr-1.5">02.</span>
                    We schedule a focused discovery conversation across your time zone.
                  </li>
                  <li>
                    <span className="font-semibold text-[#171717] tabular-nums mr-1.5">03.</span>
                    You receive a transparent scope outline and quotation.
                  </li>
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
