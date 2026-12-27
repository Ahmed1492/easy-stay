import { Link, NavLink } from "react-router-dom";
import { UserButton, useUser } from "@clerk/clerk-react";
import Logo from "../Logo";

const icon = {
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="9" rx="1.5" />
      <rect x="14" y="3" width="7" height="5" rx="1.5" />
      <rect x="14" y="12" width="7" height="9" rx="1.5" />
      <rect x="3" y="16" width="7" height="5" rx="1.5" />
    </>
  ),
  add: <path d="M12 5v14M5 12h14" />,
  list: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
  home: (
    <>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
    </>
  ),
};

const Icon = ({ name, className = "w-[18px] h-[18px]" }) => (
  <svg className={`shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {icon[name]}
  </svg>
);

const navLinks = [
  { title: "Dashboard", slug: "/owner", icon: "dashboard", end: true },
  { title: "Add Room", slug: "/owner/add-room", icon: "add" },
  { title: "List Rooms", slug: "/owner/list-room", icon: "list" },
];

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 h-11 px-3 rounded-xl text-[15px] transition-colors ${
    isActive ? "bg-stone-900 text-stone-50 font-medium" : "text-stone-700 hover:bg-stone-100"
  }`;

const SideNav = () => {
  const { user } = useUser();

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-62 shrink-0 sticky top-0 h-svh flex-col bg-white border-r border-stone-200 px-4.5 py-7">
        <Link to="/" aria-label="QuickStay home" className="px-2.5 text-stone-900">
          <Logo />
        </Link>

        <nav aria-label="Owner" className="mt-10 flex flex-col gap-1">
          {navLinks.map((link) => (
            <NavLink key={link.slug} to={link.slug} end={link.end} className={linkClass}>
              <Icon name={link.icon} />
              {link.title}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-3">
          <Link to="/" className="flex items-center gap-3 h-11 px-3 rounded-xl text-[15px] text-stone-600 hover:bg-stone-100 transition-colors">
            <Icon name="home" />
            Back to site
          </Link>
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#f6f4ef]">
            <UserButton />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-stone-900 truncate">{user?.fullName || user?.username || "Your account"}</p>
              <p className="text-xs text-stone-500">Hotel owner</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Phone: top bar with the same links */}
      <div className="md:hidden sticky top-0 z-40 bg-white border-b border-stone-200 px-4 pt-4 pb-3">
        <div className="flex items-center justify-between">
          <Link to="/" aria-label="QuickStay home" className="text-stone-900">
            <Logo />
          </Link>
          <UserButton />
        </div>
        <nav aria-label="Owner" className="mt-3 flex gap-1 overflow-x-auto">
          {navLinks.map((link) => (
            <NavLink
              key={link.slug}
              to={link.slug}
              end={link.end}
              className={({ isActive }) =>
                `flex items-center gap-2 h-10 px-3.5 rounded-xl text-sm whitespace-nowrap ${
                  isActive ? "bg-stone-900 text-stone-50 font-medium" : "text-stone-700 bg-stone-100"
                }`
              }
            >
              <Icon name={link.icon} className="w-4 h-4" />
              {link.title}
            </NavLink>
          ))}
        </nav>
      </div>
    </>
  );
};

export default SideNav;
