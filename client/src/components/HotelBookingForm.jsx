import { useEffect, useState } from "react";
import { cities } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import axios from "axios";

const HotelForm = () => {
  const { navigate, getToken, setSearchCities, backEndUrl, searchCities, user } =
    useAppContext();
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1");
  
  const handleSearch = async (e) => {
    e.preventDefault();

    // Build search params
    const params = new URLSearchParams();
    if (destination) params.append("destination", destination);
    if (checkIn) params.append("checkIn", checkIn);
    if (checkOut) params.append("checkOut", checkOut);
    if (guests) params.append("guests", guests);

    navigate(`/search?${params.toString()}`);

    // add new search cities for specific user to database (signed-in users only)
    if (destination && user) {
      const myResponse = await axios.post(
        `${backEndUrl}/api/user/store-recent-search`,
        {
          recentSearchedCity: destination,
        },
        {
          headers: {
            "ngrok-skip-browser-warning": "true",
            Authorization: `Bearer ${await getToken()}`,
          },
        },
      );
      // console.log(myResponse.data);
      setSearchCities((prev) => {
        const safePrev = Array.isArray(prev) ? prev : [];
        return [...safePrev, destination].slice(-3);
      });
    }
  };

  const field = "flex items-center gap-2.5 min-w-0 px-3 lg:px-4 py-2 cursor-text";
  const labelText = "block text-[11px] font-semibold text-stone-900";
  const input =
    "block w-full bg-transparent text-sm text-stone-700 placeholder:text-stone-500 outline-none mt-0.5 [color-scheme:light]";
  const divider = "lg:border-l lg:border-stone-200";

  return (
    <form
      onSubmit={handleSearch}
      className="w-full max-w-[840px] bg-white rounded-2xl p-2 shadow-xl shadow-black/10 grid grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_0.6fr_auto] items-center gap-1 lg:gap-0"
    >
      <label htmlFor="destinationInput" className={`${field} col-span-2 lg:col-span-1`}>
        <svg className="w-4 h-4 shrink-0 text-stone-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        <span className="min-w-0 flex-1">
          <span className={labelText}>Destination</span>
          <input
            list="destinations"
            id="destinationInput"
            type="text"
            className={input}
            placeholder="Where are you going?"
            required
            onChange={(e) => setDestination(e.target.value)}
            value={destination}
          />
        </span>
        <datalist id="destinations">
          {cities.map((city, index) => (
            <option value={city} key={index} />
          ))}
        </datalist>
      </label>

      <label htmlFor="checkIn" className={`${field} ${divider}`}>
        <span className="min-w-0 flex-1">
          <span className={labelText}>Check in</span>
          <input
            id="checkIn"
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className={input}
          />
        </span>
      </label>

      <label htmlFor="checkOut" className={`${field} ${divider}`}>
        <span className="min-w-0 flex-1">
          <span className={labelText}>Check out</span>
          <input
            id="checkOut"
            type="date"
            value={checkOut}
            min={checkIn || undefined}
            onChange={(e) => setCheckOut(e.target.value)}
            className={input}
          />
        </span>
      </label>

      <label htmlFor="guests" className={`${field} ${divider} col-span-2 lg:col-span-1`}>
        <svg className="w-4 h-4 shrink-0 text-stone-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
        </svg>
        <span className="min-w-0 flex-1">
          <span className={labelText}>Guests</span>
          <input
            min={1}
            max={4}
            id="guests"
            type="number"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className={input}
            placeholder="1"
          />
        </span>
      </label>

      <button
        type="submit"
        className="col-span-2 lg:col-span-1 lg:ml-1 h-12 px-5 rounded-xl bg-stone-900 hover:bg-stone-700 text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        <svg className="w-[17px] h-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        Search
      </button>
    </form>
  );
};


export default HotelForm;
