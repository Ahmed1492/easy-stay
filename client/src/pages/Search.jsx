import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import SearchRoomCard from "../components/SearchRoomCard";
import HotelRoomCard from "../components/HotelRoomCard";
import RoomQuickViewModal from "../components/RoomQuickViewModal";

const PRICE_MAX = 1000;

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { rooms, currency } = useAppContext();

  const [destination, setDestination] = useState(searchParams.get("destination") || "");
  const [checkIn, setCheckIn] = useState(searchParams.get("checkIn") || "");
  const [checkOut, setCheckOut] = useState(searchParams.get("checkOut") || "");
  const [guests, setGuests] = useState(searchParams.get("guests") || "1");

  const [priceRange, setPriceRange] = useState([0, PRICE_MAX]);
  const [selectedRoomTypes, setSelectedRoomTypes] = useState([]);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [sortBy, setSortBy] = useState("recommended");
  const [viewMode, setViewMode] = useState("grid");

  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showQuickView, setShowQuickView] = useState(false);

  // Room types as hotels actually list them (e.g. "Single Bed", "Luxury Room")
  const roomTypes = [...new Set(rooms.map((room) => room.roomType).filter(Boolean))].sort();
  const amenities = ["Free WiFi", "Pool", "Spa", "Gym", "Restaurant", "Room Service", "Free Breakfast"];

  const matchesDestination = (room) => {
    if (!destination) return true;
    const q = destination.toLowerCase();
    const city = room.hotel?.city?.toLowerCase() || "";
    const name = room.hotel?.name?.toLowerCase() || "";
    const addr = room.hotel?.address?.toLowerCase() || "";
    return city.includes(q) || name.includes(q) || addr.includes(q);
  };
  const destinationRooms = rooms.filter(matchesDestination);

  const filteredRooms = destinationRooms
    .filter((room) => {
      // The slider's top setting reads "1000+", so it means no upper limit
      const maxPrice = priceRange[1] >= PRICE_MAX ? Infinity : priceRange[1];
      if (room.pricePerNight < priceRange[0] || room.pricePerNight > maxPrice) return false;
      if (selectedRoomTypes.length > 0 && !selectedRoomTypes.includes(room.roomType)) return false;
      if (selectedAmenities.length > 0) {
        const has = selectedAmenities.every(a =>
          (room.amenities || []).some(ra => ra.toLowerCase().includes(a.toLowerCase()))
        );
        if (!has) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.pricePerNight - b.pricePerNight;
      if (sortBy === "price-high") return b.pricePerNight - a.pricePerNight;
      if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
      return 0;
    });

  const handleSearch = () => {
    const params = {};
    if (destination) params.destination = destination;
    if (checkIn) params.checkIn = checkIn;
    if (checkOut) params.checkOut = checkOut;
    if (guests) params.guests = guests;
    setSearchParams(params);
  };

  const clearFilters = () => {
    setPriceRange([0, PRICE_MAX]);
    setSelectedRoomTypes([]);
    setSelectedAmenities([]);
    setSortBy("recommended");
  };

  const activeFilterCount =
    selectedRoomTypes.length + selectedAmenities.length + (priceRange[1] < PRICE_MAX ? 1 : 0);


  const searchedFor = (searchParams.get("destination") || "").trim();

  const clearSearch = () => {
    setDestination("");
    clearFilters();
    setSearchParams({});
  };

  const searchCity = (city) => {
    setDestination(city);
    const params = { destination: city };
    if (checkIn) params.checkIn = checkIn;
    if (checkOut) params.checkOut = checkOut;
    if (guests) params.guests = guests;
    setSearchParams(params);
  };

  // Up to 5 real cities to suggest, and 4 rooms for "You might like"
  const suggestedCities = [...new Set(rooms.map((r) => r.hotel?.city).filter(Boolean))].slice(0, 5);
  const suggestedRooms = rooms.slice(0, 4);

  const openQuickView = (r) => {
    setSelectedRoom(r);
    setShowQuickView(true);
  };

  return (
    <div className="min-h-screen bg-[#f6f4ef] text-stone-900 pt-44 md:pt-52 pb-16 px-6 md:px-16 lg:px-24 xl:px-48">
      {/* ── Search bar ── */}
      <div className="flex flex-col md:flex-row bg-white border border-stone-200 rounded-2xl overflow-hidden">
        <label className="flex-1 px-5 py-3 border-b md:border-b-0 md:border-r border-stone-200 cursor-text">
          <FieldLabel>Destination</FieldLabel>
          <span className="mt-1 flex items-center gap-2">
            <Pin />
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="City, hotel or area"
              className="w-full bg-transparent outline-none text-[15px] placeholder-stone-400"
            />
          </span>
        </label>
        <label className="flex-1 px-5 py-3 border-b md:border-b-0 md:border-r border-stone-200">
          <FieldLabel>Check in</FieldLabel>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="mt-1 w-full bg-transparent outline-none text-[15px]"
          />
        </label>
        <label className="flex-1 px-5 py-3 border-b md:border-b-0 md:border-r border-stone-200">
          <FieldLabel>Check out</FieldLabel>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="mt-1 w-full bg-transparent outline-none text-[15px]"
          />
        </label>
        <label className="flex-1 px-5 py-3 border-b md:border-b-0 border-stone-200">
          <FieldLabel>Guests</FieldLabel>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="mt-1 w-full bg-transparent outline-none text-[15px] cursor-pointer"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </label>
        <button
          onClick={handleSearch}
          className="flex items-center justify-center gap-2 px-7 py-4 bg-stone-900 text-white text-[15px] font-medium hover:bg-stone-700 transition-colors"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          Search
        </button>
      </div>

      {destinationRooms.length === 0 ? (
        <>
          {/* ── No results ── */}
          <section className="mt-7 pt-12 pb-10 border-t border-stone-300 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 lg:items-end">
            <div>
              <p className="text-xs sm:text-[13px] tracking-[0.22em] uppercase text-stone-600">0 stays found</p>
              <h1 className="mt-3 heading text-4xl md:text-5xl break-words">
                {searchedFor ? (
                  <>
                    Nothing in <b>“{searchedFor}”</b>
                  </>
                ) : (
                  <>
                    No stays <b>match</b>
                  </>
                )}
              </h1>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-stone-600">
                {searchedFor
                  ? "We couldn't find a stay that matches. Check the spelling, try a nearby city, or pick one of these."
                  : "No rooms match these filters. Try removing one, or pick a city below."}
              </p>
              {suggestedCities.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {suggestedCities.map((city) => (
                    <button
                      key={city}
                      onClick={() => searchCity(city)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-stone-300 text-sm text-stone-700 hover:border-stone-900 hover:text-stone-900 transition-colors"
                    >
                      <Pin className="w-3.5 h-3.5" />
                      {city}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="flex flex-col items-start gap-3">
              <span className="text-sm text-stone-600">Or start again</span>
              <button
                onClick={clearSearch}
                className="px-6 py-3 rounded-full bg-stone-900 text-white text-sm font-medium hover:bg-stone-700 transition-colors"
              >
                Clear search
              </button>
              <Link to="/rooms" className="pb-0.5 border-b border-stone-900 text-sm font-medium">
                Browse all rooms →
              </Link>
            </div>
          </section>

          {/* ── You might like ── */}
          {suggestedRooms.length > 0 && (
            <section className="pt-10 border-t border-stone-300">
              <div className="flex items-end justify-between gap-4">
                <h2 className="heading text-3xl md:text-4xl">
                  You might <b>like</b>
                </h2>
                <span className="text-sm text-stone-600">Popular this week</span>
              </div>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {suggestedRooms.map((room) => (
                  <Link key={room._id} to={`/room/${room._id}`} onClick={() => window.scrollTo(0, 0)} className="group">
                    <div className="overflow-hidden rounded-2xl">
                      <img
                        src={room.images?.[0]}
                        alt={room.hotel?.name}
                        className="w-full aspect-4/3 object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-3.5 flex items-baseline justify-between gap-3">
                      <h3 className="font-semibold truncate">{room.hotel?.name}</h3>
                      <p className="shrink-0 text-[15px]">
                        <span className="font-semibold">
                          {currency}
                          {room.pricePerNight}
                        </span>{" "}
                        <span className="text-stone-500">/ night</span>
                      </p>
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 text-[13px] text-stone-600">
                      <Pin className="w-3.5 h-3.5" />
                      {room.hotel?.city} · {room.roomType}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </>
      ) : (
        <>
          {/* ── Results header ── */}
          <div className="mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-xs sm:text-[13px] tracking-[0.22em] uppercase text-stone-600">Search results</p>
              <h1 className="mt-3 heading text-4xl md:text-5xl break-words">
                {filteredRooms.length} {filteredRooms.length === 1 ? "stay" : "stays"}
                {searchedFor ? (
                  <>
                    {" "}
                    in <b>{searchedFor}</b>
                  </>
                ) : (
                  <>
                    {" "}
                    <b>found</b>
                  </>
                )}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 rounded-full border border-stone-300 bg-transparent text-sm outline-none cursor-pointer hover:border-stone-900"
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low → High</option>
                <option value="price-high">Price: High → Low</option>
                <option value="rating">Top Rated</option>
              </select>
              <div className="flex gap-0.5 p-1 rounded-full border border-stone-300">
                {["grid", "list"].map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    title={mode === "grid" ? "Grid view" : "List view"}
                    className={`p-2 rounded-full transition-colors ${
                      viewMode === mode ? "bg-stone-900 text-white" : "text-stone-500 hover:text-stone-900"
                    }`}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                      {mode === "grid" ? (
                        <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />
                      ) : (
                        <path d="M4 6h16M4 12h16M4 18h16" />
                      )}
                    </svg>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-14">
            {/* ── Filters ── */}
            <aside className="hidden lg:block lg:sticky lg:top-28 h-max">
              <div className="flex items-center justify-between pb-4">
                <h3 className="font-semibold">
                  Filters{activeFilterCount > 0 && <span className="ml-1.5 text-stone-500">({activeFilterCount})</span>}
                </h3>
                {activeFilterCount > 0 && (
                  <button onClick={clearFilters} className="text-sm text-stone-500 underline underline-offset-4 hover:text-stone-900">
                    Clear all
                  </button>
                )}
              </div>

              <div className="py-5 border-t border-stone-300">
                <div className="flex items-center justify-between">
                  <p className="text-xs tracking-[0.18em] uppercase text-stone-500">Price per night</p>
                  <span className="text-sm font-medium">
                    {currency}
                    {priceRange[1]}
                    {priceRange[1] >= PRICE_MAX && "+"}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max={PRICE_MAX}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="mt-4 w-full accent-stone-900"
                />
                <div className="mt-1 flex justify-between text-xs text-stone-500">
                  <span>{currency}0</span>
                  <span>{currency}{PRICE_MAX}+</span>
                </div>
              </div>

              <div className="py-5 border-t border-stone-300">
                <p className="mb-2 text-xs tracking-[0.18em] uppercase text-stone-500">Room type</p>
                {roomTypes.map((type) => (
                  <Check
                    key={type}
                    checked={selectedRoomTypes.includes(type)}
                    onChange={(e) =>
                      setSelectedRoomTypes(
                        e.target.checked ? [...selectedRoomTypes, type] : selectedRoomTypes.filter((t) => t !== type)
                      )
                    }
                  >
                    {type}
                  </Check>
                ))}
              </div>

              <div className="py-5 border-t border-stone-300">
                <p className="mb-2 text-xs tracking-[0.18em] uppercase text-stone-500">Amenities</p>
                {amenities.map((amenity) => (
                  <Check
                    key={amenity}
                    checked={selectedAmenities.includes(amenity)}
                    onChange={(e) =>
                      setSelectedAmenities(
                        e.target.checked
                          ? [...selectedAmenities, amenity]
                          : selectedAmenities.filter((a) => a !== amenity)
                      )
                    }
                  >
                    {amenity}
                  </Check>
                ))}
              </div>
            </aside>

            {/* ── Results ── */}
            <div className="min-w-0">
              {activeFilterCount > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {priceRange[1] < PRICE_MAX && (
                    <FilterChip onRemove={() => setPriceRange([0, PRICE_MAX])}>
                      Up to {currency}
                      {priceRange[1]}
                    </FilterChip>
                  )}
                  {selectedRoomTypes.map((t) => (
                    <FilterChip key={t} onRemove={() => setSelectedRoomTypes(selectedRoomTypes.filter((x) => x !== t))}>
                      {t}
                    </FilterChip>
                  ))}
                  {selectedAmenities.map((a) => (
                    <FilterChip key={a} onRemove={() => setSelectedAmenities(selectedAmenities.filter((x) => x !== a))}>
                      {a}
                    </FilterChip>
                  ))}
                </div>
              )}

              <div
                className={
                  viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5" : "flex flex-col gap-5"
                }
              >
                {filteredRooms.length === 0 && (
                  <div className="col-span-full py-16 text-center border border-dashed border-stone-300 rounded-2xl">
                    <p className="text-stone-600">No stays match these filters.</p>
                    <button
                      onClick={clearFilters}
                      className="mt-4 px-5 py-2.5 rounded-full bg-stone-900 text-white text-sm hover:bg-stone-700"
                    >
                      Clear filters
                    </button>
                  </div>
                )}
                {filteredRooms.map((room) =>
                  viewMode === "grid" ? (
                    <SearchRoomCard key={room._id} room={room} onQuickView={openQuickView} />
                  ) : (
                    <HotelRoomCard key={room._id} room={room} onQuickView={openQuickView} />
                  )
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {showQuickView && selectedRoom && (
        <RoomQuickViewModal
          room={selectedRoom}
          isOpen={showQuickView}
          onClose={() => {
            setShowQuickView(false);
            setSelectedRoom(null);
          }}
        />
      )}
    </div>
  );
};

const Pin = ({ className = "w-4 h-4" }) => (
  <svg
    className={`${className} shrink-0 text-stone-500`}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

const FilterChip = ({ children, onRemove }) => (
  <span className="inline-flex items-center gap-2 pl-3.5 pr-2 py-1.5 rounded-full bg-stone-900 text-white text-[13px]">
    {children}
    <button onClick={onRemove} aria-label="Remove filter" className="text-stone-300 hover:text-white">
      ×
    </button>
  </span>
);

const FieldLabel = ({ children }) => (
  <span className="block text-[11px] tracking-[0.18em] uppercase text-stone-500">{children}</span>
);

const Check = ({ checked, onChange, children }) => (
  <label className="flex items-center gap-3 py-1.5 text-sm text-stone-700 hover:text-stone-900 cursor-pointer">
    <input type="checkbox" checked={checked} onChange={onChange} className="w-4 h-4 rounded accent-stone-900 cursor-pointer" />
    {children}
  </label>
);

export default Search;
