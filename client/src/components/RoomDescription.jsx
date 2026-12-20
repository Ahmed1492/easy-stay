import { assets, roomCommonData } from "../assets/assets";
import RoomCheckAvailabiltiy from "./RoomCheckAvailabiltiy";

const Row = ({ label, children }) => (
  <tr className="border-t border-stone-300">
    <th scope="row" className="py-3.5 pr-4 w-2/5 text-left font-normal text-stone-600 align-top">
      {label}
    </th>
    <td className="py-3.5">{children}</td>
  </tr>
);

const RoomDescription = ({ room, isAvailable, setIsAvailabe, bookingData, setBookingData, id }) => {
  const amenities = room?.amenities || [];

  return (
    <div className="mt-10 flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
      {/* ── LEFT: story + details ── */}
      <div className="flex-1 min-w-0 w-full">
        <p className="font-playfair text-2xl sm:text-[26px] leading-[1.45] text-stone-800">
          Guests are placed on the ground floor, depending on availability. It’s a comfortable two-bedroom
          apartment with a true city feeling.
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-stone-600">
          The quoted price is for two guests. Choose the number of guests in the booking box to get the
          exact price for a group.
        </p>

        <table className="w-full mt-8 border-collapse text-[15px] border-b border-stone-300">
          <tbody>
            <Row label="Room type">{room?.roomType}</Row>
            <Row label="Sleeps">4 guests · 2 beds</Row>
            <Row label="Size">45 m²</Row>
            {amenities.length > 0 && <Row label="Included">{amenities.join(", ")}</Row>}
            <Row label="Check-in">Self check-in with the keypad</Row>
            <Row label="Cancellation">Free up to 48 h before check-in</Row>
          </tbody>
        </table>

        {/* Why guests like it */}
        <section className="mt-14">
          <h2 className="text-xs tracking-[0.22em] uppercase text-stone-600">Why guests like it</h2>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-10">
            {roomCommonData.map((item) => (
              <div key={item.title} className="py-4 border-t border-stone-300">
                <p className="font-playfair text-lg text-stone-900">{item.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-stone-600">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Host */}
        <section className="mt-14 pt-8 border-t border-stone-300 flex flex-col sm:flex-row gap-6 sm:items-start">
          <img
            src={assets?.hotelLogo}
            alt=""
            className="w-16 h-16 rounded-full object-cover shrink-0"
          />
          <div className="flex-1">
            <p className="text-xs tracking-[0.22em] uppercase text-stone-600">Your host</p>
            <p className="mt-1 font-playfair text-2xl text-stone-900">{room?.hotel?.name}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-stone-600">
              We are a hospitality group focused on calm, comfortable stays. Our team is available 24/7
              during your visit.
            </p>
            <button
              type="button"
              className="mt-5 inline-flex items-center gap-2 h-11 px-5 border border-stone-900 text-sm font-semibold tracking-wide hover:bg-stone-900 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-10 6L2 7" />
              </svg>
              Contact host
            </button>
          </div>
        </section>
      </div>

      {/* ── RIGHT: sticky booking box ── */}
      <aside className="w-full lg:w-[360px] shrink-0 lg:sticky lg:top-28">
        <RoomCheckAvailabiltiy
          isAvailable={isAvailable}
          bookingData={bookingData}
          setBookingData={setBookingData}
          setIsAvailabe={setIsAvailabe}
          id={id}
          pricePerNight={room?.pricePerNight}
        />
      </aside>
    </div>
  );
};

export default RoomDescription;
