import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import RoomQuickViewModal from "./RoomQuickViewModal";

// Thin words with the last word bold, like the page titles
const SplitName = ({ text = "" }) => {
  const words = text.trim().split(" ");
  const last = words.pop();
  return (
    <>
      {words.length > 0 && `${words.join(" ")} `}
      <b>{last}</b>
    </>
  );
};

const RoomRow = ({ room, number, onQuickView }) => {
  const navigate = useNavigate();
  const openRoom = () => {
    navigate(`/room/${room._id}`);
    window.scrollTo(0, 0);
  };

  return (
    <article className="grid grid-cols-1 md:grid-cols-[1fr_minmax(0,46%)] lg:grid-cols-[80px_minmax(0,1fr)_minmax(0,1fr)] gap-6 lg:gap-10 py-10 border-b border-stone-300 items-start">
      <span className="hidden lg:block heading text-[44px] text-stone-400">
        {String(number).padStart(2, "0")}
      </span>

      <div className="order-2 md:order-0 lg:pt-2">
        <p className="text-[13px] tracking-[0.18em] uppercase text-stone-500">
          {room?.hotel?.city} · {room.roomType}
        </p>
        <h2 className="mt-3 heading text-4xl lg:text-[40px] text-stone-900">
          <button onClick={openRoom} className="text-left hover:underline underline-offset-8 decoration-1">
            <SplitName text={room?.hotel?.name} />
          </button>
        </h2>
        {room.amenities?.length > 0 && (
          <p className="mt-4 max-w-[380px] text-[15px] leading-relaxed text-stone-600">
            {room.amenities.slice(0, 3).join(" · ")}
            {room.amenities.length > 3 && ` · +${room.amenities.length - 3} more`}
          </p>
        )}
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <p className="text-lg text-stone-900">
            <span className="font-semibold">${room.pricePerNight}</span>{" "}
            <span className="text-sm text-stone-500">/ night</span>
          </p>
          <button
            onClick={openRoom}
            className="inline-flex items-center gap-2 pb-0.5 border-b border-stone-900 text-[15px] font-medium text-stone-900 hover:gap-3 transition-all"
          >
            View room
            <svg className="w-[15px] h-[15px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
          <button
            onClick={() => onQuickView(room)}
            className="text-sm text-stone-500 hover:text-stone-900 transition-colors"
          >
            Quick view
          </button>
        </div>
      </div>

      <button onClick={openRoom} className="block overflow-hidden" aria-label={`Open ${room?.hotel?.name}`}>
        <img
          src={room.images?.[0]}
          alt={room?.hotel?.name}
          className="w-full h-64 lg:h-[320px] object-cover transition-transform duration-700 hover:scale-105"
        />
      </button>
    </article>
  );
};

const HetelRooms = ({ rooms, onClear }) => {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleQuickView = (room) => {
    setSelectedRoom(room);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedRoom(null), 300);
  };

  return (
    <>
      {rooms.length !== 0 ? (
        rooms.map((room, index) => (
          <div
            key={room._id}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <RoomRow room={room} number={index + 1} onQuickView={handleQuickView} />
          </div>
        ))
      ) : (
        <div className="py-16">
          <h3 className="text-2xl font-semibold text-stone-900">No rooms match your filters</h3>
          <p className="mt-2 text-stone-600 max-w-md">
            Try another room type or a different price range.
          </p>
          {onClear && (
            <button
              onClick={onClear}
              className="mt-6 px-5 py-2.5 rounded-full bg-stone-900 text-white text-sm font-medium hover:bg-stone-700 transition-colors"
            >
              Clear filters
            </button>
          )}
        </div>
      )}

      <RoomQuickViewModal room={selectedRoom} isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
};

export default HetelRooms;
