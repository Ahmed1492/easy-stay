import { useNavigate } from "react-router-dom";

const iconClass = "w-4 h-4 shrink-0 text-gray-400";
const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const HotelCard = ({ room, index, onQuickView }) => {
  const navigate = useNavigate();

  // Client-side navigation: no full page reload, rooms stay loaded
  const openDetails = () => {
    navigate(`/room/${room._id}`);
    window.scrollTo(0, 0);
  };

  const handleCardClick = (e) => {
    // If quick view is available, prevent default navigation
    if (onQuickView) {
      e.preventDefault();
      onQuickView(room);
    } else {
      openDetails();
    }
  };

  const handleQuickViewClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(room);
    }
  };

  const handleBookNowClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    openDetails();
  };

  return (
    <div
      onClick={handleCardClick}
      className="group flex flex-col h-full rounded-2xl gap-3 shadow-lg hover:shadow-2xl pb-5 relative w-full overflow-hidden bg-white transition-all duration-500 hover:-translate-y-2 cursor-pointer"
    >
      {/* Image Container with Overlay */}
      <div className="relative overflow-hidden rounded-t-2xl">


        {/* Discount Badge */}
        {/* <span className="absolute bg-green-500 px-3 py-1 rounded-full text-white top-4 right-4 text-xs font-bold z-10 shadow-lg">
          -20%
        </span> */}

        <img
          className="w-full h-[13rem] xl:h-[15rem] object-cover transition-transform duration-700 group-hover:scale-110"
          src={room.images[0]}
          alt={room?.hotel?.name}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        {/* Quick View Button */}
        {onQuickView && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
            <button
              onClick={handleQuickViewClick}
              className="bg-white text-gray-800 px-6 py-2 rounded-full font-semibold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:bg-gray-100"
            >
              Quick View
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="@container flex flex-1 flex-col px-4 space-y-3">
        {/* Hotel Name and Rating */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-playfair text-xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors line-clamp-1">
            {room?.hotel?.name}
          </h3>
          <div className="flex items-center gap-1 shrink-0 pt-1 text-sm text-gray-700">
            <svg className="w-3.5 h-3.5 text-gray-900" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8L12 2.5z" />
            </svg>
            <span className="font-medium">4.5</span>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-gray-500 text-sm">
          <svg className={iconClass} {...iconProps}>
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <p className="line-clamp-1">{room?.hotel?.address}</p>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs text-gray-500 whitespace-nowrap">
          <div className="flex items-center gap-1.5">
            <svg className={iconClass} {...iconProps}>
              <path d="M2 4v16" />
              <path d="M2 8h18a2 2 0 0 1 2 2v10" />
              <path d="M2 17h20" />
              <path d="M6 8v9" />
            </svg>
            <span>2 Beds</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg className={iconClass} {...iconProps}>
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span>4 Guests</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg className={iconClass} {...iconProps}>
              <path d="M5 12.55a11 11 0 0 1 14.08 0" />
              <path d="M1.42 9a16 16 0 0 1 21.16 0" />
              <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
              <path d="M12 20h.01" />
            </svg>
            <span>WiFi</span>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-auto border-t border-gray-100"></div>

        {/* Price and CTA */}
        {/* Price and button: stacked on narrow cards, side by side when there's room */}
        <div className="flex flex-col gap-3 @[18rem]:flex-row @[18rem]:items-end @[18rem]:justify-between">
          <div className="whitespace-nowrap">
            <p className="text-gray-400 text-sm">Starting from</p>
            <p className="text-gray-600">
              <span className="text-2xl text-gray-900 font-bold">
                ${room.pricePerNight}
              </span>
              <span className="text-sm">/night</span>
            </p>
          </div>
          <button
            onClick={handleBookNowClick}
            className="group/btn shrink-0 whitespace-nowrap bg-gray-900 hover:bg-gray-800 text-white text-sm px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg hover:scale-105"
          >
            Book Now
            <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
