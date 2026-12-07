import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export interface LightboxImage {
  src: string;
  alt: string;
  category?: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate?: (index: number) => void;
}

export function ImageLightbox({
  images,
  currentIndex,
  onClose,
  onNavigate,
}: ImageLightboxProps) {
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < images.length;
  const current = isOpen ? images[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && onNavigate && currentIndex !== null) {
        onNavigate((currentIndex + 1) % images.length);
      } else if (e.key === "ArrowLeft" && onNavigate && currentIndex !== null) {
        onNavigate((currentIndex - 1 + images.length) % images.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, currentIndex, images.length, onClose, onNavigate]);

  if (!isOpen || !current) return null;

  const hasMultiple = images.length > 1 && Boolean(onNavigate);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      onClick={onClose}
    >
      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image popup"
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[110] inline-flex size-11 items-center justify-center rounded-full bg-white text-stone-900 shadow-xl transition-transform duration-200 hover:scale-110 hover:bg-amber-500 hover:text-white cursor-pointer"
      >
        <X className="size-6" />
      </button>

      {/* Previous Button */}
      {hasMultiple && currentIndex !== null && onNavigate && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNavigate((currentIndex - 1 + images.length) % images.length);
          }}
          aria-label="Previous image"
          className="fixed left-3 sm:left-6 z-[110] inline-flex size-10 sm:size-12 items-center justify-center rounded-full bg-white/90 text-stone-900 shadow-lg transition-all hover:bg-amber-500 hover:text-white cursor-pointer"
        >
          <ChevronLeft className="size-6" />
        </button>
      )}

      {/* Image Container - No Border Curves */}
      <div
        className="relative max-h-[88vh] max-w-5xl w-full flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={current.src}
          alt={current.alt}
          className="max-h-[82vh] w-auto max-w-full object-contain rounded-none shadow-2xl bg-black/40"
        />

        {current.category && (
          <div className="mt-3 flex items-center gap-3 text-center">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-white/90">
              {current.category}
            </span>
            {hasMultiple && currentIndex !== null && (
              <span className="text-xs text-white/60">
                ({currentIndex + 1} / {images.length})
              </span>
            )}
          </div>
        )}
      </div>

      {/* Next Button */}
      {hasMultiple && currentIndex !== null && onNavigate && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNavigate((currentIndex + 1) % images.length);
          }}
          aria-label="Next image"
          className="fixed right-3 sm:right-6 z-[110] inline-flex size-10 sm:size-12 items-center justify-center rounded-full bg-white/90 text-stone-900 shadow-lg transition-all hover:bg-amber-500 hover:text-white cursor-pointer"
        >
          <ChevronRight className="size-6" />
        </button>
      )}
    </div>
  );
}
