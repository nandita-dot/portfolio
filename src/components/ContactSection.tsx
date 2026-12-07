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
          <span className="font-pixel text-sm text-[#64D98B] sm:text-base">
            &gt; END_SESSION
          </span>
          <span className="font-mono-code text-xs text-[#929B9A]">// connect_with_nandita</span>
        </div>
        <h2 id="contact-heading" className="text-section-title font-bold text-[#F1E8CF]">
          Let&apos;s connect.
        </h2>
        <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-[#929B9A] xl:text-base">
          Working on AI/ML, backend engineering, or distributed systems? Reach out directly by email or social channels.
        </p>
      </div>

      {/* Two main buttons */}
      <div className="flex flex-wrap items-center gap-3">
        <Magnetic>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="font-mono-code inline-flex min-h-[46px] items-center gap-2.5 rounded-[8px] bg-[#64D98B] px-5 py-3 text-sm font-semibold text-[#0D1015] transition-colors hover:bg-[#7CE39E]"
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
            className="font-mono-code inline-flex min-h-[46px] items-center gap-2 rounded-[8px] border border-[#2A333E] bg-[#171C24] px-5 py-3 text-sm font-medium text-[#F1E8CF] transition-colors hover:border-[#64D98B] hover:text-[#64D98B]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </Magnetic>
      </div>

      {/* Inline contact links */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#2A333E] pt-4 text-xs font-medium">
        <a
          href={`mailto:${profile.email}`}
          className="font-mono-code inline-flex min-h-[44px] items-center text-[#64D98B] underline decoration-[#369C68] underline-offset-4 hover:text-[#F1E8CF]"
        >
          {profile.email}
        </a>

        {profile.links.map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-code inline-flex min-h-[44px] items-center gap-1.5 text-[#E7E9E8] hover:text-[#64D98B]"
          >
            <span>{link.label}</span>
            <ExternalLink className="h-3 w-3 text-[#929B9A]" aria-hidden="true" />
          </a>
        ))}

        <a
          href={`./${profile.resumeFileName}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono-code inline-flex min-h-[44px] items-center gap-1.5 text-[#929B9A] underline decoration-[#2A333E] underline-offset-4 hover:text-[#64D98B]"
        >
          <span>View Resume PDF</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );

  const visualColumn = (
    <>
      <div className="overflow-hidden rounded-[14px] border border-[#2A333E] bg-[#171C24]">
        <div className="flex items-center justify-between border-b border-[#2A333E] bg-[#10151C] px-5 py-3">
          <span className="font-mono-code text-xs font-semibold text-[#64D98B]">
            $ ./connect-with-nandita
          </span>
          <span className="font-pixel text-[10px] text-[#929B9A]">STATUS</span>
        </div>

        <div className="grid grid-cols-2 gap-3.5 p-5 sm:p-6">
          {CONTACT_KPIS.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-[10px] border border-[#2A333E] bg-[#0D1015] p-4"
            >
              <p className="font-mono-code text-xl font-bold text-[#F1E8CF] xl:text-2xl">
                {kpi.value}
              </p>
              <p className="font-mono-code mt-1 text-xs text-[#929B9A]">{kpi.label}</p>
            </div>
          ))}
        </div>

        <div className="font-mono-code border-t border-[#2A333E] bg-[#10151C] px-5 py-3 text-xs text-[#929B9A]">
          &gt; {profile.name} · {profile.institution} ({profile.studyPeriod})
        </div>
      </div>

      {/* Confirmation toast cleanly above rolling ball track (z-50) */}
      <div
        role="status"
        aria-live="polite"
        className={`font-mono-code fixed right-6 z-50 rounded-[8px] border border-[#64D98B] bg-[#171C24] px-5 py-3 text-xs font-medium text-[#64D98B] shadow-2xl transition-all duration-200 ${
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
