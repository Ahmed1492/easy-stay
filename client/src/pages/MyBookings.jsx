import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";

// ── tiny SVG icon set ──────────────────────────────────────────────────────
const Icon = {
  calendar: (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    </svg>
  ),
  guests: (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  ),
  payment: (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
      />
    </svg>
  ),
  location: (
    <svg
      className="w-3.5 h-3.5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  ),
  arrow: (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M14 5l7 7m0 0l-7 7m7-7H3"
      />
    </svg>
  ),
  download: (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
      />
    </svg>
  ),
  check: (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        d="M5 13l4 4L19 7"
      />
    </svg>
  ),
  empty: (
    <svg
      className="w-12 h-12 text-gray-300"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.2}
        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
      />
    </svg>
  ),
};

// ── Receipt Modal ──────────────────────────────────────────────────────────
const ReceiptModal = ({ booking, currency, onClose }) => {
  const printRef = useRef();
  if (!booking) return null;

  const n = Math.max(
    1,
    Math.round(
      (new Date(booking.checkOutDate) - new Date(booking.checkInDate)) /
        86400000,
    ),
  );
  const pricePerNight = booking.totalPrice / n;

  const handlePrint = () => {
    const content = printRef.current.innerHTML;
    const win = window.open("", "_blank");
    win.document.write(`
      <html><head><title>Receipt – #${booking._id?.slice(-6).toUpperCase()}</title>
      <style>
        body { font-family: sans-serif; padding: 32px; color: #111; }
        h1 { font-size: 22px; margin-bottom: 4px; }
        .sub { color: #666; font-size: 13px; margin-bottom: 24px; }
        table { width: 100%; border-collapse: collapse; margin: 16px 0; }
        td { padding: 8px 0; font-size: 14px; }
        td:last-child { text-align: right; }
        .divider { border-top: 1px solid #e5e7eb; margin: 12px 0; }
        .total td { font-weight: bold; font-size: 15px; }
        .badge { display:inline-block; padding:3px 10px; border-radius:20px; font-size:12px; font-weight:600; background:#dcfce7; color:#166534; }
      </style></head><body>${content}</body></html>
    `);
    win.document.close();
    win.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-900 text-lg">Booking Receipt</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-700"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Printable content */}
        <div ref={printRef} className="px-6 py-5 space-y-4">
          {/* Hotel info */}
          <div>
            <h1 className="font-bold text-gray-900 text-xl font-playfair">
              {booking.hotel?.name || "Hotel Booking"}
            </h1>
            <p className="text-gray-400 text-sm">
              {booking.hotel?.city} · {booking.room?.roomType}
            </p>
          </div>

          {/* Receipt ID + status */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">
                Receipt No.
              </p>
              <p className="font-mono font-bold text-gray-800 text-sm">
                #{booking._id?.slice(-6).toUpperCase()}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-green-50 text-green-700 border border-green-200">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              Confirmed
            </span>
          </div>

          <div className="border-t border-dashed border-gray-200" />

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-0.5">
                Check-in
              </p>
              <p className="font-semibold text-gray-800 text-sm">
                {fmt(booking.checkInDate)}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-0.5">
                Check-out
              </p>
              <p className="font-semibold text-gray-800 text-sm">
                {fmt(booking.checkOutDate)}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-0.5">
                Guests
              </p>
              <p className="font-semibold text-gray-800 text-sm">
                {booking.guests}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-0.5">
                Payment
              </p>
              <p className="font-semibold text-gray-800 text-sm">
                {booking.paymentMethod}
              </p>
            </div>
          </div>

          <div className="border-t border-dashed border-gray-200" />

          {/* Price breakdown */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>
                {currency}
                {pricePerNight.toFixed(2)} × {n} night{n > 1 ? "s" : ""}
              </span>
              <span>
                {currency}
                {booking.totalPrice}
              </span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Service fee</span>
              <span>{currency}0.00</span>
            </div>
            <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-gray-900">
              <span>Total</span>
              <span>
                {currency}
                {booking.totalPrice}
              </span>
            </div>
          </div>

          {/* Booked on */}
          <p className="text-xs text-gray-400 text-center pt-1">
            Booked on{" "}
            {new Date(booking.createdAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </div>

        {/* Footer actions */}
        <div className="flex gap-2 px-6 pb-5">
          <button
            onClick={handlePrint}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-gray-900 hover:bg-gray-700 text-white rounded-xl text-sm font-bold transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
              />
            </svg>
            Print / Save PDF
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2.5 border border-gray-200 hover:border-gray-400 text-gray-600 rounded-xl text-sm font-semibold transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
const statusCfg = {
  confirmed: {
    dot: "bg-green-500",
    text: "text-green-700",
    bg: "bg-green-50",
    border: "border-green-200",
    label: "Confirmed",
  },
  pending: {
    dot: "bg-amber-500",
    text: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-200",
    label: "Pending",
  },
  cancelled: {
    dot: "bg-red-400",
    text: "text-red-600",
    bg: "bg-red-50",
    border: "border-red-200",
    label: "Cancelled",
  },
};

const fmt = (d) =>
  new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

const nights = (a, b) =>
  Math.max(1, Math.round((new Date(b) - new Date(a)) / 86400000));

const moonIcon = (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

const shortDate = (d) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" });

const pillCls = {
  confirmed: "bg-green-50 text-green-800",
  pending: "bg-orange-50 text-orange-800",
  cancelled: "bg-red-50 text-red-800",
};
const dotCls = { confirmed: "bg-green-600", pending: "bg-[#c2410c]", cancelled: "bg-red-600" };

const StatusPill = ({ status }) => {
  const key = statusCfg[status] ? status : "pending";
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${pillCls[key]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotCls[key]}`} />
      {statusCfg[key].label}
    </span>
  );
};

const StubItem = ({ label, children, big }) => (
  <div className="min-w-0">
    <p className="text-xs text-stone-500">{label}</p>
    <p className={`mt-0.5 font-semibold truncate ${big ? "text-xl" : "text-[15px]"}`}>{children}</p>
  </div>
);

const BTN = "inline-flex items-center gap-1.5 h-10 px-4 rounded-xl text-sm font-medium transition-colors";

// ── component ──────────────────────────────────────────────────────────────
const MyBookings = () => {
  const { navigate, backEndUrl, getToken, user, currency } = useAppContext();
  const [bookingData, setBookingData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [receiptBooking, setReceiptBooking] = useState(null);

  const getUserBookings = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${backEndUrl}/api/booking/user-bookings`, {
        headers: {
          "ngrok-skip-browser-warning": "true",
          Authorization: `Bearer ${await getToken()}`,
        },
      });
      if (res.data.success) setBookingData(res.data.bookings);
    } catch (e) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async (id) => {
    try {
      const res = await axios.post(
        `${backEndUrl}/api/booking/stripe-payment`,
        { bookingId: id },
        {
          headers: {
            Authorization: `Bearer ${await getToken()}`,
            "ngrok-skip-browser-warning": "true",
          },
        },
      );
      if (res.data.success) window.location.href = res.data.url;
      else toast.error(res.data.message);
    } catch (e) {
      toast.error(e.message);
    }
  };

  useEffect(() => {
    if (user) getUserBookings();
  }, [user]);

  const counts = {
    all: bookingData.length,
    completed: bookingData.filter((b) => b.status === "confirmed").length,
    pending: bookingData.filter((b) => b.status === "pending").length,
  };

  const tabs = [
    { id: "all", label: "All" },
    { id: "completed", label: "Completed" },
    { id: "pending", label: "Pending" },
  ];

  const filtered = bookingData.filter((b) => {
    if (filter === "all") return true;
    if (filter === "completed") return b.status === "confirmed";
    if (filter === "pending") return b.status === "pending";
    return true;
  });

  const WRAP = "max-w-[1180px] mx-auto px-4 md:px-14";

  return (
    <div className="min-h-screen bg-[#f6f4ef] text-stone-900">
      {/* ── Receipt Modal ── */}
      {receiptBooking && (
        <ReceiptModal booking={receiptBooking} currency={currency} onClose={() => setReceiptBooking(null)} />
      )}

      {/* ── Dark header with tabs ── */}
      <header className="bg-stone-900 text-stone-50 pt-28 md:pt-32 pb-12 md:pb-14">
        <div className={WRAP}>
          <h1 className="heading text-5xl md:text-[72px] leading-none!">
            My <b>bookings</b>
          </h1>
          <p className="mt-3 text-base text-stone-300">Manage and track all your hotel reservations.</p>
          <div role="tablist" className="mt-8 flex gap-7 border-b border-stone-700">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={filter === t.id}
                onClick={() => setFilter(t.id)}
                className={`pb-3.5 -mb-px text-[15px] border-b-2 transition-colors cursor-pointer ${
                  filter === t.id
                    ? "border-stone-50 text-stone-50 font-semibold"
                    : "border-transparent text-stone-400 hover:text-stone-200"
                }`}
              >
                {t.label} <span className="text-[13px] opacity-75">{counts[t.id]}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className={`${WRAP} pt-10 pb-20 flex flex-col gap-5`}>
        {/* Loading skeletons */}
        {loading &&
          [1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-[22px] p-7 animate-pulse flex gap-6">
              <div className="w-[150px] h-[150px] bg-stone-100 rounded-2xl shrink-0" />
              <div className="flex-1 space-y-3 pt-2">
                <div className="h-5 bg-stone-100 rounded w-24" />
                <div className="h-6 bg-stone-100 rounded w-1/2" />
                <div className="h-4 bg-stone-100 rounded w-1/3" />
              </div>
            </div>
          ))}

        {/* Booking tickets */}
        {!loading &&
          filtered.map((booking) => {
            const n = nights(booking.checkInDate, booking.checkOutDate);
            const id = booking._id?.slice(-6).toUpperCase();
            const hotelName = booking.hotel?.name || "Hotel booking";
            // No paying for a stay that has already ended
            const stayOver = new Date(booking.checkOutDate) <= new Date();
            const canPay =
              booking.status === "pending" &&
              !stayOver &&
              ((booking.paymentMethod === "Stripe" && !booking.isPaid) || booking.paymentMethod === "Pay At Hotel");
            const cancelled = booking.status === "cancelled";

            return (
              <article
                key={booking._id}
                className={`flex flex-col md:flex-row bg-white rounded-[22px] overflow-hidden ${cancelled ? "opacity-75" : ""}`}
              >
                {/* Main part */}
                <div className="flex-1 min-w-0 p-5 md:p-7 flex flex-col sm:flex-row gap-6">
                  <img
                    src={booking.room?.images?.[0] || assets.roomImg1}
                    alt={`${booking.room?.roomType || "Room"} at ${hotelName}`}
                    loading="lazy"
                    className="w-full sm:w-[150px] h-44 sm:h-[150px] object-cover rounded-2xl shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <StatusPill status={booking.status} />
                        <span className="text-[13px] text-stone-500 truncate">{booking.room?.roomType}</span>
                      </div>
                      <h2 className="mt-3 text-2xl md:text-[26px] font-semibold tracking-[-0.02em] truncate">{hotelName}</h2>
                      <p className="mt-0.5 text-sm text-stone-500">{booking.hotel?.city}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="text-xs text-stone-500">Check in</p>
                        <p className="mt-0.5 text-xl font-semibold">{shortDate(booking.checkInDate)}</p>
                      </div>
                      <div className="flex-1 flex items-center gap-2 text-xs text-stone-500">
                        <span className="flex-1 h-px bg-stone-300" />
                        {moonIcon}
                        {n} night{n > 1 ? "s" : ""}
                        <span className="flex-1 h-px bg-stone-300" />
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-stone-500">Check out</p>
                        <p className="mt-0.5 text-xl font-semibold">{shortDate(booking.checkOutDate)}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stub */}
                <div className="md:w-[300px] shrink-0 border-t-2 md:border-t-0 md:border-l-2 border-dashed border-stone-300 bg-stone-50 p-5 md:p-7 flex flex-col justify-between gap-5">
                  <div className="grid grid-cols-2 gap-3">
                    <StubItem label="Booking">
                      <span className="tracking-[0.06em]">#{id}</span>
                    </StubItem>
                    <StubItem label="Guests">{booking.guests}</StubItem>
                    <StubItem label="Payment">{booking.paymentMethod}</StubItem>
                    <StubItem label="Total" big>
                      {currency}
                      {booking.totalPrice}
                    </StubItem>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {canPay && (
                      <button
                        onClick={() => handlePayment(booking._id)}
                        className={`${BTN} bg-[#c2410c] hover:bg-[#9a3412] text-white`}
                      >
                        {Icon.payment}
                        Pay now
                      </button>
                    )}
                    {cancelled ? (
                      <button
                        onClick={() => navigate(`/room/${booking.room?._id}`)}
                        className={`${BTN} border border-stone-300 hover:border-stone-500`}
                      >
                        Book again
                      </button>
                    ) : (
                      <button
                        onClick={() => navigate(`/room/${booking.room?._id}`)}
                        className={`${BTN} bg-stone-900 hover:bg-stone-700 text-stone-50`}
                      >
                        View room
                        {Icon.arrow}
                      </button>
                    )}
                    {booking.status === "confirmed" && (
                      <button
                        onClick={() => setReceiptBooking(booking)}
                        className={`${BTN} border border-stone-300 hover:border-stone-500`}
                      >
                        {Icon.download}
                        Receipt
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

        {/* Empty state */}
        {!loading && filtered.length === 0 && (
          <div className="bg-white rounded-[22px] p-12 md:p-16 text-center">
            <div className="w-20 h-20 bg-[#f6f4ef] rounded-2xl flex items-center justify-center mx-auto mb-5">
              {Icon.empty}
            </div>
            <h3 className="text-xl font-semibold mb-2">No bookings found</h3>
            <p className="text-stone-500 text-sm mb-6 max-w-xs mx-auto">
              {filter === "all" ? "You haven't made any bookings yet." : `No ${filter} bookings to show.`}
            </p>
            <button
              onClick={() => navigate("/search")}
              className="h-11 px-6 bg-stone-900 hover:bg-stone-700 text-stone-50 rounded-xl text-sm font-medium transition-colors"
            >
              Explore hotels
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default MyBookings;
