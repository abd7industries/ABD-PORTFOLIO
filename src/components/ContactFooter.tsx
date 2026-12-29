import { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { buildMailtoUrl } from '../utils/portfolio';
import { SectionTraces } from './SectionTraces';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  useEffect(() => {
    if (!copied && !copyFailed) {
      return;
    }
    const timer = window.setTimeout(() => {
      setCopied(false);
      setCopyFailed(false);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [copied, copyFailed]);

  const copyViaExecCommand = (text: string): boolean => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    } finally {
      document.body.removeChild(textarea);
    }
    return ok;
  };

  const handleCopyEmail = async () => {
    let success = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.contact.email);
        success = true;
      } else {
        success = copyViaExecCommand(PROFILE.contact.email);
      }
    } catch {
      success = copyViaExecCommand(PROFILE.contact.email);
    }

    setCopied(success);
    setCopyFailed(!success);
  };

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative overflow-hidden border-b border-[#1E3354] bg-[#0A1120]"
      >
        <SectionTraces variant="split" />

        <div className="relative mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-5">
              <h2
                id="contact-heading"
                className="font-display text-2xl font-semibold tracking-[-0.02em] text-white md:text-3xl"
              >
                Contact
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#CBD5E1]">
                Open to internship and fresher roles. Reach out directly by email or connect below.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={buildMailtoUrl(PROFILE.contact.email)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md accent-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_22px_-10px_rgba(34,211,238,0.45)] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#2C4A75] bg-[#122038] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#22D3EE] hover:text-[#67E8F9] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                      <span>{copyFailed ? 'Copy unavailable' : 'Copy Email'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="md:col-span-7">
              <ul className="divide-y divide-[#1E3354] border-t border-[#1E3354] md:border-t-0">
                <li>
                  <a
                    href={buildMailtoUrl(PROFILE.contact.email)}
                    className="group flex min-h-[60px] items-center justify-between gap-4 py-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
                  >
                    <div className="min-w-0">
                      <span className="block text-xs text-[#94A3B8]">Email</span>
                      <span className="mt-0.5 block truncate text-sm font-medium text-white group-hover:text-[#67E8F9] md:text-base">
                        {PROFILE.contact.email}
                      </span>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2DD4BF]"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href={PROFILE.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[60px] items-center justify-between gap-4 py-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
                  >
                    <div className="min-w-0">
                      <span className="block text-xs text-[#94A3B8]">LinkedIn</span>
                      <span className="mt-0.5 block truncate text-sm font-medium text-white group-hover:text-[#67E8F9] md:text-base">
                        {PROFILE.contact.linkedinLabel}
                      </span>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2DD4BF]"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href={PROFILE.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[60px] items-center justify-between gap-4 py-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
                  >
                    <div className="min-w-0">
                      <span className="block text-xs text-[#94A3B8]">GitHub</span>
                      <span className="mt-0.5 block truncate text-sm font-medium text-white group-hover:text-[#67E8F9] md:text-base">
                        {PROFILE.contact.githubLabel}
                      </span>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2DD4BF]"
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0F1B30]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-8 md:px-10">
          <p className="text-xs text-[#94A3B8]">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:text-[#67E8F9] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
