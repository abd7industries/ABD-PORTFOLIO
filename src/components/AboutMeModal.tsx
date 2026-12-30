import { useEffect, useRef } from 'react';
import { Download, X } from 'lucide-react';

interface AboutMeModalProps {
  open: boolean;
  onClose: () => void;
}

const ABOUT_SECTIONS = {
  about:
    "I'm Abdullah, a final-year ECE student from Chennai who likes turning ideas into things that work. I connect electronics with software and AI.",
  education:
    'B.E. Electronics and Communication Engineering, Aalim Muhammed Salegh College of Engineering, 2023-2027. CGPA: 7.83.',
  experience:
    'Intern at Cubetronix (2026-Present): product datasheets, website product categories and PCB component documentation.',
  projects: [
    'Sense Book',
    'Soul Link',
    'Home Appliance Visualiser',
    'Video Player and Quiz Game',
    'Women Safety SOS Network (design)',
    'Wireless Power Transfer (academic study)',
  ],
  skills: [
    'C',
    'C++',
    'Python',
    'Arduino',
    'RFID/NFC',
    'SPI',
    'UART',
    'Flask',
    'React (AI-assisted)',
    'Gemini API',
    'Photoshop',
    'Illustrator',
  ],
  certifications: [
    'Adobe Photoshop & Illustrator (Government Certified)',
    'IoT Architecture & Application',
    'Python',
    'C++ OOP',
    'C Programming',
  ],
  beyondWork: [
    'District-level boxing silver medalist',
    '12 years of competitive football',
  ],
  languages: [
    'Tamil',
    'English',
    'Urdu',
    'Arabic (read/write)',
    'Sign Language (learning)',
  ],
} as const;

export function AboutMeModal({ open, onClose }: AboutMeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="about-me-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      className="m-auto w-[calc(100%-1.5rem)] max-w-2xl max-h-[90vh] overflow-hidden rounded-2xl border border-[#2C4A75] bg-[#0F1B30] p-0 text-white shadow-[0_0_52px_-12px_rgba(34,211,238,0.38),0_24px_60px_-20px_rgba(2,8,23,0.95)]"
    >
      {open && (
        <div className="flex max-h-[90vh] flex-col">
          {/* Header with sticky close button */}
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#1E3354] bg-[#0C1628] px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src="/assets/aistudio/Dressing_man_in_grey_blazer_22cb07e5_cdff3ea7.webp"
                alt="Abdullah"
                referrerPolicy="no-referrer"
                className="h-10 w-10 shrink-0 rounded-full border border-[#22D3EE]/50 object-cover object-[70%_28%]"
              />
              <div className="min-w-0">
                <h2
                  id="about-me-modal-title"
                  className="truncate font-display text-lg font-semibold text-white"
                >
                  About Abdullah
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close about me popup"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#2C4A75] bg-[#122038] text-white transition-colors hover:border-[#22D3EE] hover:text-[#67E8F9] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable content body */}
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-6 space-y-6">
            <section aria-labelledby="modal-about">
              <h3
                id="modal-about"
                className="text-xs font-semibold tracking-[0.02em] text-[#67E8F9]"
              >
                About me
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#E2E8F0] sm:text-base">
                {ABOUT_SECTIONS.about}
              </p>
            </section>

            <section
              aria-labelledby="modal-education"
              className="border-t border-[#1E3354] pt-5"
            >
              <h3
                id="modal-education"
                className="text-xs font-semibold tracking-[0.02em] text-[#67E8F9]"
              >
                Education
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                {ABOUT_SECTIONS.education}
              </p>
            </section>

            <section
              aria-labelledby="modal-experience"
              className="border-t border-[#1E3354] pt-5"
            >
              <h3
                id="modal-experience"
                className="text-xs font-semibold tracking-[0.02em] text-[#67E8F9]"
              >
                Experience
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                {ABOUT_SECTIONS.experience}
              </p>
            </section>

            <section
              aria-labelledby="modal-projects"
              className="border-t border-[#1E3354] pt-5"
            >
              <h3
                id="modal-projects"
                className="text-xs font-semibold tracking-[0.02em] text-[#67E8F9]"
              >
                Projects
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                {ABOUT_SECTIONS.projects.join(' · ')}
              </p>
            </section>

            <section
              aria-labelledby="modal-skills"
              className="border-t border-[#1E3354] pt-5"
            >
              <h3
                id="modal-skills"
                className="text-xs font-semibold tracking-[0.02em] text-[#67E8F9]"
              >
                Skills
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                {ABOUT_SECTIONS.skills.join(' · ')}
              </p>
            </section>

            <section
              aria-labelledby="modal-certifications"
              className="border-t border-[#1E3354] pt-5"
            >
              <h3
                id="modal-certifications"
                className="text-xs font-semibold tracking-[0.02em] text-[#2DD4BF]"
              >
                Certifications
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                {ABOUT_SECTIONS.certifications.map((cert) => (
                  <li key={cert} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2DD4BF]"
                    />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="modal-beyond"
              className="border-t border-[#1E3354] pt-5"
            >
              <h3
                id="modal-beyond"
                className="text-xs font-semibold tracking-[0.02em] text-[#2DD4BF]"
              >
                Beyond work
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                {ABOUT_SECTIONS.beyondWork.join(' · ')}
              </p>
            </section>

            <section
              aria-labelledby="modal-languages"
              className="border-t border-[#1E3354] pt-5"
            >
              <h3
                id="modal-languages"
                className="text-xs font-semibold tracking-[0.02em] text-[#2DD4BF]"
              >
                Languages
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                {ABOUT_SECTIONS.languages.join(' · ')}
              </p>
            </section>
          </div>

          {/* Footer with Download My Resume action */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#1E3354] bg-[#0C1628] px-5 py-4 sm:px-6">
            <a
              href="/Abdullah_Resume.pdf"
              download="Abdullah_Resume.pdf"
              className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-md accent-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_22px_-6px_rgba(34,211,238,0.45)] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Download My Resume</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="hidden sm:inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#2C4A75] bg-[#122038] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#22D3EE] hover:text-[#67E8F9] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
