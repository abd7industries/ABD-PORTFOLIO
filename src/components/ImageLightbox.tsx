import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export interface LightboxImage {
  src: string;
  alt: string;
  title: string;
}

interface ImageLightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export function ImageLightbox({ image, onClose }: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (image) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [image]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={image ? `Larger view of ${image.title}` : 'Image preview'}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      className="lightbox-dialog m-auto max-h-[92vh] w-[calc(100%-2rem)] max-w-5xl rounded-xl border border-[#2C4A75] bg-[#0F1B30] p-0 text-white shadow-2xl"
    >
      {image && (
        <div className="relative flex flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-[#1E3354] px-5 py-3.5">
            <div className="min-w-0">
              <p className="truncate font-display text-base font-semibold text-white">
                {image.title}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#94A3B8]">
                Concept illustration
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image preview"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#2C4A75] bg-[#122038] text-white transition-colors hover:border-[#22D3EE] hover:text-[#67E8F9] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex items-center justify-center bg-[#0A1120] p-3 sm:p-5">
            <img
              src={image.src}
              alt={image.alt}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-auto max-w-full rounded-md object-contain"
            />
          </div>
        </div>
      )}
    </dialog>
  );
}
