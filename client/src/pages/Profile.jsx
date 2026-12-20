import React, { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useClerk } from "@clerk/clerk-react";
import { ProfileSkeleton } from "../components/SkeletonLoader";

// ── SVG icon set ─────────────────────────────────────────────────────────────
const Ic = {
  user: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>,
  booking: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>,
  settings: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>,
  hotel: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>,
  plane: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>,
  check: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
  money: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
  search: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>,
  star: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>,
  calendar: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>,
  guests: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>,
  arrow: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>,
  mail: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>,
  download: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>,
  trash: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>,
  bell: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>,
  tag: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>,
  crown: <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3l3.5 5L12 3l3.5 5L19 3l1 14H4L5 3z"/></svg>,
};

const fmt = (d) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const statusStyle = {
  confirmed: "bg-stone-900 text-white",
  pending: "bg-stone-200 text-stone-700",
  cancelled: "border border-red-200 text-red-600",
};

const StatusBadge = ({ status }) => (
  <span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize whitespace-nowrap ${statusStyle[status] || statusStyle.pending}`}>
    {status}
  </span>
);

const SectionTitle = ({ thin, bold, action }) => (
  <div className="flex items-end justify-between gap-4">
    <h2 className="heading text-2xl md:text-3xl">
      {thin} <b>{bold}</b>
    </h2>
    {action}
  </div>
);

const BookingRow = ({ b, currency }) => (
  <div className="grid grid-cols-[88px_1fr] sm:grid-cols-[120px_1fr_auto_auto] gap-x-5 gap-y-3 items-center py-4 border-t border-stone-300">
    <div className="w-[88px] h-16 sm:w-[120px] sm:h-20 rounded-xl overflow-hidden bg-stone-200 row-span-2 sm:row-span-1">
      {b.room?.images?.[0] && <img src={b.room.images[0]} alt="" className="w-full h-full object-cover" />}
    </div>
    <div className="min-w-0">
      <p className="text-[17px] font-semibold truncate">{b.hotel?.name || "Hotel"}</p>
      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-stone-600">
        {b.hotel?.city && <span>{b.hotel.city}</span>}
        <span className="flex items-center gap-1.5">
          {Ic.calendar}
          {fmt(b.checkInDate || b.createdAt)}
        </span>
        {b.guests && (
          <span className="flex items-center gap-1.5">
            {Ic.guests}
            {b.guests}
          </span>
        )}
      </div>
    </div>
    <div className="flex sm:contents items-center gap-4">
      <StatusBadge status={b.status} />
      <p className="text-[17px] font-semibold sm:w-24 sm:text-right">
        {currency}
        {b.totalPrice}
      </p>
    </div>
  </div>
);

const EmptyState = ({ title, sub, onClick, label }) => (
  <div className="py-12 border-t border-stone-300">
    <p className="font-semibold">{title}</p>
    <p className="mt-1 text-sm text-stone-600">{sub}</p>
    <button
      onClick={onClick}
      className="mt-5 px-5 py-2.5 rounded-full bg-stone-900 text-white text-sm font-medium hover:bg-stone-700 transition-colors"
    >
      {label}
    </button>
  </div>
);

const Profile = () => {
  const { user, backEndUrl, getToken, currency, isOwner } = useAppContext();
  const { signOut } = useClerk();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [userStats, setUserStats] = useState({ totalBookings: 0, pendingBookings: 0, completedBookings: 0, totalSpent: 0 });
  const [recentBookings, setRecentBookings] = useState([]);

  useEffect(() => { if (user) fetchUserData(); }, [user]);

  const fetchUserData = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get(`${backEndUrl}/api/user/profile`, {
        headers: { "ngrok-skip-browser-warning": "true", Authorization: `Bearer ${token}` },
      });
      if (data.success) {
        setUserStats(data.stats || userStats);
        setRecentBookings(data.recentBookings || []);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  // ── not signed in ──
  if (!user) {
    return (
      <div className="min-h-screen bg-[#f6f4ef] text-stone-900 flex items-center px-6 md:px-16 lg:px-24 xl:px-48">
        <div className="max-w-md">
          <h1 className="heading text-3xl md:text-4xl">
            Sign in <b>required</b>
          </h1>
          <p className="mt-3 text-stone-600">You need to be logged in to view your profile.</p>
          <button
            onClick={() => navigate("/")}
            className="mt-6 px-6 py-3 rounded-full bg-stone-900 text-white text-sm font-medium hover:bg-stone-700 transition-colors"
          >
            Go to home
          </button>
        </div>
      </div>
    );
  }

  if (loading) return <ProfileSkeleton />;

  const fullName = user?.fullName || `${user?.firstName || ""} ${user?.lastName || ""}`.trim();
  const firstName = user?.firstName || fullName.split(" ")[0] || "there";
  const memberSince = user?.createdAt ? new Date(user.createdAt).getFullYear() : null;

  const tabs = [
    { id: "overview", label: "Overview", icon: Ic.user },
    { id: "bookings", label: "Bookings", icon: Ic.booking },
    { id: "settings", label: "Settings", icon: Ic.settings },
  ];

  const stats = [
    { label: "Total bookings", value: userStats.totalBookings },
    { label: "Pending", value: userStats.pendingBookings },
    { label: "Completed", value: userStats.completedBookings },
    { label: "Total spent", value: `${currency}${userStats.totalSpent.toLocaleString()}` },
  ];

  const quickActions = [
    { label: "Search hotels", sub: "Find your next perfect stay", icon: Ic.search, action: () => navigate("/search") },
    { label: "My bookings", sub: "View all reservations", icon: Ic.booking, action: () => setActiveTab("bookings") },
    { label: "Experiences", sub: "Discover activities", icon: Ic.star, action: () => navigate("/experience") },
  ];

  const navItem = (active) =>
    `w-full flex items-center gap-3 py-3.5 border-b border-stone-300 text-[15px] text-left transition-colors ${
      active ? "text-stone-900 font-semibold" : "text-stone-600 hover:text-stone-900"
    }`;

  return (
    <div className="min-h-screen bg-[#f6f4ef] text-stone-900 pt-44 md:pt-52 pb-24 px-6 md:px-16 lg:px-24 xl:px-48">
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-16">
        {/* ── Sidebar ── */}
        <aside className="lg:sticky lg:top-28 h-max">
          <div className="flex items-center gap-3.5">
            <img
              src={user?.imageUrl || assets.userIcon}
              alt={fullName}
              className="w-13 h-13 rounded-full object-cover bg-stone-300"
            />
            <div className="min-w-0">
              <p className="font-semibold truncate">{fullName}</p>
              <p className="text-[13px] text-stone-500">
                {isOwner ? "Hotel owner" : "Guest"}
                {memberSince && ` · since ${memberSince}`}
              </p>
            </div>
          </div>

          <nav className="mt-9 border-t border-stone-300 grid grid-cols-3 lg:grid-cols-1 gap-x-4">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                aria-current={activeTab === t.id ? "page" : undefined}
                className={navItem(activeTab === t.id)}
              >
                {t.icon}
                {t.label}
              </button>
            ))}
            {isOwner && (
              <button onClick={() => navigate("/owner")} className={navItem(false)}>
                {Ic.hotel}
                Owner dashboard
              </button>
            )}
            <button onClick={() => signOut(() => navigate("/"))} className={`${navItem(false)} hidden lg:flex`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 4h3a2 2 0 012 2v12a2 2 0 01-2 2h-3M10 17l5-5-5-5M15 12H4" />
              </svg>
              Sign out
            </button>
          </nav>
        </aside>

        {/* ── Main ── */}
        <main className="min-w-0">
          <p className="text-xs sm:text-[13px] tracking-[0.22em] uppercase text-stone-600">Your account</p>
          <h1 className="mt-3 heading text-3xl md:text-4xl">
            Welcome back, <b>{firstName}</b>
          </h1>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 border-y border-stone-300">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`py-5 ${i % 2 ? "pl-6 border-l border-stone-300" : ""} ${
                  i === 2 ? "md:pl-6 md:border-l md:border-stone-300" : ""
                } ${i > 1 ? "border-t md:border-t-0 border-stone-300" : ""}`}
              >
                <p className="heading text-3xl md:text-4xl">{s.value}</p>
                <p className="mt-1.5 text-sm text-stone-600">{s.label}</p>
              </div>
            ))}
          </div>

          {/* ── Overview ── */}
          {activeTab === "overview" && (
            <div className="animate-fade-in">
              <div className="mt-10">
                <SectionTitle
                  thin="Recent"
                  bold="bookings"
                  action={
                    <button
                      onClick={() => setActiveTab("bookings")}
                      className="inline-flex items-center gap-2 pb-0.5 border-b border-stone-900 text-[15px] font-medium"
                    >
                      All bookings {Ic.arrow}
                    </button>
                  }
                />
                <div className="mt-5">
                  {recentBookings.length > 0 ? (
                    recentBookings.slice(0, 3).map((b, i) => <BookingRow key={b._id || i} b={b} currency={currency} />)
                  ) : (
                    <EmptyState
                      title="No recent activity"
                      sub="Your bookings will show up here."
                      onClick={() => navigate("/search")}
                      label="Start exploring"
                    />
                  )}
                </div>
              </div>

              <div className="mt-10">
                <SectionTitle thin="Quick" bold="actions" />
                <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-x-7">
                  {quickActions.map((a) => (
                    <button
                      key={a.label}
                      onClick={a.action}
                      className="group flex items-center gap-3 py-4 border-t border-stone-300 text-left"
                    >
                      <span className="text-stone-500 group-hover:text-stone-900 transition-colors">{a.icon}</span>
                      <span className="flex-1">
                        <span className="block font-semibold">{a.label}</span>
                        <span className="block text-[13px] text-stone-600">{a.sub}</span>
                      </span>
                      <span className="text-stone-400 group-hover:text-stone-900 group-hover:translate-x-0.5 transition-all">
                        {Ic.arrow}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── Bookings ── */}
          {activeTab === "bookings" && (
            <div className="mt-10 animate-fade-in">
              <SectionTitle
                thin="Your"
                bold="bookings"
                action={
                  <button
                    onClick={() => navigate("/my-bookings")}
                    className="inline-flex items-center gap-2 pb-0.5 border-b border-stone-900 text-[15px] font-medium"
                  >
                    View all {Ic.arrow}
                  </button>
                }
              />
              <div className="mt-5">
                {recentBookings.length > 0 ? (
                  recentBookings.map((b, i) => <BookingRow key={b._id || i} b={b} currency={currency} />)
                ) : (
                  <EmptyState
                    title="No bookings yet"
                    sub="Start your journey by booking your first stay."
                    onClick={() => navigate("/search")}
                    label="Explore hotels"
                  />
                )}
              </div>
            </div>
          )}

          {/* ── Settings ── */}
          {activeTab === "settings" && (
            <div className="mt-10 space-y-10 animate-fade-in">
              <div>
                <SectionTitle thin="Personal" bold="information" />
                <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-7">
                  {[
                    { label: "Full name", value: fullName },
                    { label: "Email", value: user?.primaryEmailAddress?.emailAddress || "" },
                    { label: "Username", value: user?.username || "—" },
                    { label: "Account type", value: isOwner ? "Hotel owner" : "Guest" },
                  ].map((f) => (
                    <div key={f.label} className="py-4 border-t border-stone-300">
                      <dt className="text-xs tracking-[0.18em] uppercase text-stone-500">{f.label}</dt>
                      <dd className="mt-1.5 truncate">{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-[13px] text-stone-500">To update your info, visit your Clerk account settings.</p>
              </div>

              <div>
                <SectionTitle thin="Notification" bold="settings" />
                <div className="mt-5">
                  {[
                    { label: "Email notifications", sub: "Booking confirmations and updates", defaultOn: true },
                    { label: "Promotional emails", sub: "Special offers and deals", defaultOn: false },
                  ].map((pref) => (
                    <label
                      key={pref.label}
                      className="flex items-center justify-between gap-4 py-4 border-t border-stone-300 cursor-pointer"
                    >
                      <span>
                        <span className="block font-semibold">{pref.label}</span>
                        <span className="block text-[13px] text-stone-600">{pref.sub}</span>
                      </span>
                      <span className="relative inline-flex shrink-0">
                        <input type="checkbox" className="sr-only peer" defaultChecked={pref.defaultOn} />
                        <span className="w-10 h-6 rounded-full bg-stone-300 peer-checked:bg-stone-900 transition-colors after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:w-[18px] after:h-[18px] after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-4" />
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <SectionTitle thin="Account" bold="actions" />
                <div className="mt-5">
                  {!isOwner && (
                    <button
                      onClick={() => navigate("/owner")}
                      className="w-full flex items-center justify-between gap-3 py-4 border-t border-stone-300 font-semibold text-left hover:text-stone-600 transition-colors"
                    >
                      <span className="flex items-center gap-3">{Ic.hotel} Become a hotel owner</span>
                      {Ic.arrow}
                    </button>
                  )}
                  <button className="w-full flex items-center justify-between gap-3 py-4 border-t border-stone-300 text-left text-stone-700 hover:text-stone-900 transition-colors">
                    <span className="flex items-center gap-3">{Ic.download} Download my data</span>
                    {Ic.arrow}
                  </button>
                  <button className="w-full flex items-center justify-between gap-3 py-4 border-y border-stone-300 text-left text-red-600 hover:text-red-700 transition-colors">
                    <span className="flex items-center gap-3">{Ic.trash} Delete account</span>
                    {Ic.arrow}
                  </button>
                  <button
                    onClick={() => signOut(() => navigate("/"))}
                    className="lg:hidden w-full flex items-center justify-between gap-3 py-4 border-b border-stone-300 text-left text-stone-700"
                  >
                    Sign out {Ic.arrow}
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Profile;
