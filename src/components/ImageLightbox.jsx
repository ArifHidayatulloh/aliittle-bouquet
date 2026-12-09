import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function ImageLightbox({ preview, onClose }) {
  useEffect(() => {
    if (!preview) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [preview, onClose]);

  if (!preview) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1E15]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={preview.title}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl border-2 border-[#F2B5C4] bg-[#FFFDF9] p-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-3 -right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#5C4534]/20 bg-[#FAF5EE] text-[#5C4534] shadow-md transition-colors hover:bg-[#5C4534] hover:text-white"
          aria-label="Close preview"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="overflow-hidden rounded-2xl border border-[#9E9B5B]/40 bg-[#161412]">
          <img
            src={preview.src}
            alt={preview.title}
            className="max-h-[70vh] w-full object-contain"
          />
        </div>

        <div className="mt-3 px-1 text-center">
          <h3 className="font-serif text-lg font-bold text-[#5C4534]">
            {preview.title}
          </h3>
          {preview.subtitle && (
            <p className="text-xs font-medium text-[#9E9B5B]">
              {preview.subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
