import { useNavigate } from "react-router-dom";
import heroImage from "../assets/roomImg3.png";

const PAD = "px-6 md:px-16 lg:px-24 xl:px-48";

const stats = [
  { number: "500+", label: "Partner hotels" },
  { number: "50K+", label: "Happy guests" },
  { number: "100+", label: "Destinations" },
  { number: "24/7", label: "Support" },
];

const values = [
  { title: "Excellence", description: "We strive for perfection in every detail of your stay." },
  { title: "Integrity", description: "Building trust through transparent and honest relationships." },
  { title: "Innovation", description: "Continuously improving our services and technology." },
  { title: "Service", description: "Putting our guests at the centre of everything we do." },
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

const Eyebrow = ({ children, className = "text-stone-600" }) => (
  <p className={`text-xs sm:text-[13px] tracking-[0.22em] uppercase ${className}`}>{children}</p>
);

const SectionTitle = ({ children }) => (
  <h2 className="heading text-4xl md:text-[52px] mt-24 md:mt-30">{children}</h2>
);

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f6f4ef] text-stone-900">
      {/* ── Photo hero ── */}
      <section className="relative h-[520px] md:h-[640px] overflow-hidden bg-stone-900">
        <img src={heroImage} alt="A QuickStay partner hotel room" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-stone-950/85 via-stone-950/35 to-stone-950/10" />
        <div className={`absolute inset-x-0 bottom-12 md:bottom-18 ${PAD} text-stone-50`}>
          <Eyebrow className="text-stone-300">Since 2010 · trusted by 50,000+ travellers</Eyebrow>
          <h1 className="heading mt-3.5 text-6xl md:text-8xl lg:text-[104px] leading-none!">
            About <b>QuickStay</b>
          </h1>
          <p className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-stone-200">
            We connect travellers with exceptional places to stay through thoughtful technology and personal service.
          </p>
        </div>
      </section>

      <div className={PAD}>
        {/* ── Story ── */}
        <section className="grid grid-cols-1 md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr] gap-4 md:gap-12 pt-20 md:pt-26">
          <Eyebrow className="text-stone-600 md:pt-3">Our story</Eyebrow>
          <p className="font-[Manrope] font-light text-2xl md:text-4xl lg:text-[40px] leading-tight md:leading-[1.25] tracking-[-0.02em]">
            We started with ten partner hotels and one idea: booking a great place to stay should feel as good as
            arriving there. <span className="text-stone-400">Fifteen years later, that is still the whole plan.</span>
          </p>
        </section>

        {/* ── Stats ── */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-x-7 gap-y-10 mt-16 md:mt-22">
          {stats.map((s) => (
            <div key={s.label} className="border-t-2 border-stone-900 pt-5">
              <p className="heading text-5xl md:text-[72px] leading-none!">{s.number}</p>
              <p className="mt-2.5 text-sm text-stone-600">{s.label}</p>
            </div>
          ))}
        </section>

        {/* ── Mission & vision ── */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-18 mt-24 md:mt-30">
          <div className="rounded-[20px] bg-stone-900 text-stone-50 p-8 md:p-11">
            <Eyebrow className="text-stone-400">Mission</Eyebrow>
            <p className="mt-4.5 text-lg md:text-[22px] leading-normal text-stone-100">
              To make every stay simple to book and easy to trust, with honest prices and real reviews.
            </p>
          </div>
          <div className="rounded-[20px] bg-white p-8 md:p-11">
            <Eyebrow>Vision</Eyebrow>
            <p className="mt-4.5 text-lg md:text-[22px] leading-normal text-stone-800">
              A world where finding the right room takes minutes, wherever you travel.
            </p>
          </div>
        </section>

        {/* ── Values ── */}
        <SectionTitle>
          Our core <b>values</b>
        </SectionTitle>
        <section className="grid grid-cols-1 md:grid-cols-2 md:gap-x-18 mt-9 border-b border-stone-300 md:border-b-0">
          {values.map((v, i) => (
            <div
              key={v.title}
              className={`flex gap-7 py-7 border-t border-stone-300 ${i > 1 ? "md:border-b" : ""}`}
            >
              <span className="heading text-[40px] leading-none! text-stone-400 w-16 shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-[22px] font-semibold">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-stone-600">{v.description}</p>
              </div>
            </div>
          ))}
        </section>

        {/* ── Journey ── */}
        <SectionTitle>
          Our <b>journey</b>
        </SectionTitle>
        <section className="relative mt-12">
          <div className="hidden lg:block absolute inset-x-0 top-[7px] h-px bg-stone-400" aria-hidden="true" />
          <ol className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-10">
            {timeline.map((item) => (
              <li key={item.year}>
                <span className="block w-[15px] h-[15px] rounded-full bg-stone-900 border-[3px] border-[#f6f4ef]" aria-hidden="true" />
                <p className="heading mt-6 text-[44px] leading-none!">{item.year}</p>
                <h3 className="mt-3.5 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.description}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Leadership ── */}
        <SectionTitle>
          Meet our <b>leadership</b>
        </SectionTitle>
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-9">
          {team.map((member) => (
            <div key={member.name} className="relative aspect-[3/4] rounded-[20px] overflow-hidden bg-stone-300">
              <span className="heading absolute top-7 left-7 text-6xl leading-none! text-stone-500" aria-hidden="true">
                {initials(member.name)}
              </span>
              <div className="absolute inset-x-3 bottom-3 rounded-[14px] bg-white px-4.5 py-4">
                <h3 className="text-[17px] font-semibold">{member.name}</h3>
                <p className="mt-0.5 text-sm text-stone-600">{member.role}</p>
              </div>
            </div>
          ))}
        </section>

        {/* ── CTA ── */}
        <section className="mt-24 md:mt-30 pt-14 pb-24 border-t border-stone-300 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div>
            <h2 className="heading text-4xl md:text-[52px]">
              Join 50,000+ happy <b>travellers</b>
            </h2>
            <p className="mt-3.5 max-w-lg text-base leading-relaxed text-stone-600">
              Personal service, the best prices and stays you'll remember. Your perfect room is waiting.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => navigate("/search")}
              className="h-12 px-6 rounded-full bg-stone-900 text-stone-50 text-[15px] font-medium hover:bg-stone-700 transition-colors"
            >
              Start your journey
            </button>
            <button
              onClick={() => navigate("/experience")}
              className="h-12 px-6 rounded-full border border-stone-900 text-[15px] font-medium hover:bg-stone-900 hover:text-white transition-colors"
            >
              Explore experiences
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
