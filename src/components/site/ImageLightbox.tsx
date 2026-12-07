import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export interface LightboxImage {
  id: string;
  src: string;
  alt: string;
  category?: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex?: (index: number) => void;
}

export function ImageLightbox({
  images,
  currentIndex,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < images.length;
  const currentImage = isOpen ? images[currentIndex] : null;
  const hasMultiple = images.length > 1 && Boolean(onChangeIndex);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (hasMultiple && onChangeIndex && currentIndex !== null) {
        if (e.key === "ArrowRight") {
          onChangeIndex((currentIndex + 1) % images.length);
        } else if (e.key === "ArrowLeft") {
          onChangeIndex((currentIndex - 1 + images.length) % images.length);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, currentIndex, images.length, hasMultiple, onClose, onChangeIndex]);

  if (!isOpen || !currentImage) return null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onChangeIndex && currentIndex !== null) {
      onChangeIndex((currentIndex - 1 + images.length) % images.length);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onChangeIndex && currentIndex !== null) {
      onChangeIndex((currentIndex + 1) % images.length);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentImage.alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-sm animate-in fade-in duration-200"
    >
      {/* Close Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close image popup"
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-xs font-bold tracking-wider text-stone-900 shadow-xl transition-all hover:bg-amber-500 hover:text-white cursor-pointer"
      >
        <X className="size-4" />
        Close
      </button>

      {/* Previous Button */}
      {hasMultiple && (
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous image"
          className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 grid size-10 sm:size-12 place-items-center rounded-full bg-white/15 text-white border border-white/25 backdrop-blur-md transition-all hover:bg-amber-500 hover:border-amber-500 cursor-pointer"
        >
          <ChevronLeft className="size-6" />
        </button>
      )}

      {/* Full Image Container (Natural aspect ratio, never cropped) */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[88vh] max-w-[92vw] flex-col items-center"
      >
        <img
          src={currentImage.src}
          alt={currentImage.alt}
          className="max-h-[80vh] max-w-[90vw] w-auto h-auto rounded-lg object-contain shadow-2xl"
        />

        {(currentImage.category || hasMultiple) && (
          <div className="mt-3 flex items-center gap-3 rounded-full bg-black/60 px-4 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-sm">
            {currentImage.category && <span>{currentImage.category}</span>}
            {currentImage.category && hasMultiple && <span className="text-white/40">•</span>}
            {hasMultiple && currentIndex !== null && (
              <span>
                {currentIndex + 1} / {images.length}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Next Button */}
      {hasMultiple && (
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next image"
          className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 grid size-10 sm:size-12 place-items-center rounded-full bg-white/15 text-white border border-white/25 backdrop-blur-md transition-all hover:bg-amber-500 hover:border-amber-500 cursor-pointer"
        >
          <ChevronRight className="size-6" />
        </button>
      )}
    </div>
  );
}
