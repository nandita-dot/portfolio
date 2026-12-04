import { Check, Copy, Download, ExternalLink } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { Magnetic } from './Magnetic';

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

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="dotted-green-divider mb-14" aria-hidden="true" />

      <div className="overflow-hidden rounded-[14px] border border-[#2A333E] bg-[#171C24]">
        {/* Terminal Header Bar */}
        <div className="flex items-center justify-between border-b border-[#2A333E] bg-[#10151C] px-5 py-3">
          <span className="font-mono-code text-xs font-semibold text-[#64D98B]">
            $ ./connect-with-nandita
          </span>
          <span className="font-pixel text-[10px] text-[#929B9A]">END SESSION</span>
        </div>

        <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <h2 id="contact-heading" className="text-section-title font-bold text-[#F1E8CF]">
              Let&apos;s connect.
            </h2>
            <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-[#929B9A]">
              Based in {profile.location}. Working on something interesting in AI/ML, backend engineering, or distributed systems? Reach out directly.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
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
                  className="font-mono-code inline-flex min-h-[46px] items-center gap-2 rounded-[8px] border border-[#2A333E] bg-[#0D1015] px-5 py-3 text-sm font-medium text-[#F1E8CF] transition-colors hover:border-[#64D98B] hover:text-[#64D98B]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </Magnetic>

              <a
                href={`./${profile.resumeFileName}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-code inline-flex min-h-[44px] items-center gap-1.5 text-xs text-[#929B9A] underline decoration-[#2A333E] underline-offset-4 transition-colors hover:text-[#64D98B]"
              >
                <span>View Resume PDF</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="border-l-2 border-[#369C68]/60 pl-6">
            <p className="font-mono-code text-xs text-[#929B9A]">EMAIL</p>
            <a
              href={`mailto:${profile.email}`}
              className="font-mono-code mt-1 inline-flex min-h-[44px] items-center text-sm font-medium text-[#64D98B] underline decoration-[#369C68] underline-offset-4 transition-colors hover:text-[#F1E8CF]"
            >
              {profile.email}
            </a>

            <p className="font-mono-code mt-5 text-xs text-[#929B9A]">LINKS</p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {profile.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-code inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[#2A333E] bg-[#0D1015] px-4 py-2 text-xs font-medium text-[#E7E9E8] transition-colors hover:border-[#64D98B] hover:text-[#64D98B]"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#929B9A]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <footer className="font-mono-code mt-12 flex flex-col justify-between gap-2 text-xs text-[#929B9A] sm:flex-row sm:items-center">
        <p>&gt; {profile.name}</p>
        <p>
          {profile.degree}, {profile.institution} ({profile.studyPeriod})
        </p>
      </footer>

      {/* Confirmation toast */}
      <div
        role="status"
        aria-live="polite"
        className={`font-mono-code fixed bottom-6 right-6 z-50 rounded-[8px] border border-[#64D98B] bg-[#171C24] px-5 py-3 text-xs font-medium text-[#64D98B] shadow-2xl transition-all duration-200 ${
          copied
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        Email copied
      </div>
    </section>
  );
}
