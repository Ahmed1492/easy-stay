import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useAppContext } from "../context/AppContext";

const RoomCheckAvailabiltiy = ({ bookingData, setBookingData, isAvailable, setIsAvailabe, id, pricePerNight }) => {
  const { backEndUrl, getToken, navigate, user } = useAppContext();
  const [loading, setLoading] = useState(false);

  // 0 or less when the dates are missing, the same day or reversed: then no total is shown
  const nights =
    bookingData.checkInDate && bookingData.checkOutDate
      ? Math.round(
          (new Date(bookingData.checkOutDate) - new Date(bookingData.checkInDate)) /
            (1000 * 60 * 60 * 24)
        )
      : 0;

  const total = nights > 0 && pricePerNight ? nights * pricePerNight : null;

  const handleCheckAvailability = async () => {
    if (!bookingData.checkInDate || !bookingData.checkOutDate || bookingData.guests < 1) {
      return toast.error("Please fill in all fields");
    }
    if (new Date(bookingData.checkOutDate) <= new Date(bookingData.checkInDate)) {
      return toast.error("Check-out must be after check-in");
    }
    try {
      setLoading(true);
      const res = await axios.post(
        `${backEndUrl}/api/booking/check-availability`,
        {
          checkInDate: new Date(bookingData.checkInDate).toISOString().split("T")[0],
          checkOutDate: bookingData.checkOutDate,
          room: id,
        },
        { headers: { "ngrok-skip-browser-warning": "true", Authorization: `Bearer ${await getToken()}` } }
      );
      if (res.data.success) {
        if (res.data.isAvailable) {
          toast.success("Room is available!");
          setIsAvailabe(true);
        } else {
          toast.error("Room is already booked for these dates");
        }
      } else {
        toast.error(res.data.message || "Could not check availability");
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Pay At Hotel — booking confirmed immediately, no Stripe
  const handlePayAtHotel = async () => {
    try {
      setLoading(true);
      const res = await axios.post(
        `${backEndUrl}/api/booking/create`,
        {
          checkInDate: bookingData.checkInDate,
          checkOutDate: bookingData.checkOutDate,
          room: id,
          guests: bookingData.guests,
          paymentMethod: "Pay At Hotel",
          isPaid: false,
        },
        { headers: { "ngrok-skip-browser-warning": "true", Authorization: `Bearer ${await getToken()}` } }
      );
      if (res.data.success) {
        toast.success("Booking confirmed!");
        navigate("/my-bookings");
        setIsAvailabe(false);
      } else {
        toast.error(res.data.message || "Booking failed");
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Pay with Stripe — create booking as pending, then redirect to Stripe checkout
  const handlePayWithStripe = async () => {
    try {
      setLoading(true);

      // Step 1: create the booking (status: pending, isPaid: true signals Stripe path)
      const bookingRes = await axios.post(
        `${backEndUrl}/api/booking/create`,
        {
          checkInDate: bookingData.checkInDate,
          checkOutDate: bookingData.checkOutDate,
          room: id,
          guests: bookingData.guests,
          paymentMethod: "Stripe",
          isPaid: true, // tells controller to keep status "pending" until webhook confirms
        },
        { headers: { "ngrok-skip-browser-warning": "true", Authorization: `Bearer ${await getToken()}` } }
      );

      if (!bookingRes.data.success) {
        toast.error(bookingRes.data.message || "Booking failed");
        return;
      }

      const bookingId = bookingRes.data.booking._id;

      // Step 2: create Stripe checkout session
      const stripeRes = await axios.post(
        `${backEndUrl}/api/booking/stripe-payment`,
        { bookingId },
        { headers: { "ngrok-skip-browser-warning": "true", Authorization: `Bearer ${await getToken()}` } }
      );

      if (stripeRes.data.success) {
        // Redirect to Stripe — webhook will confirm the booking after payment
        window.location.href = stripeRes.data.url;
      } else {
        toast.error(stripeRes.data.message || "Could not initiate payment");
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  const fieldLabel = "block px-4 pt-3 pb-1 text-xs text-stone-400";
  const dateInput =
    "w-full bg-transparent px-4 pb-3 text-[15px] text-white outline-none [color-scheme:dark] disabled:text-stone-500";

  const Spinner = () => (
    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
    </svg>
  );

  const stepBtn =
    "w-10 h-10 flex items-center justify-center text-stone-300 hover:text-white hover:bg-white/5 transition-colors disabled:opacity-40";

  return (
    <div className="bg-stone-900 text-stone-100 p-8">
      {/* Price */}
      <p className="text-xs tracking-[0.14em] uppercase text-stone-400">From</p>
      <p className="mt-1.5 text-[15px] text-stone-300">
        <span className="font-playfair text-5xl text-white">${pricePerNight}</span> / night
      </p>

      {/* Dates + guests */}
      <div className="mt-6 flex flex-col gap-px bg-stone-700">
        <div className="bg-stone-800">
          <label htmlFor="check-in" className={fieldLabel}>Check-in</label>
          <input
            id="check-in"
            type="date"
            value={bookingData.checkInDate}
            min={today}
            onChange={(e) => {
              setBookingData((p) => ({ ...p, checkInDate: e.target.value }));
              setIsAvailabe(false);
            }}
            className={dateInput}
          />
        </div>
        <div className="bg-stone-800">
          <label htmlFor="check-out" className={fieldLabel}>Check-out</label>
          <input
            id="check-out"
            type="date"
            value={bookingData.checkOutDate}
            min={bookingData.checkInDate || today}
            disabled={!bookingData.checkInDate}
            onChange={(e) => {
              setBookingData((p) => ({ ...p, checkOutDate: e.target.value }));
              setIsAvailabe(false);
            }}
            className={dateInput}
          />
        </div>
        <div className="bg-stone-800 flex items-center justify-between pr-2">
          <div>
            <span className={fieldLabel}>Guests</span>
            <span className="block px-4 pb-3 text-[15px] text-white">
              {bookingData.guests} {bookingData.guests === 1 ? "guest" : "guests"}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Fewer guests"
              disabled={bookingData.guests <= 1}
              onClick={() => setBookingData((p) => ({ ...p, guests: Math.max(1, p.guests - 1) }))}
              className={stepBtn}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden="true">
                <path d="M5 12h14" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="More guests"
              disabled={bookingData.guests >= 6}
              onClick={() => setBookingData((p) => ({ ...p, guests: Math.min(6, p.guests + 1) }))}
              className={stepBtn}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Availability note */}
      {isAvailable && (
        <p className="mt-4 flex items-center gap-2 text-sm text-emerald-300">
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
          Available for your dates. Choose how to pay.
        </p>
      )}

      {/* Actions */}
      <div className="mt-4 space-y-2">
        {!isAvailable ? (
          <button
            type="button"
            disabled={loading}
            onClick={() => {
              if (!user) return toast.error("Please log in first");
              handleCheckAvailability();
            }}
            className="w-full h-[52px] flex items-center justify-center gap-2 bg-[#f6f4ef] text-stone-900 text-[15px] font-semibold tracking-wide hover:bg-white transition-colors disabled:opacity-60"
          >
            {loading && <Spinner />}
            Check availability
          </button>
        ) : (
          <>
            <button
              type="button"
              disabled={loading}
              onClick={handlePayWithStripe}
              className="w-full h-[52px] flex items-center justify-center gap-2 bg-[#f6f4ef] text-stone-900 text-[15px] font-semibold tracking-wide hover:bg-white transition-colors disabled:opacity-60"
            >
              {loading && <Spinner />}
              Pay now with card
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={handlePayAtHotel}
              className="w-full h-[52px] flex items-center justify-center border border-stone-500 text-white text-[15px] font-semibold tracking-wide hover:border-white transition-colors disabled:opacity-60"
            >
              Pay at the hotel
            </button>
          </>
        )}
        <p className="pt-1 text-center text-[13px] text-stone-400">
          {isAvailable ? "Card payments are handled securely by Stripe" : "You won’t be charged yet"}
        </p>
      </div>

      {/* Price breakdown */}
      {total && (
        <dl className="mt-6 pt-5 border-t border-stone-700 space-y-2 text-sm text-stone-300">
          <div className="flex justify-between">
            <dt>${pricePerNight} × {nights} night{nights > 1 ? "s" : ""}</dt>
            <dd>${total}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Service fee</dt>
            <dd>$0</dd>
          </div>
          <div className="flex justify-between pt-3 border-t border-stone-700 text-base font-semibold text-white">
            <dt>Total</dt>
            <dd>${total}</dd>
          </div>
        </dl>
      )}
    </div>
  );
};

export default RoomCheckAvailabiltiy;
