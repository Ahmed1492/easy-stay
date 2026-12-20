import { Link } from "react-router-dom";
import Logo from "./Logo";

const iconProps = {
  className: "w-[18px] h-[18px] shrink-0",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const features = [
  {
    text: "Secure booking",
    icon: (
      <svg {...iconProps}>
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    text: "Best price guarantee",
    icon: (
      <svg {...iconProps}>
        <path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z" />
        <circle cx="7.5" cy="7.5" r="1" />
      </svg>
    ),
  },
  {
    text: "24/7 support",
    icon: (
      <svg {...iconProps}>
        <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
      </svg>
    ),
  },
  {
    text: "Verified reviews",
    icon: (
      <svg {...iconProps}>
        <path d="M20 6 9 17l-5-5" />
      </svg>
    ),
  },
];

const columns = [
  {
    title: "Company",
    links: [
      { name: "About us", path: "/about" },
      { name: "Careers", path: "#" },
      { name: "Press & media", path: "#" },
      { name: "Blog", path: "#" },
      { name: "Partners", path: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Help centre", path: "#" },
      { name: "Safety information", path: "#" },
      { name: "Cancellation options", path: "#" },
      { name: "Contact us", path: "#" },
      { name: "Accessibility", path: "#" },
    ],
  },
  {
    title: "Discover",
    links: [
      { name: "Hotels", path: "/rooms" },
      { name: "Experiences", path: "/experience" },
      { name: "Destinations", path: "#" },
      { name: "Special offers", path: "#" },
      { name: "Gift cards", path: "#" },
    ],
  },
];

const bottomLinks = ["Privacy", "Terms", "Cookies", "Instagram", "Facebook", "LinkedIn"];

const FooterLink = ({ path, children }) =>
  path.startsWith("/") ? (
    <Link to={path} className="text-stone-300 hover:text-white transition-colors">
      {children}
    </Link>
  ) : (
    <a href={path} className="text-stone-300 hover:text-white transition-colors">
      {children}
    </a>
  );

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-900 text-stone-100 px-6 md:px-16 lg:px-24 xl:px-48 pt-16 pb-7">
      <div>
        {/* Trust row */}
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4 pb-10 border-b border-stone-700 text-sm text-stone-300">
          {features.map((f) => (
            <li key={f.text} className="flex items-center gap-2.5">
              {f.icon}
              {f.text}
            </li>
          ))}
        </ul>

        {/* Brand + link columns */}
        <div className="py-12 grid grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-x-8 gap-y-10">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" aria-label="QuickStay home" className="inline-block">
              <Logo className="text-white" />
            </Link>
            <p className="mt-4 max-w-[340px] text-[15px] leading-relaxed text-stone-400">
              Extraordinary places to stay, from boutique hotels to luxury villas and private islands.
            </p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="font-semibold text-white">{col.title}</p>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <FooterLink path={link.path}>{link.name}</FooterLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-stone-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-[13px] text-stone-400">
          <p>
            © {currentYear} QuickStay. Built by <span className="text-stone-200">Ahmed Mohamed</span>. All rights
            reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {bottomLinks.map((name) => (
              <li key={name}>
                <a href="#" className="hover:text-white transition-colors">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Back to top */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className="fixed bottom-6 right-6 z-50 w-11 h-11 flex items-center justify-center bg-stone-900 text-white border border-stone-700 shadow-lg hover:bg-stone-800 transition-colors"
      >
        <svg {...iconProps} className="w-[18px] h-[18px]">
          <path d="m18 15-6-6-6 6" />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;
