import { Link } from "react-router-dom";
import heroImage from "../assets/heroImage.png";
import roomImg1 from "../assets/roomImg1.png";
import roomImg2 from "../assets/roomImg2.png";
import roomImg4 from "../assets/roomImg4.png";

const WRAP = "max-w-[1280px] mx-auto px-5 md:px-16";

const stats = [
  { number: "500+", label: "Partner hotels" },
  { number: "50K+", label: "Happy guests" },
  { number: "100+", label: "Destinations" },
  { number: "24/7", label: "Support" },
];

const ICONS = {
  star: <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />,
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  bulb: (
    <>
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z" />
    </>
  ),
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />,
};

const values = [
  { icon: "star", title: "Excellence", description: "We strive for perfection in every detail of your stay." },
  { icon: "shield", title: "Integrity", description: "Building trust through transparent and honest relationships." },
  { icon: "bulb", title: "Innovation", description: "Continuously improving our services and technology." },
  { icon: "heart", title: "Service", description: "Putting our guests at the centre of everything we do." },
];

const statements = [
  { label: "Our mission", text: "To make every stay simple to book and easy to trust, with honest prices and real reviews." },
  { label: "Our vision", text: "A world where finding the right room takes minutes, wherever you travel." },
];

const timeline = [
  { year: "2010", title: "Foundation", description: "Started with 10 partner hotels and a vision to transform hospitality." },
  { year: "2015", title: "Growth", description: "Expanded to 50+ destinations and reached 10,000 bookings." },
  { year: "2020", title: "Innovation", description: "Launched AI-powered recommendations and a mobile app." },
  { year: "2024", title: "Leadership", description: "Recognised as an industry leader with 500+ hotel partners." },
];

const team = [
  { name: "John Anderson", role: "Founder & CEO" },
  { name: "Sarah Mitchell", role: "Head of Operations" },
  { name: "David Park", role: "Technology Director" },
  { name: "Emily Rodriguez", role: "Customer Experience Lead" },
];

const initials = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("");

const SectionTitle = ({ children, className = "" }) => (
  <h2 className={`heading text-4xl md:text-5xl leading-[1.05]! ${className}`}>{children}</h2>
);

const Quote = () => (
  <svg width="40" height="32" viewBox="0 0 40 32" aria-hidden="true">
    <path
      d="M0 32V18C0 8 6 1 16 0v6c-5 1-8 5-8 10h8v16zm24 0V18c0-10 6-17 16-18v6c-5 1-8 5-8 10h8v16z"
      fill="#c2410c"
    />
  </svg>
);

const About = () => (
  <div className="min-h-screen bg-[#f6f4ef] text-stone-900 pt-24 md:pt-28">
    {/* ── Hero with photo collage ── */}
    <section className={`${WRAP} grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 items-center pt-6 md:pt-10`}>
      <div>
        <p className="flex items-center gap-2.5 text-[13px] tracking-[0.22em] uppercase text-stone-600">
          <span className="w-[7px] h-[7px] rounded-full bg-[#c2410c]" aria-hidden="true" />
          Since 2010
        </p>
        <h1 className="heading mt-5 text-5xl md:text-[80px] leading-[1.02]!">
          About <b>QuickStay</b>
        </h1>
        <p className="mt-6 max-w-[500px] text-lg md:text-[19px] leading-relaxed text-stone-700">
          We connect travellers with exceptional places to stay through thoughtful technology and personal service.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/search"
            className="inline-flex items-center h-12 px-6 rounded-full bg-stone-900 text-stone-50 text-[15px] font-medium hover:bg-stone-700 transition-colors"
          >
            Start your journey
          </Link>
          <a
            href="#journey"
            className="inline-flex items-center h-12 px-6 rounded-full border border-stone-900 text-[15px] font-medium hover:bg-stone-900 hover:text-white transition-colors"
          >
            Our story
          </a>
        </div>
      </div>
      <div className="grid grid-cols-[1.2fr_1fr] grid-rows-[160px_160px] sm:grid-rows-[240px_240px] gap-3.5">
        <img
          src={heroImage}
          alt="A partner hotel at dusk"
          fetchPriority="high"
          className="row-span-2 w-full h-full object-cover rounded-3xl"
        />
        <img src={roomImg2} alt="A partner hotel room" className="w-full h-full object-cover rounded-3xl" />
        <img src={roomImg4} alt="A suite at a partner hotel" className="w-full h-full object-cover rounded-3xl" />
      </div>
    </section>

    {/* ── Stats ── */}
    <section className={`${WRAP} pt-16`}>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 bg-white rounded-3xl px-6 md:px-8 py-7">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={i % 2 ? "pl-6 md:pl-7 border-l border-stone-200" : i ? "md:pl-7 md:border-l md:border-stone-200" : ""}
          >
            <p className="heading text-4xl md:text-[52px] leading-none!">{s.number}</p>
            <p className="mt-2 text-sm text-stone-600">{s.label}</p>
          </div>
        ))}
      </div>
    </section>

    {/* ── Mission & vision ── */}
    <section className={`${WRAP} grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 pt-20 md:pt-26`}>
      {statements.map((s) => (
        <figure key={s.label} className="m-0">
          <Quote />
          <blockquote className="mt-5 font-[Manrope] font-light text-2xl md:text-[32px] leading-[1.3] tracking-[-0.02em]">
            {s.text}
          </blockquote>
          <figcaption className="mt-4 text-[13px] tracking-[0.2em] uppercase text-stone-600">{s.label}</figcaption>
        </figure>
      ))}
    </section>

    {/* ── Values ── */}
    <section className={`${WRAP} pt-20 md:pt-26`}>
      <SectionTitle>
        Our core <b>values</b>
      </SectionTitle>
      <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {values.map((v) => (
          <div key={v.title} className="bg-white rounded-[20px] p-7">
            <span className="w-12 h-12 rounded-[14px] bg-[#f6f4ef] grid place-items-center">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {ICONS[v.icon]}
              </svg>
            </span>
            <h3 className="mt-5.5 text-xl font-semibold">{v.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">{v.description}</p>
          </div>
        ))}
      </div>
    </section>

    {/* ── Journey ── */}
    <section id="journey" className={`${WRAP} grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-18 items-start pt-20 md:pt-26 scroll-mt-24`}>
      <div>
        <SectionTitle>
          Our <b>journey</b>
        </SectionTitle>
        <p className="mt-4 max-w-[380px] text-base leading-relaxed text-stone-600">
          From ten partner hotels to more than five hundred, here is how we got here.
        </p>
        <img
          src={roomImg1}
          alt="A QuickStay partner hotel room"
          loading="lazy"
          className="mt-8 w-full h-[240px] md:h-[300px] object-cover rounded-3xl"
        />
      </div>
      <ol className="border-l-2 border-stone-300 pl-9 ml-2">
        {timeline.map((item, i) => (
          <li key={item.year} className={`relative ${i < timeline.length - 1 ? "pb-10" : ""}`}>
            <span
              className={`absolute -left-[46px] top-1 w-[18px] h-[18px] rounded-full border-4 border-[#f6f4ef] ${
                i === timeline.length - 1 ? "bg-[#c2410c]" : "bg-stone-900"
              }`}
              aria-hidden="true"
            />
            <p className="text-sm font-semibold tracking-[0.12em] text-[#c2410c]">{item.year}</p>
            <h3 className="mt-1.5 text-2xl font-semibold">{item.title}</h3>
            <p className="mt-1.5 text-base leading-relaxed text-stone-600">{item.description}</p>
          </li>
        ))}
      </ol>
    </section>

    {/* ── Leadership ── */}
    <section className={`${WRAP} pt-20 md:pt-26`}>
      <SectionTitle>
        Meet our <b>leadership</b>
      </SectionTitle>
      <div className="mt-9 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {team.map((m) => (
          <div key={m.name} className="text-center">
            <span
              className="heading w-28 h-28 md:w-37 md:h-37 mx-auto rounded-full bg-stone-200 grid place-items-center text-4xl md:text-5xl text-stone-600"
              aria-hidden="true"
            >
              {initials(m.name)}
            </span>
            <h3 className="mt-4.5 text-lg font-semibold">{m.name}</h3>
            <p className="mt-1 text-sm text-stone-600">{m.role}</p>
          </div>
        ))}
      </div>
    </section>

    {/* ── CTA ── */}
    <section className={`${WRAP} pt-20 md:pt-26 pb-24`}>
      <div className="relative rounded-[28px] overflow-hidden min-h-[340px] flex items-end">
        <img src={heroImage} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-stone-950/60" />
        <div className="relative w-full p-8 md:p-12 flex flex-wrap items-end justify-between gap-8">
          <div>
            <h2 className="heading text-4xl md:text-[52px] leading-[1.05]! text-stone-50">
              Your perfect room <b>is waiting</b>
            </h2>
            <p className="mt-3 text-base text-stone-200">Join 50,000+ travellers who book with QuickStay.</p>
          </div>
          <Link
            to="/search"
            className="inline-flex items-center h-12 px-6 rounded-full bg-stone-50 text-stone-900 text-[15px] font-medium hover:bg-white transition-colors"
          >
            Find a room
          </Link>
        </div>
      </div>
    </section>
  </div>
);

export default About;
