import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import RecentBookingTable from "../../components/hotelOwner/RecentBookingTable.jsx";
import axios from "axios";
import { useAppContext } from "../../context/AppContext.jsx";
import toast from "react-hot-toast";

const icons = {
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  money: <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />,
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
};

const StatCard = ({ label, value, icon, dark = false }) => (
  <div className={`rounded-[20px] p-5.5 flex flex-col gap-5.5 ${dark ? "bg-stone-900 text-stone-50" : "bg-white"}`}>
    <div className="flex items-center justify-between">
      <p className={`text-sm ${dark ? "text-stone-300" : "text-stone-600"}`}>{label}</p>
      <span className={`w-9 h-9 rounded-[10px] grid place-items-center ${dark ? "bg-stone-800" : "bg-stone-100"}`}>
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {icons[icon]}
        </svg>
      </span>
    </div>
    <p className="heading text-4xl lg:text-[44px] leading-none!">{value}</p>
  </div>
);

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState({});
  const { backEndUrl, getToken, user } = useAppContext();

  const getDashboardData = async () => {
    try {
      const myResponse = await axios.get(
        `${backEndUrl}/api/booking/hotel-bookings`,
        {
          headers: {
            "ngrok-skip-browser-warning": "true",
            Authorization: `Bearer ${await getToken()}`,
          },
        },
      );
      if (myResponse.data.success) {
        setDashboardData(myResponse.data.dashboardData);
      } else {
        toast.error(myResponse.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      getDashboardData();
    }
  }, [user]);

  const bookings = dashboardData?.bookings || [];
  // Count by status, like the revenue total: cancelled bookings are neither paid nor pending
  const paid = bookings.filter((b) => b?.status === "confirmed").length;
  const pending = bookings.filter((b) => b?.status === "pending").length;
  const loaded = dashboardData?.totalBookings !== undefined;
  const show = (v) => (loaded ? v : "–");

  return (
    <div className="px-4 py-8 md:px-12 md:py-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-[13px] tracking-[0.18em] uppercase text-stone-500">Owner</p>
          <h1 className="heading mt-2 text-4xl md:text-5xl">
            Your <b>dashboard</b>
          </h1>
          <p className="mt-2 text-[15px] text-stone-600">Bookings and revenue for your hotel at a glance.</p>
        </div>
        <Link
          to="/owner/add-room"
          className="inline-flex items-center gap-2 h-11 px-4.5 rounded-xl bg-stone-900 text-stone-50 text-sm font-medium hover:bg-stone-700 transition-colors"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add room
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total bookings" value={show(dashboardData.totalBookings)} icon="calendar" />
        <StatCard
          label="Total revenue"
          value={show(`$${(dashboardData.totalRevenue ?? 0).toLocaleString()}`)}
          icon="money"
          dark
        />
        <StatCard label="Paid" value={show(paid)} icon="check" />
        <StatCard label="Pending payment" value={show(pending)} icon="clock" />
      </div>

      <section className="mt-4 rounded-[20px] bg-white p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold">Recent bookings</h2>
          <span className="text-sm text-stone-500">
            {loaded ? `${bookings.length} total` : ""}
          </span>
        </div>
        <RecentBookingTable dashboardData={dashboardData} />
      </section>
    </div>
  );
};

export default Dashboard;
