'use client';

import { useRef, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, Send } from 'lucide-react';
import { COLLABORATION_SCOPES, PROFILE_INFO } from '../data/portfolioData';
import { buildContactActionPayload, type ContactChannel } from '../utils/portfolioLogic';
import { BlurReveal, FRAMER_SPRING } from './MotionPrimitives';
import { WaitingCat } from './WaitingCat';

interface LetsWorkTogetherSectionProps {
  onNotify: (message: string) => void;
}

export function LetsWorkTogetherSection({
  onNotify,
}: LetsWorkTogetherSectionProps) {
  const [selectedScopes, setSelectedScopes] = useState<string[]>(['Full-Stack Web']);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isMessageFocused, setIsMessageFocused] = useState(false);
  const [channel, setChannel] = useState<ContactChannel>('whatsapp');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [lastDispatched, setLastDispatched] = useState<{
    channel: ContactChannel;
    url: string;
  } | null>(null);

  const messageTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  const toggleScope = (scope: string) => {
    setSelectedScopes((current) =>
      current.includes(scope)
        ? current.filter((item) => item !== scope)
        : [...current, scope]
    );
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(PROFILE_INFO.email).catch(() => {});
    }
    onNotify('Email address copied to clipboard.');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!message.trim()) {
      setValidationError('Please describe your project, internship, or collaboration brief.');
      messageTextareaRef.current?.focus();
      return;
    }

    setValidationError(null);

    const payload = buildContactActionPayload({
      scopes: selectedScopes,
      senderName,
      senderEmail,
      message,
      channel,
      whatsappPhone: PROFILE_INFO.whatsappDigits,
      recipientEmail: PROFILE_INFO.email,
    });

    const link = document.createElement('a');
    link.href = payload.url;
    if (channel === 'whatsapp') {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setLastDispatched({ channel, url: payload.url });
    onNotify(
      channel === 'whatsapp'
        ? 'Opening WhatsApp with your formatted inquiry...'
        : 'Opening Email composer with your formatted inquiry...'
    );
  };

  return (
    <section
      id="contact"
      aria-label="Let's talk contact section"
      className="scroll-mt-28 border-t border-black/[0.08] dark:border-white/[0.08] pt-16 sm:pt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Majd-modeled "Let's talk." intro + direct quick-copy links */}
        <BlurReveal className="lg:col-span-5 space-y-6">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-neutral-500 dark:text-zinc-400">
              /Get in Touch
            </p>
            <h2 className="mt-2 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.04em] text-[#111111] dark:text-[#FAFAFA]">
              Let&apos;s talk.
            </h2>
          </div>

          <p className="text-base leading-relaxed text-neutral-600 dark:text-zinc-400 max-w-md">
            Whether you have a project, role, or collaboration in mind, feel free to reach out. Pick
            a topic, share a quick brief, and send it straight to my WhatsApp or Email.
          </p>

          {/* Direct Email & WhatsApp quick-copy links */}
          <div className="pt-4 border-t border-black/[0.08] dark:border-white/[0.08] space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-neutral-400 dark:text-zinc-500">
                  Email
                </div>
                <a
                  href={`mailto:${PROFILE_INFO.email}`}
                  className="text-sm font-semibold text-[#111111] hover:text-emerald-700 dark:text-[#FAFAFA] dark:hover:text-emerald-400 transition-colors break-all"
                >
                  {PROFILE_INFO.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-black/[0.08] bg-white/80 px-3 text-xs font-medium text-neutral-600 hover:border-black/20 hover:text-[#111111] dark:border-white/[0.1] dark:bg-zinc-900/75 dark:text-zinc-300 dark:hover:text-white transition-colors shrink-0"
              >
                <Copy className="h-3 w-3" aria-hidden="true" />
                <span>Copy</span>
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <div className="min-w-0">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-neutral-400 dark:text-zinc-500">
                  WhatsApp
                </div>
                <p className="text-xs text-neutral-600 dark:text-zinc-400 mt-0.5">
                  Direct chat for quick inquiries
                </p>
              </div>
              <a
                href={PROFILE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-emerald-600/30 bg-emerald-500/[0.08] px-4 text-xs font-semibold text-emerald-700 hover:border-emerald-600/50 hover:bg-emerald-500/[0.14] dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:border-emerald-400/50 transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </div>
        </BlurReveal>

        {/* Right Column: Clean Inquiry Form Card */}
        <BlurReveal delay={0.08} className="editorial-card lg:col-span-7 p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {/* Multi-select Role/Scope Pills */}
            <div className="space-y-2.5">
              <div className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-500 dark:text-zinc-400">
                Scope / Role
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Select scope or role">
                {COLLABORATION_SCOPES.map((scope) => {
                  const isActive = selectedScopes.includes(scope);
                  return (
                    <motion.button
                      key={scope}
                      type="button"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.94 }}
                      transition={{ type: 'spring', ...FRAMER_SPRING }}
                      onClick={() => toggleScope(scope)}
                      aria-pressed={isActive}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                        isActive
                          ? 'border-[#111111] bg-[#111111] text-white dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#0A0A0B]'
                          : 'border-black/[0.1] bg-white/75 text-neutral-700 hover:border-black/25 dark:border-white/[0.1] dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:border-white/25'
                      }`}
                    >
                      {isActive && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                      <span>{scope}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Name & Email Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] uppercase tracking-[0.1em] text-neutral-500 dark:text-zinc-400 mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(event) => setSenderName(event.target.value)}
                  placeholder="Raka Pratama"
                  className="w-full rounded-xl border border-black/[0.1] bg-white/90 px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-neutral-400 focus:border-[#111111] focus:outline-none dark:border-white/[0.12] dark:bg-zinc-950/75 dark:text-[#FAFAFA] dark:placeholder:text-zinc-500 dark:focus:border-zinc-300 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] uppercase tracking-[0.1em] text-neutral-500 dark:text-zinc-400 mb-1.5"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={senderEmail}
                  onChange={(event) => setSenderEmail(event.target.value)}
                  placeholder="raka@company.com"
                  className="w-full rounded-xl border border-black/[0.1] bg-white/90 px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-neutral-400 focus:border-[#111111] focus:outline-none dark:border-white/[0.12] dark:bg-zinc-950/75 dark:text-[#FAFAFA] dark:placeholder:text-zinc-500 dark:focus:border-zinc-300 transition-colors"
                />
              </div>
            </div>

            {/* Message / Brief Textarea */}
            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] uppercase tracking-[0.1em] text-neutral-500 dark:text-zinc-400 mb-1.5"
              >
                Message / Brief
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute -top-[35px] right-4 z-10">
                  <WaitingCat isFocused={isMessageFocused} />
                </div>
                <textarea
                  ref={messageTextareaRef}
                  id="contact-message"
                  rows={4}
                  value={message}
                  onFocus={() => setIsMessageFocused(true)}
                  onBlur={() => setIsMessageFocused(false)}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    if (validationError) setValidationError(null);
                  }}
                  placeholder="Tell me about the system, timeline, or role you have in mind..."
                  className="w-full rounded-xl border border-black/[0.1] bg-white/90 px-3.5 py-3 text-sm text-[#111111] placeholder:text-neutral-400 focus:border-[#111111] focus:outline-none dark:border-white/[0.12] dark:bg-zinc-950/75 dark:text-[#FAFAFA] dark:placeholder:text-zinc-500 dark:focus:border-zinc-300 transition-colors resize-y"
                />
              </div>
              {validationError && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {validationError}
                </p>
              )}
            </div>

            {/* Channel Toggle & Prominent Send Button */}
            <div className="pt-2 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div
                role="radiogroup"
                aria-label="Choose send channel"
                className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-neutral-100/80 p-1 dark:border-white/[0.09] dark:bg-zinc-950/70 self-start sm:self-auto"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={channel === 'whatsapp'}
                  onClick={() => setChannel('whatsapp')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    channel === 'whatsapp'
                      ? 'bg-white text-emerald-700 shadow-xs dark:bg-zinc-800 dark:text-emerald-300'
                      : 'text-neutral-600 hover:text-[#111111] dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={channel === 'email'}
                  onClick={() => setChannel('email')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    channel === 'email'
                      ? 'bg-white text-[#111111] shadow-xs dark:bg-zinc-800 dark:text-[#FAFAFA]'
                      : 'text-neutral-600 hover:text-[#111111] dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Email</span>
                </button>
              </div>

              <motion.button
                type="submit"
                initial="rest"
                whileHover="hover"
                whileTap={{ scale: 0.97 }}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#111111] px-6 text-sm font-semibold text-white hover:bg-neutral-800 dark:bg-[#FAFAFA] dark:text-[#0A0A0B] dark:hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <span>Send Message</span>
                <motion.span
                  variants={{
                    rest: { x: 0, y: 0, rotate: 0 },
                    hover: { x: 4, y: -3, rotate: -8 },
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="inline-flex items-center"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </motion.span>
              </motion.button>
            </div>

            {lastDispatched && (
              <div
                data-testid="contact-dispatch-confirmation"
                className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] px-4 py-3 text-xs text-neutral-700 dark:text-zinc-300 flex flex-wrap items-center justify-between gap-2"
              >
                <span>
                  Prepared {lastDispatched.channel === 'whatsapp' ? 'WhatsApp' : 'Email'} inquiry (
                  <strong>{selectedScopes.length > 0 ? selectedScopes.join(', ') : 'General Inquiry'}</strong>).
                </span>
                <a
                  href={lastDispatched.url}
                  target={lastDispatched.channel === 'whatsapp' ? '_blank' : undefined}
                  rel={lastDispatched.channel === 'whatsapp' ? 'noopener noreferrer' : undefined}
                  className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-600 dark:text-emerald-400"
                >
                  Open {lastDispatched.channel === 'whatsapp' ? 'WhatsApp' : 'Email'} again
                </a>
              </div>
            )}
          </form>
        </BlurReveal>
      </div>
    </section>
  );
}
