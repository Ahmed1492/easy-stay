import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { optimizeImage } from "../utils/image";

// Size used by the quick view, so cards can preload the same URLs
export const quickViewImage = (url) => optimizeImage(url, 1200);

const RoomQuickViewModal = ({ room, isOpen, onClose }) => {
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  // Start from the first photo whenever a different room is opened
  const [shownRoomId, setShownRoomId] = useState(room?._id);
  if (room?._id !== shownRoomId) {
    setShownRoomId(room?._id);
    setImgIndex(0);
  }

  if (!isOpen || !room) return null;

  const images = room.images?.length ? room.images : [];
  const count = images.length;
  const current = count ? imgIndex % count : 0;

  const prev = () => setImgIndex((i) => (i - 1 + count) % count);
  const next = () => setImgIndex((i) => (i + 1) % count);

  const location = [room?.hotel?.city, room?.hotel?.address].filter(Boolean).join(" · ");
  const details = [room.roomType, "2 beds", "4 guests", "45 m²", ...(room.amenities || [])].filter(Boolean);

  const roundBtn =
    "w-10 h-10 rounded-full bg-white/90 hover:bg-white text-gray-900 flex items-center justify-center shadow-sm transition-colors cursor-pointer";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 animate-modal-overlay"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={room?.hotel?.name}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl h-[min(600px,88vh)] rounded-3xl overflow-hidden bg-gray-900 shadow-2xl animate-modal-pop"
      >
        {/* Photo */}
        {count > 0 && (
          <img
            key={current}
            src={quickViewImage(images[current])}
            alt={room?.hotel?.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Bottom fade so the text stays readable */}
        <div className="absolute inset-x-0 bottom-0 h-[70%] bg-linear-to-t from-black/90 via-black/50 to-transparent pointer-events-none" />

        {/* Top bar */}
        <div className="absolute top-5 inset-x-5 flex items-center justify-between">
          {count > 1 ? (
            <span className="px-3 py-1.5 rounded-full bg-white/90 text-gray-900 text-xs font-semibold">
              {current + 1} / {count}
            </span>
          ) : (
            <span />
          )}
          <button onClick={onClose} aria-label="Close" className={roundBtn}>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Arrows */}
        {count > 1 && (
          <>
            <button onClick={prev} aria-label="Previous photo" className={`${roundBtn} w-11 h-11 absolute left-5 top-[38%] -translate-y-1/2`}>
              <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button onClick={next} aria-label="Next photo" className={`${roundBtn} w-11 h-11 absolute right-5 top-[38%] -translate-y-1/2`}>
              <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </>
        )}

        {/* Details */}
        <div className="absolute inset-x-6 bottom-6 sm:inset-x-9 sm:bottom-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 sm:gap-8 text-white">
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-x-2 text-[11px] sm:text-xs uppercase tracking-[0.14em] text-gray-300">
              {location && <span className="truncate max-w-full">{location}</span>}
              {location && <span aria-hidden="true">·</span>}
              <span className="inline-flex items-center gap-1">
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8L12 2.5z" />
                </svg>
                4.5
              </span>
              <span aria-hidden="true">·</span>
              <span>200+ reviews</span>
            </p>
            <h2 className="mt-2 font-playfair text-3xl sm:text-5xl font-medium leading-[1.05]">
              {room?.hotel?.name}
            </h2>
            <ul className="mt-4 flex flex-wrap items-center gap-y-1 text-sm text-gray-200">
              {details.map((item, i) => (
                <li key={item} className="flex items-center">
                  {i > 0 && <span className="mx-3 text-gray-500" aria-hidden="true">|</span>}
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
            <p className="text-sm text-gray-300">
              <span className="text-3xl font-bold text-white">${room.pricePerNight}</span> / night
            </p>
            <Link
              to={`/room/${room._id}`}
              onClick={() => {
                onClose();
                window.scrollTo(0, 0);
              }}
              className="group inline-flex items-center gap-2 h-12 px-6 rounded-full bg-white text-gray-900 text-[15px] font-semibold hover:bg-gray-100 transition-colors"
            >
              Book now
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomQuickViewModal;
