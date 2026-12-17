import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Compass,
  Copy,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Video,
  Workflow,
} from 'lucide-react';
import { EditorialReveal, TextReveal } from './TextReveal';

interface InquiryOption {
  label: string;
  dividerBefore?: boolean;
  icon: React.FC<{ className?: string }>;
}

const INQUIRY_OPTIONS: InquiryOption[] = [
  {
    label: 'AI Automation & Workflows',
    icon: Workflow,
  },
  {
    label: 'AI Agents & Systems',
    icon: Bot,
  },
  {
    label: 'Custom AI Software',
    icon: Code2,
  },
  {
    label: 'AI Consulting',
    icon: Compass,
  },
  {
    label: 'EduPilot Inquiry',
    dividerBefore: true,
    icon: GraduationCap,
  },
  {
    label: 'Creator OS Inquiry',
    icon: Video,
  },
  {
    label: 'AI Career Copilot',
    icon: Briefcase,
  },
];

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com', icon: Linkedin },
  {
    label: 'X / Twitter',
    href: 'https://x.com',
    icon: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  { label: 'GitHub', href: 'https://github.com', icon: Github },
];

interface ContactSectionProps {
  preselectedArea?: string;
  isPageHero?: boolean;
}

const isValidEmail = (value: string): boolean => {
  const trimmed = value.trim();
  if (!trimmed || trimmed.includes('..')) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
};

const isValidPhone = (value: string): boolean => {
  const trimmed = value.trim();
  if (!trimmed || !/^[\d\s().-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length !== 10) return false;
  if (/^(\d)\1+$/.test(digits)) return false;
  return true;
};

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedArea,
  isPageHero = false,
}) => {
  const uid = useId();
  const prefersReducedMotion = useReducedMotion();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [area, setArea] = useState(() => {
    if (preselectedArea) {
      const matched = INQUIRY_OPTIONS.find(
        (opt) =>
          opt.label.toLowerCase().includes(preselectedArea.toLowerCase()) ||
          preselectedArea.toLowerCase().includes(opt.label.split(' ')[0].toLowerCase())
      );
      if (matched) return matched.label;
    }
    return INQUIRY_OPTIONS[0].label;
  });
  const [message, setMessage] = useState('');
  const [touched, setTouched] = useState<{ email: boolean; phone: boolean }>({
    email: false,
    phone: false,
  });
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (preselectedArea) {
      const matched = INQUIRY_OPTIONS.find(
        (opt) =>
          opt.label.toLowerCase().includes(preselectedArea.toLowerCase()) ||
          preselectedArea.toLowerCase().includes(opt.label.split(' ')[0].toLowerCase())
      );
      if (matched) setArea(matched.label);
    }
  }, [preselectedArea]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [dropdownOpen]);

  const selectedOption =
    INQUIRY_OPTIONS.find((opt) => opt.label === area) || INQUIRY_OPTIONS[0];
  const SelectedIcon = selectedOption.icon;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('nimbleaistudio@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback: mailto still available
    }
  };

  const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
  const emailHasError = Boolean(
    (submitAttempted && !email.trim()) ||
      ((touched.email || submitAttempted) && email.trim() && !isValidEmail(email))
  );
  const phoneHasError = Boolean(
    (submitAttempted && !phone.trim()) ||
      ((touched.phone || submitAttempted) && phone.trim() && !isValidPhone(phone))
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    setTouched({ email: true, phone: true });

    if (!firstName.trim() || !lastName.trim() || !email.trim() || !phone.trim()) {
      setError('Please complete your first name, last name, email address, and phone number.');
      return;
    }
    const emailInvalid = !isValidEmail(email);
    const phoneInvalid = !isValidPhone(phone);
    if (emailInvalid && phoneInvalid) {
      setError('Please enter a valid work email address and a 10-digit phone number.');
      return;
    }
    if (emailInvalid) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (phoneInvalid) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    setError('');
    const refCode = `NMB-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
  };

  const resetForm = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setMessage('');
    setTouched({ email: false, phone: false });
    setSubmitAttempted(false);
    setError('');
    setSubmittedRef(null);
  };

  const safeUid = uid.replace(/:/g, '');
  const gradSlateBase = `nimble-slate-base-${safeUid}`;
  const gradSlateDeep = `nimble-slate-deep-${safeUid}`;
  const gradOrangeRibbon = `nimble-orange-ribbon-${safeUid}`;
  const cardClipId = `nimble-studio-card-clip-${safeUid}`;
  const notchTileClipId = `nimble-studio-tile-clip-${safeUid}`;
  const rimGradId = `nimble-studio-rim-${safeUid}`;

  return (
    <section
      id="contact"
      className={`relative flex min-h-[100svh] scroll-mt-20 flex-col justify-center overflow-hidden bg-white lg:snap-start ${
        isPageHero
          ? 'pb-16 pt-24 sm:pt-28 lg:pb-20'
          : 'border-t border-[#080808]/8 py-20 sm:py-24'
      }`}
    >
      {/* Right Layered Organic Sculpted Wave (Framing Top-Right to Bottom-Center) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[55%] overflow-hidden lg:block xl:w-[53%]"
      >
        <svg viewBox="0 0 800 900" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id={gradSlateBase} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#244B59" />
              <stop offset="55%" stopColor="#1E414E" />
              <stop offset="100%" stopColor="#132B34" />
            </linearGradient>
            <linearGradient id={gradSlateDeep} x1="15%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#2C5A6B" />
              <stop offset="100%" stopColor="#16323D" />
            </linearGradient>
            <linearGradient id={gradOrangeRibbon} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F16A24" />
              <stop offset="100%" stopColor="#D65314" />
            </linearGradient>
          </defs>

          {/* Warm Orange Accent Curve Peeking Lower-Left */}
          <path
            d="M 240 410 C 145 535, 165 735, 395 900 L 560 900 C 375 770, 290 610, 295 430 Z"
            fill={`url(#${gradOrangeRibbon})`}
          />

          {/* Primary Broad Dark Slate Sculpted Wave */}
          <path
            d="M 65 0 C 35 190, 215 265, 195 465 C 175 645, 295 795, 455 900 L 800 900 L 800 0 Z"
            fill={`url(#${gradSlateBase})`}
          />

          {/* Foreground Layered Slate Highlight Curve */}
          <path
            d="M 275 0 C 255 155, 535 150, 665 340 C 765 490, 650 715, 565 900 L 800 900 L 800 0 Z"
            fill={`url(#${gradSlateDeep})`}
            opacity="0.72"
          />
        </svg>
      </div>

      {/* Mobile / Tablet Curved Slate Wave Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[340px] bg-gradient-to-t from-[#244B59]/14 via-[#244B59]/5 to-transparent lg:hidden"
      />

      {/* Foreground Asymmetric Grid */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Clean Editorial Contact Form */}
          <div className="lg:col-span-6 lg:pr-6">
            <EditorialReveal delay={0} y={10} immediate={isPageHero}>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#244B59]">
                Start a Project
              </span>
            </EditorialReveal>

            <TextReveal
              as={isPageHero ? 'h1' : 'h2'}
              immediate={isPageHero}
              delay={0.04}
              className="mt-3 font-display text-[clamp(2.25rem,5.2vw,4.95rem)] font-bold leading-[1.03] tracking-[-0.04em] text-[#080808]"
              segments={[
                { text: 'Contact', className: 'text-[#080808]' },
                { text: 'Nimble.', className: 'text-[#F16A24]' },
              ]}
            />

            <EditorialReveal delay={0.14} immediate={isPageHero}>
              <p className="mt-3.5 max-w-[32ch] font-display text-[clamp(1.35rem,2.3vw,2.1rem)] font-bold leading-[1.14] tracking-[-0.03em] text-[#080808] sm:mt-4">
                Share what you are automating,{' '}
                <span className="text-[#080808]/42">building, or</span>{' '}
                <span className="text-[#244B59]">exploring.</span>
              </p>
            </EditorialReveal>

            {submittedRef ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 rounded-3xl border border-[#080808]/10 bg-[#F5F5F2] p-7 shadow-soft"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-600">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <span className="mt-4 block font-mono text-xs font-semibold uppercase tracking-wider text-[#F16A24]">
                  Inquiry Prepared • {submittedRef}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#080808]">
                  Thank you, {firstName}.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#080808]/72">
                  Your brief for <span className="font-semibold text-[#080808]">{area}</span> is
                  ready below. Send it directly via your email client to connect with the studio.
                </p>

                <div className="mt-4 rounded-2xl border border-[#080808]/8 bg-white p-4 text-xs leading-relaxed text-[#080808]/80">
                  <div>
                    <span className="font-semibold">From:</span> {fullName} ({email})
                  </div>
                  <div className="mt-1">
                    <span className="font-semibold">Phone:</span> {phone.trim()}
                  </div>
                  {company.trim() && (
                    <div className="mt-1">
                      <span className="font-semibold">Organization:</span> {company.trim()}
                    </div>
                  )}
                  {message.trim() && (
                    <div className="mt-1">
                      <span className="font-semibold">Overview:</span> {message.trim()}
                    </div>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={`mailto:nimbleaistudio@gmail.com?subject=${encodeURIComponent(
                      `[${submittedRef}] ${area} — ${fullName}`
                    )}&body=${encodeURIComponent(
                      `Name: ${fullName}\nEmail: ${email.trim()}\nPhone: ${phone.trim() || 'N/A'}\nOrganization: ${company.trim() || 'N/A'}\nArea: ${area}${message.trim() ? `\n\n${message.trim()}` : ''}`
                    )}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F16A24] px-6 py-3 text-sm font-semibold text-white shadow-glowOrange transition-colors hover:bg-[#e05d19]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Open in Email Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-full border border-[#080808]/15 bg-white px-5 py-3 text-sm font-semibold text-[#080808] transition-colors hover:bg-[#F5F5F2]"
                  >
                    New Inquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                {/* Frosted Glass Dropdown Menu for Area of Interest (Inspired by Reference) */}
                <div ref={dropdownRef} className="relative">
                  <label
                    id="contact-area-label"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#244B59]"
                  >
                    Area of Interest <span className="text-[#F16A24]">*</span>
                  </label>

                  {/* Capsule Trigger Pill */}
                  <button
                    type="button"
                    aria-labelledby="contact-area-label"
                    aria-haspopup="listbox"
                    aria-expanded={dropdownOpen}
                    onClick={() => setDropdownOpen((open) => !open)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                        e.preventDefault();
                        setDropdownOpen(true);
                      }
                    }}
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(32, 54, 64, 0.94) 0%, rgba(17, 29, 35, 0.96) 100%)',
                      boxShadow:
                        'inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 12px 26px -10px rgba(8, 8, 8, 0.24)',
                    }}
                    className="mt-2 flex min-h-[48px] w-full items-center justify-between gap-3 rounded-full border border-white/[0.08] px-3 py-2 text-left transition-all duration-200 hover:border-[#F16A24]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.08] text-[#F16A24]">
                        <SelectedIcon className="h-4 w-4" />
                      </span>
                      <span className="truncate text-sm font-semibold text-white">
                        {selectedOption.label}
                      </span>
                    </div>

                    <ChevronDown
                      className={`mr-1.5 h-4 w-4 shrink-0 text-[#F5F5F2]/75 transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180 text-[#F16A24]' : ''
                      }`}
                    />
                  </button>

                  {/* Detached Floating Glass Dropdown Panel */}
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        role="listbox"
                        aria-labelledby="contact-area-label"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: -6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                          background:
                            'linear-gradient(160deg, rgba(30, 48, 57, 0.97) 0%, rgba(14, 24, 29, 0.99) 100%)',
                          boxShadow:
                            'inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 26px 56px -14px rgba(8, 8, 8, 0.45)',
                        }}
                        className="absolute left-0 right-0 z-30 mt-2.5 rounded-[1.5rem] border border-white/[0.08] p-2 backdrop-blur-2xl"
                      >
                        <div className="space-y-1">
                          {INQUIRY_OPTIONS.map((option, idx) => {
                            const Icon = option.icon;
                            const isSelected = option.label === area;

                            return (
                              <React.Fragment key={option.label}>
                                {option.dividerBefore && (
                                  <div className="my-1.5 border-t border-white/[0.06]" />
                                )}
                                <button
                                  type="button"
                                  role="option"
                                  aria-selected={isSelected}
                                  onClick={() => {
                                    setArea(option.label);
                                    setDropdownOpen(false);
                                  }}
                                  onKeyDown={(e) => {
                                    if (e.key === 'ArrowDown') {
                                      e.preventDefault();
                                      const next =
                                        INQUIRY_OPTIONS[(idx + 1) % INQUIRY_OPTIONS.length];
                                      setArea(next.label);
                                    } else if (e.key === 'ArrowUp') {
                                      e.preventDefault();
                                      const prev =
                                        INQUIRY_OPTIONS[
                                          (idx - 1 + INQUIRY_OPTIONS.length) %
                                            INQUIRY_OPTIONS.length
                                        ];
                                      setArea(prev.label);
                                    } else if (e.key === 'Enter' || e.key === ' ') {
                                      e.preventDefault();
                                      setArea(option.label);
                                      setDropdownOpen(false);
                                    }
                                  }}
                                  style={
                                    isSelected
                                      ? {
                                          boxShadow:
                                            'inset 0 1px 0 rgba(255,255,255,0.08), 0 4px 12px rgba(0,0,0,0.22)',
                                        }
                                      : undefined
                                  }
                                  className={`flex w-full items-center justify-between gap-3 rounded-full px-3.5 py-2.5 text-left transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24] ${
                                    isSelected
                                      ? 'border border-white/[0.08] bg-white/[0.12] text-white'
                                      : 'border border-transparent text-[#F5F5F2]/80 hover:border-white/[0.06] hover:bg-white/[0.08] hover:text-white'
                                  }`}
                                >
                                  <span className="flex min-w-0 items-center gap-3">
                                    <Icon
                                      className={`h-4 w-4 shrink-0 ${
                                        isSelected ? 'text-[#F16A24]' : 'text-[#F5F5F2]/65'
                                      }`}
                                    />
                                    <span className="truncate text-xs font-medium sm:text-[13px]">
                                      {option.label}
                                    </span>
                                  </span>

                                  {isSelected && (
                                    <Check className="h-3.5 w-3.5 shrink-0 text-[#F16A24]" />
                                  )}
                                </button>
                              </React.Fragment>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* First Name & Last Name */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-first-name"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#244B59]"
                    >
                      First Name <span className="text-[#F16A24]">*</span>
                    </label>
                    <input
                      id="contact-first-name"
                      type="text"
                      required
                      aria-invalid={Boolean(error && !firstName.trim())}
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Aarav"
                      className="mt-1 min-h-[44px] w-full border-b border-[#080808]/20 bg-transparent py-2.5 text-sm font-medium text-[#080808] placeholder:text-[#080808]/35 transition-colors focus:border-[#F16A24] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-last-name"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#244B59]"
                    >
                      Last Name <span className="text-[#F16A24]">*</span>
                    </label>
                    <input
                      id="contact-last-name"
                      type="text"
                      required
                      aria-invalid={Boolean(error && !lastName.trim())}
                      value={lastName}
                      onChange={(e) => {
                        setLastName(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Mehta"
                      className="mt-1 min-h-[44px] w-full border-b border-[#080808]/20 bg-transparent py-2.5 text-sm font-medium text-[#080808] placeholder:text-[#080808]/35 transition-colors focus:border-[#F16A24] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Work Email & Phone Number */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#244B59]"
                    >
                      Email Address <span className="text-[#F16A24]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      aria-invalid={emailHasError}
                      aria-describedby={emailHasError ? 'contact-email-error' : undefined}
                      value={email}
                      onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="aarav@company.com"
                      className={`mt-1 min-h-[44px] w-full border-b bg-transparent py-2.5 text-sm font-medium text-[#080808] placeholder:text-[#080808]/35 transition-colors focus:outline-none ${
                        emailHasError
                          ? 'border-[#d9381e] focus:border-[#d9381e]'
                          : 'border-[#080808]/20 focus:border-[#F16A24]'
                      }`}
                    />
                    {emailHasError && (
                      <p id="contact-email-error" className="mt-1 text-[11px] font-medium text-[#d9381e]">
                        {!email.trim()
                          ? 'Email address is required.'
                          : 'Invalid email address (e.g. name@company.com).'}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#244B59]"
                    >
                      Phone Number <span className="text-[#F16A24]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      inputMode="tel"
                      autoComplete="tel"
                      aria-invalid={phoneHasError}
                      aria-describedby={phoneHasError ? 'contact-phone-error' : undefined}
                      value={phone}
                      onBlur={() => setTouched((prev) => ({ ...prev, phone: true }))}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="98765 43210"
                      className={`mt-1 min-h-[44px] w-full border-b bg-transparent py-2.5 text-sm font-medium text-[#080808] placeholder:text-[#080808]/35 transition-colors focus:outline-none ${
                        phoneHasError
                          ? 'border-[#d9381e] focus:border-[#d9381e]'
                          : 'border-[#080808]/20 focus:border-[#F16A24]'
                      }`}
                    />
                    {phoneHasError && (
                      <p id="contact-phone-error" className="mt-1 text-[11px] font-medium text-[#d9381e]">
                        {!phone.trim()
                          ? 'Phone number is required.'
                          : 'Please enter a valid 10-digit phone number.'}
                      </p>
                    )}
                  </div>
                </div>

                {/* Company / Handle */}
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#244B59]"
                  >
                    Company / Handle{' '}
                    <span className="font-normal text-[#080808]/45">(Optional)</span>
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Corp or @handle"
                    className="mt-1 min-h-[44px] w-full border-b border-[#080808]/20 bg-transparent py-2.5 text-sm font-medium text-[#080808] placeholder:text-[#080808]/35 transition-colors focus:border-[#F16A24] focus:outline-none"
                  />
                </div>

                {/* Questions or Project Scope (Optional) */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#244B59]"
                  >
                    Questions or Project Scope{' '}
                    <span className="font-normal text-[#080808]/45">(Optional)</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={2}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Tell us what you are automating or building..."
                    className="mt-1 w-full resize-none border-b border-[#080808]/20 bg-transparent py-2 text-sm font-medium text-[#080808] placeholder:text-[#080808]/35 transition-colors focus:border-[#F16A24] focus:outline-none"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#F16A24]/30 bg-[#F16A24]/10 px-4 py-2 text-xs font-medium text-[#c24b0d]"
                  >
                    {error}
                  </div>
                )}

                {/* Glowing Orange Submit Pill — Smooth Upward Entrance */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-wrap items-center justify-between gap-4 pt-1"
                >
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-4 rounded-full bg-[#F16A24] py-2.5 pl-7 pr-2.5 text-sm font-semibold text-white shadow-glowOrange transition-all duration-200 hover:bg-[#e05d19] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24] focus-visible:ring-offset-2"
                  >
                    <span>Submit</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition-transform duration-200 group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4 text-white" />
                    </span>
                  </button>

                  <span className="text-xs text-[#080808]/55">
                    Confidential • Discovery-first review
                  </span>
                </motion.div>
              </form>
            )}
          </div>

          {/* Right Column: Minimal Sculpted Notched Frosted Glass Card Over Wave */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:col-span-6 lg:justify-center"
          >
            <div className="relative w-full max-w-[420px]">
              {/* Precision Machined SVG Clip Paths (objectBoundingBox for Responsive Safari Support) */}
              <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true">
                <defs>
                  {/* Main Card With Molded Bottom-Right Cutout */}
                  <clipPath id={cardClipId} clipPathUnits="objectBoundingBox">
                    <path d="M 0.085 0 L 0.915 0 Q 1 0 1 0.08 L 1 0.695 C 1 0.752 0.958 0.78 0.89 0.78 L 0.635 0.78 C 0.59 0.78 0.565 0.795 0.54 0.832 L 0.46 0.948 C 0.432 0.985 0.405 1 0.355 1 L 0.085 1 Q 0 1 0 0.92 L 0 0.08 Q 0 0 0.085 0 Z" />
                  </clipPath>

                  {/* Detached Companion Pill Nested Parallel in Bottom-Right Pocket */}
                  <clipPath id={notchTileClipId} clipPathUnits="objectBoundingBox">
                    <path d="M 0.21 0.14 C 0.245 0.04 0.28 0 0.35 0 L 0.85 0 Q 1 0 1 0.18 L 1 0.74 Q 1 1 0.83 1 L 0.10 1 C 0.01 1 -0.015 0.88 0.035 0.74 L 0.21 0.14 Z" />
                  </clipPath>
                </defs>
              </svg>

              {/* Soft Ambient Floor Shadow Beneath Sculpted Card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 -bottom-5 h-10 rounded-full bg-[#080808]/45 blur-2xl"
              />

              {/* Sculpted Molded Container */}
              <div className="relative h-[400px] w-full sm:h-[450px]">
                {/* Main Translucent Smoked Frosted Glass Card */}
                <div
                  style={{
                    clipPath: `url(#${cardClipId})`,
                    WebkitClipPath: `url(#${cardClipId})`,
                    background:
                      'linear-gradient(148deg, rgba(17, 29, 36, 0.84) 0%, rgba(10, 17, 22, 0.9) 55%, rgba(8, 12, 16, 0.94) 100%)',
                  }}
                  className="relative flex h-full w-full flex-col justify-between p-6 text-[#F5F5F2] backdrop-blur-2xl backdrop-saturate-[165%] sm:p-9"
                >
                  {/* Crisp Specular Hairline Contour Tracing Exact Molded Glass Silhouette */}
                  <svg
                    viewBox="0 0 1000 1000"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <defs>
                      <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(255, 255, 255, 0.22)" />
                        <stop offset="45%" stopColor="rgba(255, 255, 255, 0.07)" />
                        <stop offset="100%" stopColor="rgba(241, 106, 36, 0.28)" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 85 1.5 L 915 1.5 Q 998.5 1.5 998.5 80 L 998.5 695 C 998.5 752 958 778.5 890 778.5 L 635 778.5 C 590 778.5 565 795 540 832 L 460 948 C 432 985 405 998.5 355 998.5 L 85 998.5 Q 1.5 998.5 1.5 920 L 1.5 80 Q 1.5 1.5 85 1.5 Z"
                      fill="none"
                      stroke={`url(#${rimGradId})`}
                      strokeWidth="1.5"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>

                  {/* Top Row: Official Logo + Quiet Editorial Coordinates */}
                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <img
                        src="/assets/nimble-logo-dark.png"
                        alt="Nimble AI Studio"
                        decoding="async"
                        className="h-7 w-auto object-contain sm:h-8"
                      />
                      <p className="mt-2.5 text-[11px] font-medium tracking-wide text-[#F5F5F2]/55">
                        Building Intelligence. Creating Possibilities.
                      </p>
                    </div>

                    <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F16A24]">
                      Studio
                    </span>
                  </div>

                  {/* Center Focal Zone: Minimal Studio Details */}
                  <div className="relative my-auto space-y-6 pt-2">
                    <div>
                      <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F5F5F2]/45">
                        <Mail className="h-3.5 w-3.5 text-[#F16A24]" />
                        <span>Direct Line</span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2 sm:mt-2 sm:gap-2.5">
                        <a
                          href="mailto:nimbleaistudio@gmail.com"
                          className="inline-flex min-h-[40px] items-center font-display text-base font-bold tracking-tight text-white transition-colors hover:text-[#F16A24] sm:min-h-0 sm:text-xl"
                        >
                          nimbleaistudio@gmail.com
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label="Copy email address"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.06] px-3.5 py-1.5 font-mono text-[10px] font-medium text-[#F5F5F2]/75 transition-colors hover:border-[#F16A24]/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24] sm:min-h-0 sm:px-2.5 sm:py-0.5"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-400" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-t border-white/[0.07] pt-5">
                      <div>
                        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5F5F2]/45">
                          <MapPin className="h-3 w-3 text-[#F16A24]" />
                          <span>Footprint</span>
                        </div>
                        <div className="mt-1.5 text-xs font-semibold text-white">
                          India-First • Global
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5F5F2]/45">
                          <Layers className="h-3 w-3 text-[#F16A24]" />
                          <span>Divisions</span>
                        </div>
                        <div className="mt-1.5 text-xs font-semibold text-white">
                          Solutions &amp; SaaS
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Left Social Dock (Cleanly Cleared of Bottom-Right Cutout) */}
                  <div className="relative flex w-[48%] items-center gap-1.5 pt-2 sm:w-[42%] sm:gap-2.5">
                    {SOCIAL_LINKS.map((soc) => {
                      const Icon = soc.icon;
                      return (
                        <a
                          key={soc.label}
                          href={soc.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={soc.label}
                          className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.06] text-[#F5F5F2]/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F16A24]/60 hover:bg-[#F16A24] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24] sm:h-9 sm:w-9"
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </a>
                      );
                    })}
                  </div>
                </div>

                {/* Detached Chamfered Companion Glass Tile Tucked Inside Cutout Pocket */}
                <a
                  href="mailto:nimbleaistudio@gmail.com"
                  style={{
                    clipPath: `url(#${notchTileClipId})`,
                    WebkitClipPath: `url(#${notchTileClipId})`,
                    background:
                      'linear-gradient(145deg, rgba(24, 48, 58, 0.9) 0%, rgba(12, 22, 27, 0.95) 100%)',
                  }}
                  className="group absolute bottom-0 right-0 flex h-[18.5%] w-[52.5%] items-center justify-end gap-2.5 px-5 text-white backdrop-blur-2xl transition-transform duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24]"
                >
                  {/* Matching Hairline Glass Rim on Detached Pill */}
                  <svg
                    viewBox="0 0 1000 1000"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <path
                      d="M 210 140 C 245 40 280 4 350 4 L 850 4 Q 996 4 996 180 L 996 740 Q 996 996 830 996 L 100 996 C 12 996 -10 880 35 740 Z"
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.16)"
                      strokeWidth="1.5"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>

                  <span className="relative font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5F5F2]/85 transition-colors group-hover:text-white">
                    Say Hello
                  </span>
                  <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F16A24] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
