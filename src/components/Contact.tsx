import React, { useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, Loader2, Mail } from 'lucide-react';
import { GlowOrb } from './GlowOrb';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error' | 'mailto';

/**
 * Clean static Contact section (scroll, pulse, and spark animations removed).
 */
export const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<typeof form>>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

  const validate = () => {
    const next: Partial<typeof form> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.contactDirectValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (endpoint && endpoint.trim().length > 0) {
      setStatus('submitting');
      setStatusMessage('');
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        setStatus('success');
        setStatusMessage('Your message was delivered successfully. I will get back to you soon.');
        setForm({ name: '', email: '', message: '' });
      } catch {
        setStatus('error');
        setStatusMessage(
          'Could not reach the configured email service. Please try again or email directly.'
        );
      }
      return;
    }

    const mailtoUrl = `mailto:${encodeURIComponent(PORTFOLIO_CONFIG.contactEmail)}?subject=${encodeURIComponent(
      `[Portfolio Inquiry] From ${form.name}`
    )}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
    window.location.href = mailtoUrl;
    setStatus('mailto');
    setStatusMessage(
      'No email backend is configured yet (set VITE_CONTACT_ENDPOINT in .env). Your email app has been opened with your message prefilled.'
    );
  };

  const inputBase =
    'w-full rounded-md border bg-[#0e0404]/85 px-3.5 py-3 text-base text-white placeholder:text-white/30 focus:outline-none focus:ring-1 sm:py-2.5 sm:text-[13px]';

  return (
    <section
      id="contact"
      className="relative z-10 scroll-mt-20 overflow-hidden px-6 py-20 sm:py-28"
    >
      <GlowOrb
        size={420}
        color="crimson"
        intensity={0.55}
        pulse={false}
        className="absolute bottom-[-80px] left-1/2 -z-10 -translate-x-1/2 blur-[85px]"
      />
      <GlowOrb
        size={180}
        color="orange"
        intensity={0.38}
        pulse={false}
        className="absolute left-[18%] top-[38%] -z-10 blur-[48px]"
      />
      <GlowOrb
        size={160}
        color="ember"
        intensity={0.3}
        pulse={false}
        className="absolute bottom-[20%] right-[16%] -z-10 blur-[45px]"
      />

      {/* Static subtle ember dots flanking the Contact form */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        {[
          { left: '12%', top: '26%', size: 4, color: '#FF9A5A', glow: '#FF4518' },
          { left: '19%', top: '52%', size: 3, color: '#FFD29E', glow: '#FF5522' },
          { left: '15%', top: '74%', size: 5, color: '#FF6A28', glow: '#FF1810' },
          { left: '24%', top: '18%', size: 3, color: '#FF5522', glow: '#FF1010' },
          { left: '74%', top: '20%', size: 3.5, color: '#FFA866', glow: '#FF3A12' },
          { left: '80%', top: '34%', size: 5.5, color: '#FFD9AD', glow: '#FF5522' },
          { left: '84%', top: '58%', size: 3, color: '#FF6A28', glow: '#FF1810' },
          { left: '77%', top: '70%', size: 4.5, color: '#FF9A5A', glow: '#FF3A12' },
        ].map((s, idx) => (
          <span
            key={idx}
            className="absolute rounded-full"
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              backgroundColor: s.color,
              boxShadow: `0 0 ${s.size * 3.2}px ${s.glow}`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-xl">
        <div className="flex flex-col items-center text-center">
          <div className="mb-2 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF1010] shadow-[0_0_10px_#FF1010]" />
            <span className="font-heading text-[10px] font-bold uppercase tracking-[0.28em] text-[#FF3A12]">
              {PORTFOLIO_CONFIG.contactEyebrow}
            </span>
          </div>

          <h2 className="font-heading text-3xl font-extrabold uppercase tracking-[-0.02em] text-white sm:text-4xl">
            {PORTFOLIO_CONFIG.contactHeading}
            <span className="red-dot">.</span>
          </h2>
        </div>

        <div className="mt-7 flex justify-start">
          <button
            type="button"
            onClick={handleCopy}
            className="group inline-flex min-h-[44px] w-full items-center justify-between gap-2.5 rounded-lg border border-white/15 bg-[#120505]/75 px-3.5 py-2.5 backdrop-blur-md hover:border-[#FF1818]/55 sm:w-auto sm:justify-start"
            aria-label="Copy direct contact email"
          >
            <span className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#FF1010]/18 text-[#FF3A12] sm:h-6 sm:w-6">
                <Mail size={14} />
              </span>
              <div className="text-left">
                <p className="font-heading text-[9px] font-bold uppercase tracking-[0.18em] text-white/45">
                  {PORTFOLIO_CONFIG.contactDirectLabel}
                </p>
                <p className="text-xs font-medium text-white/90 sm:text-[11px]">
                  {PORTFOLIO_CONFIG.contactDirectValue}
                </p>
              </div>
            </span>
            <span className="ml-1 text-white/40 group-hover:text-white">
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={13} />}
            </span>
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="glass-panel-red mt-3.5 rounded-xl p-5 sm:p-6"
        >
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-white/75"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => {
                  setForm({ ...form, name: e.target.value });
                  if (errors.name) setErrors({ ...errors, name: undefined });
                }}
                placeholder="Your Name"
                className={`${inputBase} ${
                  errors.name
                    ? 'border-[#FF2020] focus:ring-[#FF2020]/50'
                    : 'border-white/15 focus:border-[#FF1818] focus:ring-[#FF1818]/40'
                }`}
              />
              {errors.name && <p className="mt-1 text-[11px] text-[#FF5A4F]">{errors.name}</p>}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-white/75"
              >
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => {
                  setForm({ ...form, email: e.target.value });
                  if (errors.email) setErrors({ ...errors, email: undefined });
                }}
                placeholder="your.email@example.com"
                className={`${inputBase} ${
                  errors.email
                    ? 'border-[#FF2020] focus:ring-[#FF2020]/50'
                    : 'border-white/15 focus:border-[#FF1818] focus:ring-[#FF1818]/40'
                }`}
              />
              {errors.email && <p className="mt-1 text-[11px] text-[#FF5A4F]">{errors.email}</p>}
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="contact-message"
              className="mb-1.5 block font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-white/75"
            >
              Message / Project Scope
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={form.message}
              onChange={(e) => {
                setForm({ ...form, message: e.target.value });
                if (errors.message) setErrors({ ...errors, message: undefined });
              }}
              placeholder="Let's build something cinematic together..."
              className={`${inputBase} resize-none ${
                errors.message
                  ? 'border-[#FF2020] focus:ring-[#FF2020]/50'
                  : 'border-white/15 focus:border-[#FF1818] focus:ring-[#FF1818]/40'
              }`}
            />
            {errors.message && <p className="mt-1 text-[11px] text-[#FF5A4F]">{errors.message}</p>}
          </div>

          {status !== 'idle' && status !== 'submitting' && statusMessage && (
            <div
              role="status"
              className={`mt-4 flex items-start gap-2.5 rounded-lg border px-3 py-2 text-xs ${
                status === 'success'
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                  : status === 'mailto'
                    ? 'border-amber-500/40 bg-amber-500/10 text-amber-100'
                    : 'border-[#FF2020]/50 bg-[#FF1010]/15 text-red-100'
              }`}
            >
              {status === 'success' ? (
                <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-400" />
              ) : (
                <AlertCircle
                  size={15}
                  className={`mt-0.5 shrink-0 ${
                    status === 'mailto' ? 'text-amber-400' : 'text-[#FF3B30]'
                  }`}
                />
              )}
              <span>{statusMessage}</span>
            </div>
          )}

          <div className="mt-5 flex justify-center">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="btn-crimson-glow inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-7 py-3 font-heading text-xs font-bold uppercase tracking-[0.14em] text-white disabled:opacity-60 sm:w-auto sm:py-2.5 sm:text-[11px]"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <span>Send Message</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
