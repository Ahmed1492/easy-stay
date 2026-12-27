const initials = (name = "") =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("") || "?";

const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString(undefined, { month: "short", day: "numeric" }) : "–";

// Status is the source of truth: only a Stripe-verified payment sets "confirmed".
// (Old bookings can have isPaid without being confirmed.)
const StatusPill = ({ status }) =>
  status === "cancelled" ? (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 text-red-800 text-xs font-semibold">
      <span className="w-1.5 h-1.5 rounded-full bg-red-600" aria-hidden="true" />
      Cancelled
    </span>
  ) : status === "confirmed" ? (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-50 text-green-800 text-xs font-semibold">
      <span className="w-1.5 h-1.5 rounded-full bg-green-600" aria-hidden="true" />
      Paid
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 text-orange-800 text-xs font-semibold">
      <span className="w-1.5 h-1.5 rounded-full bg-[#c2410c]" aria-hidden="true" />
      Pending
    </span>
  );

const RecentBookingTable = ({ dashboardData }) => {
  const bookings = dashboardData?.bookings;

  if (!bookings) {
    return <p className="py-10 text-center text-sm text-stone-500">Loading bookings…</p>;
  }

  if (bookings.length === 0) {
    return <p className="py-10 text-center text-sm text-stone-500">No bookings yet. They'll show up here.</p>;
  }

  return (
    <div className="overflow-x-auto max-h-[520px] overflow-y-auto">
      <table className="w-full min-w-[600px] text-sm border-collapse">
        <thead className="sticky top-0 bg-white">
          <tr className="text-left text-xs uppercase tracking-[0.06em] text-stone-500">
            <th className="font-semibold pb-3">Guest</th>
            <th className="font-semibold pb-3">Room</th>
            <th className="font-semibold pb-3">Check in</th>
            <th className="font-semibold pb-3 text-right">Amount</th>
            <th className="font-semibold pb-3 text-right">Payment</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((item) => {
            const name = item?.user?.username || "Guest";
            return (
              <tr key={item._id} className="border-t border-stone-200">
                <td className="py-3.5">
                  <span className="flex items-center gap-2.5">
                    <span className="w-[34px] h-[34px] rounded-full bg-stone-200 text-stone-700 grid place-items-center text-xs font-semibold shrink-0" aria-hidden="true">
                      {initials(name)}
                    </span>
                    <span className="font-medium text-stone-900">{name}</span>
                  </span>
                </td>
                <td className="py-3.5 text-stone-600">{item?.room?.roomType || "–"}</td>
                <td className="py-3.5 text-stone-600">{formatDate(item?.checkInDate)}</td>
                <td className="py-3.5 text-right font-semibold">${item?.totalPrice}</td>
                <td className="py-3.5 text-right">
                  <StatusPill status={item?.status} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default RecentBookingTable;
