import { useEffect, useState } from "react";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

// Bold the last word of the name, e.g. "Azure *Retreat*"
const SplitName = ({ name = "" }) => {
  const words = name.trim().split(/\s+/);
  if (words.length < 2) return name;
  const last = words.pop();
  return (
    <>
      {words.join(" ")} <b>{last}</b>
    </>
  );
};

const RoomImages = ({ room }) => {
  const images = room?.images || [];
  const [viewerIndex, setViewerIndex] = useState(null); // null = closed
  const isViewerOpen = viewerIndex !== null;

  const closeViewer = () => setViewerIndex(null);
  const prev = () => setViewerIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setViewerIndex((i) => (i + 1) % images.length);

  useEffect(() => {
    if (!isViewerOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setViewerIndex(null);
      if (e.key === "ArrowLeft") setViewerIndex((i) => (i - 1 + images.length) % images.length);
      if (e.key === "ArrowRight") setViewerIndex((i) => (i + 1) % images.length);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isViewerOpen, images.length]);

  // Main photo sits in the middle, with the next two either side of it
  const strip = [
    images[1] !== undefined && { src: images[1], index: 1, side: true },
    images[0] !== undefined && { src: images[0], index: 0, side: false },
    images[2] !== undefined && { src: images[2], index: 2, side: true },
  ].filter(Boolean);

  const meta = [room?.hotel?.city, room?.roomType, "20% off this week"].filter(Boolean);

  return (
    <div className="animate-fade-in-fast">
      {/* Header */}
      <header>
        <p className="text-xs sm:text-[13px] tracking-[0.22em] uppercase text-stone-600">
          {meta.join(" · ")}
        </p>
        <h1 className="mt-4 heading text-5xl sm:text-7xl lg:text-[84px]">
          <SplitName name={room?.hotel?.name} />
        </h1>
        <p className="mt-5 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[15px] text-stone-600">
          <span className="inline-flex items-center gap-1.5 font-semibold text-stone-900">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8L12 2.5z" />
            </svg>
            4.5
          </span>
          <span aria-hidden="true">·</span>
          <span>200+ reviews</span>
          {room?.hotel?.address && (
            <>
              <span aria-hidden="true">·</span>
              <span>{room.hotel.address}</span>
            </>
          )}
        </p>
      </header>

      {/* Photo strip */}
      {strip.length > 0 && (
        <div
          className={`mt-11 grid grid-cols-1 gap-3 items-end ${
            strip.length === 3 ? "sm:grid-cols-[1fr_1.4fr_1fr]" : strip.length === 2 ? "sm:grid-cols-[1fr_1.4fr]" : ""
          }`}
        >
          {strip.map((img) => (
            <button
              key={img.index}
              type="button"
              onClick={() => setViewerIndex(img.index)}
              aria-label={`Open photo ${img.index + 1}`}
              className={`group overflow-hidden cursor-zoom-in ${img.side ? "hidden sm:block h-[340px]" : "h-[300px] sm:h-[440px]"}`}
            >
              <img
                src={img.src}
                alt={img.side ? "" : room?.hotel?.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>
      )}

      {images.length > 0 && (
        <p className="mt-2.5 text-right text-[13px]">
          <button
            type="button"
            onClick={() => setViewerIndex(0)}
            className="text-stone-600 underline underline-offset-4 hover:text-stone-900"
          >
            View all {images.length} photo{images.length === 1 ? "" : "s"}
          </button>
        </p>
      )}

      {/* Full-screen viewer */}
      {isViewerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Room photos"
          className="fixed inset-0 z-50 bg-stone-950/95 flex items-center justify-center p-4 animate-fade-in-fast"
          onClick={closeViewer}
        >
          <span className="absolute top-6 left-6 text-sm text-stone-300 tracking-widest">
            {viewerIndex + 1} / {images.length}
          </span>
          <button
            type="button"
            onClick={closeViewer}
            aria-label="Close"
            className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
          >
            <svg className="w-5 h-5" {...iconProps} strokeWidth={2}>
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          <img
            src={images[viewerIndex]}
            alt={`Room photo ${viewerIndex + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full max-h-[85vh] object-contain"
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center text-white border border-white/30 hover:bg-white/10 transition-colors"
              >
                <svg className="w-5 h-5" {...iconProps}>
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center text-white border border-white/30 hover:bg-white/10 transition-colors"
              >
                <svg className="w-5 h-5" {...iconProps}>
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default RoomImages;
