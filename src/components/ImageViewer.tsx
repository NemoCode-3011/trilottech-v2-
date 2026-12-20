import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type Image = { src: string; alt: string };

type Props = {
  images: Image[];
  index: number | null; // null means closed
  onChange: (index: number | null) => void;
};

// Full-screen image viewer. Uses the browser's own <dialog>, so Escape,
// focus trapping and returning focus afterwards all come for free.
export function ImageViewer({ images, index, onChange }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = index !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();

    // Stop the page behind from scrolling while the viewer is open
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (images.length === 0) return null;

  const current = index !== null ? images[index] : null;
  const hasMany = images.length > 1;

  const step = (direction: 1 | -1) => {
    if (index === null) return;
    onChange((index + direction + images.length) % images.length);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Image viewer"
      onClose={() => onChange(null)}
      // Clicking the dark area around the image closes it
      onClick={(e) => {
        if (e.target === e.currentTarget) onChange(null);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      className="m-0 h-full max-h-none w-full max-w-none items-center border-0 justify-center bg-ink/95 p-4 text-white open:flex backdrop:bg-ink/80 md:p-10"
    >
      {current && (
        <img
          src={current.src}
          alt={current.alt}
          className="max-h-[85vh] max-w-full rounded-base object-contain"
        />
      )}

      <button
        type="button"
        onClick={() => onChange(null)}
        className="absolute right-4 top-4 rounded-full bg-white/10 p-2.5 hover:bg-white/20"
      >
        <X size={22} aria-hidden="true" />
        <span className="sr-only">Close</span>
      </button>

      {hasMany && (
        <>
          <button
            type="button"
            onClick={() => step(-1)}
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 hover:bg-white/20"
          >
            <ChevronLeft size={24} aria-hidden="true" />
            <span className="sr-only">Previous image</span>
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 hover:bg-white/20"
          >
            <ChevronRight size={24} aria-hidden="true" />
            <span className="sr-only">Next image</span>
          </button>
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-slate">
            {index !== null && `${index + 1} / ${images.length}`}
          </p>
        </>
      )}
    </dialog>
  );
}