import HotelForm from "./HotelBookingForm";
import heroImage from "../assets/heroImage.png";

// Same side padding as the navbar, so the text lines up with the logo
const PAD = "px-4 md:px-16 lg:px-24 xl:px-32";

const stats = [
  { number: "500+", label: "Hotels" },
  { number: "50K+", label: "Happy Guests" },
  { number: "100+", label: "Destinations" },
];

const Hero = () => {
  return (
    <section className="relative min-h-svh lg:h-svh lg:min-h-[720px] flex flex-col justify-center overflow-hidden bg-stone-900 text-stone-50">
      {/* Photo + dark fade on the left so the text stays readable */}
      <img
        src={heroImage}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-stone-950/80 via-stone-950/45 to-stone-950/15" />
      <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-stone-950/40 to-transparent" />

      {/* Text, stats and search, centred as one group */}
      <div className={`relative ${PAD} pt-28 md:pt-32 pb-12 animate-fade-in-fast`}>
        <p className="flex items-center gap-2.5 text-xs sm:text-[13px] tracking-[0.22em] uppercase text-stone-200">
          <span className="w-[7px] h-[7px] rounded-full bg-[#c2410c]" aria-hidden="true" />
          The Ultimate Hotel Experience
        </p>

        <h1 className="heading mt-4.5 text-5xl sm:text-6xl lg:text-[68px] text-white max-w-[780px]">
          Discover Your Perfect
          <br />
          Gateway <b>Destination</b>
        </h1>

        <p className="mt-5 max-w-[520px] text-base md:text-lg leading-relaxed text-stone-200">
          Unparalleled luxury and comfort await at the world's most exclusive hotels and resorts. Start your journey
          today.
        </p>

        <dl className="mt-9 flex flex-wrap gap-y-4">
          {stats.map((s, i) => (
            <div key={s.label} className={i ? "pl-6 sm:pl-8 ml-6 sm:ml-8 border-l border-white/25" : ""}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="heading text-3xl sm:text-4xl leading-none! text-white">{s.number}</dd>
              <dd className="mt-1.5 text-[13px] text-stone-300" aria-hidden="true">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-10">
          <HotelForm />
        </div>
      </div>
    </section>
  );
};

export default Hero;
