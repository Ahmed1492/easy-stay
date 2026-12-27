import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import offerImg1 from "../assets/exclusiveOfferCardImg1.png";
import offerImg2 from "../assets/exclusiveOfferCardImg2.png";
import offerImg3 from "../assets/exclusiveOfferCardImg3.png";
import roomImg1 from "../assets/roomImg1.png";
import roomImg2 from "../assets/roomImg2.png";
import roomImg3 from "../assets/roomImg3.png";

const PAD = "px-6 md:px-16 lg:px-24 xl:px-48";

const Icon = ({ children, className = "w-4 h-4" }) => (
  <svg
    className={`${className} shrink-0`}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);
const ClockIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Icon>
);
const CalendarIcon = (p) => (
  <Icon {...p}>
    <rect x="3.5" y="5" width="17" height="15" rx="2" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </Icon>
);
const CheckIcon = (p) => (
  <Icon {...p}>
    <path d="M5 12l5 5 9-10" />
  </Icon>
);

// Thin words with the last word bold, like the page titles
const SplitTitle = ({ text }) => {
  const words = text.split(" ");
  const last = words.pop();
  return (
    <>
      {words.join(" ")} <b>{last}</b>
    </>
  );
};

const categories = [
  { id: "all", label: "All" },
  { id: "adventure", label: "Adventure" },
  { id: "wellness", label: "Wellness" },
  { id: "dining", label: "Dining" },
  { id: "romance", label: "Romance" },
  { id: "business", label: "Business" },
];

const experiences = [
  {
    category: "adventure", image: offerImg1,
    title: "Adventure Tours",
    description: "Breathtaking landscapes and thrilling adventures with expert guides.",
    features: ["Mountain Trekking", "Desert Safari", "Water Sports", "Wildlife Tours"],
    price: "From $299", duration: "Half-day to Multi-day", rating: 4.9,
  },
  {
    category: "wellness", image: offerImg2,
    title: "Luxury Spa & Wellness",
    description: "Rejuvenate mind and body with world-class spa treatments.",
    features: ["Massage Therapy", "Yoga Sessions", "Meditation", "Thermal Baths"],
    price: "From $149", duration: "2–4 hours", rating: 4.8,
  },
  {
    category: "dining", image: offerImg3,
    title: "Fine Dining",
    description: "Exquisite cuisines prepared by renowned chefs in elegant settings.",
    features: ["Michelin Star Chefs", "Wine Tasting", "Private Dining", "Chef's Table"],
    price: "From $199", duration: "2–3 hours", rating: 4.9,
  },
  {
    category: "business", image: roomImg1,
    title: "Business Facilities",
    description: "State-of-the-art meeting rooms and business centers.",
    features: ["Conference Rooms", "High-Speed WiFi", "Tech Support", "Catering"],
    price: "From $99", duration: "Half-day to Full-day", rating: 4.7,
  },
  {
    category: "dining", image: roomImg2,
    title: "Culinary Experiences",
    description: "Cooking classes and food tours to discover local flavors.",
    features: ["Cooking Classes", "Food Tours", "Market Visits", "Recipe Books"],
    price: "From $129", duration: "3–5 hours", rating: 4.8,
  },
  {
    category: "romance", image: roomImg3,
    title: "Romantic Getaways",
    description: "Unforgettable memories with specially designed romantic packages.",
    features: ["Candlelit Dinners", "Couple Spa", "Sunset Cruises", "Photography"],
    price: "From $399", duration: "Full-day to Weekend", rating: 5.0,
  },
];

const highlights = [
  {
    image: offerImg1, title: "Exclusive Beach Resort",
    description: "Private beach access with water sports and sunset dining.",
    duration: "3 Days / 2 Nights", price: "From $1,299", rating: 4.9,
  },
  {
    image: offerImg2, title: "Mountain Retreat & Wellness",
    description: "Yoga, meditation, and spa treatments in serene mountains.",
    duration: "5 Days / 4 Nights", price: "From $1,599", rating: 4.8,
  },
  {
    image: offerImg3, title: "Cultural Heritage Tour",
    description: "Explore ancient sites with expert guides and local cuisine.",
    duration: "7 Days / 6 Nights", price: "From $2,199", rating: 4.9,
  },
];

const testimonials = [
  { name: "Sarah Johnson", location: "New York, USA", comment: "The adventure tour was absolutely incredible! Every detail was perfectly planned and the guides were exceptional.", experience: "Mountain Trekking" },
  { name: "Michael Chen", location: "Singapore", comment: "The spa experience was divine. I felt completely refreshed after my stay. The therapists were highly skilled.", experience: "Luxury Spa Package" },
  { name: "Emma Williams", location: "London, UK", comment: "The culinary experience exceeded all expectations. Learning from a Michelin-star chef was a dream come true.", experience: "Chef's Cooking Class" },
  { name: "Carlos Rodriguez", location: "Barcelona, Spain", comment: "Our romantic getaway was absolutely magical. From the candlelit dinner to the sunset cruise, every moment was perfect.", experience: "Romantic Escape" },
];

const stats = [
  { number: "500+", label: "Experiences" },
  { number: "50K+", label: "Happy guests" },
  { number: "4.9", label: "Average rating" },
  { number: "100+", label: "Destinations" },
];

const vipPerks = [
  { title: "Private Butler", desc: "Dedicated personal service" },
  { title: "Luxury Transport", desc: "Premium vehicle fleet" },
  { title: "Exclusive Access", desc: "VIP events & venues" },
];

const ExperienceTile = ({ exp, large, wide }) => (
  <article
    className={`group relative overflow-hidden rounded-2xl min-h-[200px] ${large ? "lg:row-span-2" : ""} ${
      wide ? "lg:col-span-3" : ""
    }`}
  >
    <img
      src={exp.image}
      alt={exp.title}
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-linear-to-t from-stone-950/85 via-stone-950/20 to-transparent" />
    <div className="absolute left-5 right-5 bottom-5 text-white">
      <p className="text-xs tracking-[0.18em] uppercase text-stone-200">
        {exp.category} · {exp.duration}
      </p>
      <h3 className={`mt-1.5 font-semibold ${large ? "text-2xl" : "text-lg"}`}>{exp.title}</h3>
      {large && <p className="mt-2 max-w-md text-sm leading-relaxed text-stone-200">{exp.description}</p>}
      <div className="mt-2 flex items-center justify-between gap-3">
        <p className="text-sm text-stone-200">{exp.price}</p>
        <ul className="hidden sm:flex gap-3 text-xs text-stone-300 opacity-0 group-hover:opacity-100 transition-opacity">
          {exp.features.slice(0, large ? 3 : 2).map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
    </div>
  </article>
);

const Experience = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  const filtered = activeTab === "all" ? experiences : experiences.filter((e) => e.category === activeTab);
  const scrollToGrid = () =>
    document.getElementById("experiences-grid")?.scrollIntoView({ behavior: "smooth" });

  if (loading)
    return (
      <div className="min-h-screen bg-[#f6f4ef] flex items-center justify-center" role="status" aria-label="Loading">
        <div className="w-10 h-10 rounded-full border-[3px] border-stone-300 border-t-stone-900 animate-spin" />
      </div>
    );

  return (
    <div className="min-h-screen bg-[#f6f4ef] text-stone-900">
      {/* ── Photo hero ── */}
      <section className="relative h-[400px] md:h-[460px]">
        <img src={offerImg1} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-stone-950/85 via-stone-950/30 to-stone-950/20" />
        <div className={`absolute inset-x-0 bottom-0 pb-10 md:pb-12 ${PAD} text-white`}>
          <p className="text-xs sm:text-[13px] tracking-[0.22em] uppercase text-stone-200">
            Curated by QuickStay
          </p>
          <h1 className="mt-3 heading text-4xl md:text-5xl">
            Unforgettable <b>experiences</b>
          </h1>
          <p className="mt-4 max-w-xl text-[15px] md:text-base leading-relaxed text-stone-200">
            Discover unique moments and create lasting memories with experiences designed to inspire and delight.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={scrollToGrid}
              className="px-6 py-3 rounded-full bg-white text-stone-900 text-sm font-medium hover:bg-stone-200 transition-colors"
            >
              Explore experiences
            </button>
            <button
              onClick={() => navigate("/search")}
              className="px-6 py-3 rounded-full border border-white/40 text-white text-sm font-medium hover:bg-white/10 transition-colors"
            >
              Browse hotels
            </button>
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section className={`bg-stone-900 text-stone-50 ${PAD}`}>
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-5 md:py-6 ${i % 2 ? "pl-6 md:pl-7 border-l border-stone-700" : ""} ${
                i === 2 ? "md:pl-7 md:border-l md:border-stone-700" : ""
              } ${i > 1 ? "border-t md:border-t-0 border-stone-700" : ""}`}
            >
              <p className="heading text-3xl md:text-4xl">{s.number}</p>
              <p className="mt-2 text-sm text-stone-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Categories + collage ── */}
      <section id="experiences-grid" className={`${PAD} pt-16 md:pt-20 scroll-mt-20`}>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <h2 className="heading text-3xl md:text-4xl">
            Explore by <b>category</b>
          </h2>
          <div className="flex gap-2 overflow-x-auto [scrollbar-width:none]">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                aria-pressed={activeTab === cat.id}
                className={`px-4 py-2 rounded-full text-sm border whitespace-nowrap transition-colors ${
                  activeTab === cat.id
                    ? "bg-stone-900 border-stone-900 text-white"
                    : "border-stone-300 text-stone-700 hover:border-stone-900"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div
          key={activeTab}
          className={`mt-7 grid gap-4 animate-fade-in grid-cols-1 sm:grid-cols-2 ${
            filtered.length > 2 ? "lg:grid-cols-[1.4fr_1fr_1fr] lg:auto-rows-[200px]" : "lg:auto-rows-[260px]"
          }`}
        >
          {filtered.map((exp, i) => (
            <ExperienceTile
              key={exp.title}
              exp={exp}
              large={i === 0 && filtered.length > 2}
              wide={filtered.length === 6 && i === 5}
            />
          ))}
        </div>
      </section>

      {/* ── Signature packages ── */}
      <section className={`${PAD} pt-16 md:pt-20`}>
        <p className="text-xs sm:text-[13px] tracking-[0.22em] uppercase text-stone-600">Featured packages</p>
        <h2 className="mt-3 heading text-3xl md:text-4xl">
          Signature <b>experiences</b>
        </h2>

        <div className="mt-6 space-y-10 md:space-y-12">
          {highlights.map((h, i) => (
            <div key={h.title} className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
              <img
                src={h.image}
                alt={h.title}
                className={`w-full h-56 md:h-[260px] object-cover rounded-2xl ${i % 2 ? "lg:order-2" : ""}`}
              />
              <div>
                <p className="flex items-center gap-1.5 text-sm text-stone-600">
                  <CalendarIcon className="w-[15px] h-[15px]" />
                  {h.duration}
                </p>
                <h3 className="mt-2 heading text-3xl">
                  <SplitTitle text={h.title} />
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-stone-600">{h.description}</p>
                <div className="mt-7 flex flex-wrap items-center gap-6">
                  <p className="text-xl font-semibold">{h.price}</p>
                  <button
                    className="px-6 py-3 rounded-full bg-stone-900 text-white text-sm font-medium hover:bg-stone-700 transition-colors"
                  >
                    Book this package
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── VIP ── */}
      <section className={`${PAD} pt-16 md:pt-20`}>
        <div className="bg-stone-900 text-stone-50 rounded-3xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs sm:text-[13px] tracking-[0.22em] uppercase text-stone-400">Premium package</p>
            <h2 className="mt-3 heading text-3xl md:text-4xl">
              Exclusive VIP <b>experience</b>
            </h2>
            <p className="mt-4 max-w-md text-sm md:text-base leading-relaxed text-stone-300">
              Private tours, a personal concierge, luxury transport and access to exclusive venues and events.
            </p>
            <button
              className="mt-7 px-6 py-3 rounded-full bg-white text-stone-900 text-sm font-medium hover:bg-stone-200 transition-colors"
            >
              Enquire now
            </button>
          </div>
          <ul className="border-t border-stone-700">
            {vipPerks.map((p) => (
              <li key={p.title} className="flex items-center gap-4 py-4 border-b border-stone-700">
                <CheckIcon className="w-4 h-4 text-stone-400" />
                <span className="font-medium">{p.title}</span>
                <span className="ml-auto text-sm text-stone-400">{p.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className={`${PAD} pt-16 md:pt-20`}>
        <h2 className="heading text-3xl md:text-4xl">
          What our guests <b>say</b>
        </h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {testimonials.map((t) => (
            <figure key={t.name} className="pt-6 border-t border-stone-300">
              <blockquote className="text-[15px] leading-relaxed text-stone-700">“{t.comment}”</blockquote>
              <figcaption className="mt-5">
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-sm text-stone-500">
                  {t.location} · {t.experience}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={`${PAD} py-16 md:py-20`}>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pt-12 border-t border-stone-300">
          <div>
            <h2 className="heading text-3xl md:text-4xl">
              Start your journey <b>today</b>
            </h2>
            <p className="mt-3 text-stone-600">
              Book your experience and let us create unforgettable moments for you and your loved ones.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate("/search")}
              className="px-6 py-3 rounded-full bg-stone-900 text-white text-sm font-medium hover:bg-stone-700 transition-colors"
            >
              Browse hotels
            </button>
            <button
              onClick={scrollToGrid}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-stone-900 text-sm font-medium hover:bg-stone-900 hover:text-white transition-colors"
            >
              <ClockIcon className="w-4 h-4" />
              View experiences
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Experience;
