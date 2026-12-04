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
      className="relative z-10 overflow-hidden border-t border-[#2A3052]/70 py-24 sm:py-32"
    >
      {/* Oversized architectural watermark typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-4 bottom-10 hidden select-none text-[clamp(5.5rem,14vw,13rem)] font-bold leading-none tracking-tighter text-transparent lg:block"
        style={{
          fontFamily: 'var(--font-display)',
          WebkitTextStroke: '1px rgba(139, 124, 255, 0.14)',
        }}
      >
        Connect
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="text-sm font-medium text-[#8B7CFF]">Get in touch</p>
            <h2
              id="contact-heading"
              className="mt-2 text-[clamp(2.25rem,4.6vw,4rem)] font-bold leading-[1.06] tracking-tight text-[#E8EAF6]"
            >
              Let&apos;s talk systems &amp; engineering.
            </h2>
            <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[#9AA1C4]">
              Based in {profile.location}. Open to AI/ML engineering, backend systems, and research conversations.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#8B7CFF] px-6 py-3 text-sm font-semibold text-[#0F1222] transition-colors hover:bg-[#9E91FF]"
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
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#2A3052] bg-[#171B33] px-6 py-3 text-sm font-medium text-[#E8EAF6] transition-colors hover:border-[#8B7CFF] hover:text-[#FFB86B]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download resume</span>
                </a>
              </Magnetic>

              <a
                href={`./${profile.resumeFileName}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-[#9AA1C4] underline decoration-[#2A3052] underline-offset-4 transition-colors hover:text-[#FFB86B] hover:decoration-[#FFB86B]"
              >
                <span>View resume PDF</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Open blueprint contact links */}
          <div className="border-l-2 border-[#2A3052] pl-6">
            <p className="text-xs font-semibold text-[#9AA1C4]">Direct email</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-1 inline-flex min-h-[44px] items-center text-base font-medium text-[#E8EAF6] underline decoration-[#8B7CFF]/60 underline-offset-4 transition-colors hover:text-[#FFB86B]"
            >
              {profile.email}
            </a>

            <p className="mt-5 text-xs font-semibold text-[#9AA1C4]">Profiles</p>
            <div className="mt-2.5 flex flex-wrap gap-3">
              {profile.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#2A3052] bg-[#0B0E1B] px-4 py-2 text-sm font-medium text-[#E8EAF6] transition-colors hover:border-[#8B7CFF] hover:text-[#FFB86B]"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#9AA1C4]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <footer className="mt-20 flex flex-col justify-between gap-2 border-t border-[#2A3052]/70 pt-8 text-xs text-[#9AA1C4] sm:flex-row sm:items-center">
          <p>{profile.name}</p>
          <p>
            {profile.degree}, {profile.institution} ({profile.studyPeriod})
          </p>
        </footer>
      </div>

      {/* Confirmation toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 right-6 z-50 rounded-full border border-[#8B7CFF]/70 bg-[#171B33] px-5 py-3 text-sm font-medium text-[#E8EAF6] shadow-2xl transition-all duration-200 ${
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
