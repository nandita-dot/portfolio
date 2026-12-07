import { Check, Copy, Download, ExternalLink } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { Magnetic } from './Magnetic';
import { SectionShell } from './SectionShell';

const CONTACT_KPIS = [
  { value: 'Bangalore', label: 'Karnataka, IN' },
  { value: '2027', label: 'BE CSE Grad' },
  { value: profile.cgpa, label: 'Current CGPA' },
  { value: 'Active', label: 'LedgerFlow Build' },
] as const;

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const input = document.createElement('textarea');
        input.value = profile.email;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.left = '-9999px';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const textColumn = (
    <div className="space-y-5">
      <div>
        <div className="mb-1.5 flex items-center gap-3">
          <span className="font-pixel text-sm text-accent sm:text-base">
            &gt; END_SESSION
          </span>
          <span className="font-mono-code text-xs text-muted">// connect_with_nandita</span>
        </div>
        <h2 id="contact-heading" className="text-section-title font-bold text-heading">
          Let&apos;s connect.
        </h2>
        <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-muted xl:text-base">
          Working on AI/ML, backend engineering, or distributed systems? Reach out directly by email or social channels.
        </p>
      </div>

      {/* Two main buttons */}
      <div className="flex flex-wrap items-center gap-3">
        <Magnetic>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="font-mono-code inline-flex min-h-[46px] items-center gap-2.5 rounded-[8px] bg-accent-fill px-5 py-3 text-sm font-semibold text-accent-fg transition-opacity hover:opacity-90"
          >
            {copied ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Copy email</span>
          </button>
        </Magnetic>

        <Magnetic>
          <a
            href={`./${profile.resumeFileName}`}
            download={profile.resumeFileName}
            className="font-mono-code inline-flex min-h-[46px] items-center gap-2 rounded-[8px] border border-line bg-surface px-5 py-3 text-sm font-medium text-heading transition-colors hover:border-accent hover:text-accent"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </Magnetic>
      </div>

      {/* Inline contact links */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-xs font-medium">
        <a
          href={`mailto:${profile.email}`}
          className="font-mono-code inline-flex min-h-[44px] items-center text-accent underline decoration-accent-dim underline-offset-4 hover:text-heading"
        >
          {profile.email}
        </a>

        {profile.links.map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-code inline-flex min-h-[44px] items-center gap-1.5 text-ink hover:text-accent"
          >
            <span>{link.label}</span>
            <ExternalLink className="h-3 w-3 text-muted" aria-hidden="true" />
          </a>
        ))}

        <a
          href={`./${profile.resumeFileName}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono-code inline-flex min-h-[44px] items-center gap-1.5 text-muted underline decoration-line underline-offset-4 hover:text-accent"
        >
          <span>View Resume PDF</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );

  const visualColumn = (
    <>
      <div className="overflow-hidden rounded-[14px] border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line bg-deep px-5 py-3">
          <span className="font-mono-code text-xs font-semibold text-accent">
            $ ./connect-with-nandita
          </span>
          <span className="font-pixel text-[10px] text-muted">STATUS</span>
        </div>

        <div className="grid grid-cols-2 gap-3.5 p-5 sm:p-6">
          {CONTACT_KPIS.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-[10px] border border-line bg-charcoal p-4"
            >
              <p className="font-mono-code text-xl font-bold text-heading xl:text-2xl">
                {kpi.value}
              </p>
              <p className="font-mono-code mt-1 text-xs text-muted">{kpi.label}</p>
            </div>
          ))}
        </div>

        <div className="font-mono-code border-t border-line bg-deep px-5 py-3 text-xs text-muted">
          &gt; {profile.name} · {profile.institution} ({profile.studyPeriod})
        </div>
      </div>

      {/* Confirmation toast cleanly above rolling ball track (z-50) */}
      <div
        role="status"
        aria-live="polite"
        className={`font-mono-code fixed right-6 z-50 rounded-[8px] border border-accent bg-surface px-5 py-3 text-xs font-medium text-accent shadow-2xl transition-all duration-200 ${
          copied
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
        style={{ bottom: 'max(1.75rem, env(safe-area-inset-bottom))' }}
      >
        Email copied
      </div>
    </>
  );

  return (
    <SectionShell
      id="contact"
      headingId="contact-heading"
      visualFirstOnDesktop={false}
      textColumn={textColumn}
      visualColumn={visualColumn}
    />
  );
}
