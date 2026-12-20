import React, { useMemo, useState } from "react";
import HetelRooms from "../components/HetelRooms";
import FiltersHotelRooms from "../components/FiltersHotelRooms";
import { useSearchParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const AllRooms = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { rooms, roomsLoading: isLoading } = useAppContext();

  const [selectedFilters, setSelectedFilters] = useState({
    roomType: [],
    priceRange: [],
  });

  const [selectedSort, setSelectedSort] = useState("");

  // Check room matches room type
  const matchesRoomType = (room) => {
    return (
      selectedFilters.roomType.length === 0 ||
      selectedFilters.roomType.includes(room.roomType)
    );
  };

  // Check room matches price range
  const matchesPriceRange = (room) => {
    return (
      selectedFilters.priceRange.length === 0 ||
      selectedFilters.priceRange.some((range) => {
        const [min, max] = range.split(" to ").map(Number);
        return room.pricePerNight >= min && room.pricePerNight <= max;
      })
    );
  };

  // Sort rooms based on selected option
  const sortRooms = (a, b) => {
    if (selectedSort === "Price Low to High") {
      return a.pricePerNight - b.pricePerNight;
    }
    if (selectedSort === "Price High to Low") {
      return b.pricePerNight - a.pricePerNight;
    }
    if (selectedSort === "Newest First") {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }
    return 0;
  };

  // Filter destination
  const filterDestination = (room) => {
    const destination = searchParams.get("destination");
    if (!destination) return true;
    return room.hotel.city.toLowerCase().includes(destination.toLowerCase());
  };

  // Filter rooms based on selected options
  const filteredRooms = useMemo(() => {
    return rooms
      .filter(
        (room) =>
          matchesRoomType(room) &&
          matchesPriceRange(room) &&
          filterDestination(room)
      )
      .sort(sortRooms);
  }, [rooms, selectedFilters, searchParams, selectedSort]);

  const cityCount = new Set(
    filteredRooms.map((room) => room?.hotel?.city).filter(Boolean)
  ).size;

  const clearAllFilters = () => {
    setSelectedFilters({
      roomType: [],
      priceRange: [],
    });
    setSelectedSort("");
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-[#f6f4ef] text-stone-900 pt-44 md:pt-52 pb-24 px-6 md:px-16 lg:px-24 xl:px-48">
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 lg:gap-12 lg:items-end">
        <div>
          <p className="text-xs sm:text-[13px] tracking-[0.22em] uppercase text-stone-600">
            {isLoading
              ? "Explore our collection"
              : `${filteredRooms.length} ${filteredRooms.length === 1 ? "room" : "rooms"}${
                  cityCount > 0 ? ` · ${cityCount} ${cityCount === 1 ? "city" : "cities"}` : ""
                }`}
          </p>
          <h1 className="mt-4 heading text-5xl md:text-7xl lg:text-[84px]">
            Find your perfect <b>stay</b>
          </h1>
        </div>
        <p className="text-base leading-relaxed text-stone-600">
          A short list of rooms we would book ourselves. Pick a type, or read through them all.
        </p>
      </div>

      {/* Tabs and sort */}
      <div className="mt-12">
        <FiltersHotelRooms
          selectedFilters={selectedFilters}
          setSelectedFilters={setSelectedFilters}
          selectedSort={selectedSort}
          setSelectedSort={setSelectedSort}
        />
      </div>

      {/* Rooms list */}
      {isLoading ? (
        Array(3)
          .fill(0)
          .map((_, index) => (
            <div
              key={index}
              className="grid grid-cols-1 lg:grid-cols-[80px_minmax(0,1fr)_minmax(0,1fr)] gap-10 py-10 border-b border-stone-300 animate-pulse"
            >
              <div className="hidden lg:block h-10 w-12 rounded bg-stone-200" />
              <div>
                <div className="h-4 w-1/3 rounded bg-stone-200" />
                <div className="mt-4 h-10 w-2/3 rounded bg-stone-200" />
                <div className="mt-4 h-4 w-1/2 rounded bg-stone-200" />
              </div>
              <div className="h-64 lg:h-[320px] bg-stone-200" />
            </div>
          ))
      ) : (
        <HetelRooms rooms={filteredRooms} onClear={clearAllFilters} />
      )}
    </div>
  );
};

export default AllRooms;
