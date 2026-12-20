import { Link } from "react-router-dom";
import { exclusiveOffers } from "../assets/assets";

const ExclusiveOffers = () => {
  // The biggest discount gets the large feature spot; the rest are listed beside it
  const [feature, ...others] = [...exclusiveOffers].sort((a, b) => b.priceOff - a.priceOff);

  if (!feature) return null;

  return (
    <section className="bg-[#f6f4ef] text-stone-900 py-20 md:py-24 px-6 md:px-16 lg:px-24 xl:px-48">
      <div>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <div>
            <p className="text-xs sm:text-[13px] tracking-[0.22em] uppercase text-stone-600">Discover more</p>
            <h2 className="mt-3 heading text-4xl md:text-5xl">
              Exclusive <b>offers</b>
            </h2>
          </div>
          <p className="max-w-[360px] text-[15px] leading-relaxed text-stone-600">
            Special deals and limited-time offers on premium hotels and resorts worldwide.
          </p>
        </div>

        <div className="mt-11 flex flex-col lg:flex-row gap-8">
          {/* Featured offer */}
          <Link
            to="/rooms"
            className="group relative block lg:flex-[3] h-[360px] sm:h-[440px] overflow-hidden text-white"
          >
            <img
              src={feature.image}
              alt={feature.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 h-[65%] bg-linear-to-t from-stone-950/85 to-transparent" />
            <div className="absolute left-6 right-6 bottom-6 sm:left-8 sm:right-8 sm:bottom-7">
              <p className="text-xs sm:text-[13px] tracking-[0.14em] uppercase text-stone-200">
                {feature.priceOff}% off · Until {feature.expiryDate}
              </p>
              <p className="mt-2 font-playfair text-3xl sm:text-4xl">{feature.title}</p>
              <p className="mt-2 max-w-[440px] text-[15px] leading-normal text-stone-200">{feature.description}</p>
            </div>
          </Link>

          {/* Other offers */}
          <div className="lg:flex-[2] flex flex-col">
            {others.map((offer, i) => (
              <Link
                key={offer._id}
                to="/rooms"
                className={`group flex gap-5 border-b border-stone-300 ${i === 0 ? "pb-6" : "py-6"}`}
              >
                <div className="w-28 h-28 sm:w-[150px] sm:h-[150px] shrink-0 overflow-hidden">
                  <img
                    src={offer.image}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs tracking-[0.14em] uppercase text-stone-600">
                    {offer.priceOff}% off · Until {offer.expiryDate}
                  </p>
                  <p className="mt-2 font-playfair text-2xl group-hover:underline underline-offset-4 decoration-1">
                    {offer.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-normal text-stone-600">{offer.description}</p>
                </div>
              </Link>
            ))}
            <Link
              to="/rooms"
              className="mt-auto pt-5 inline-flex items-center gap-2 text-[15px] font-medium hover:underline underline-offset-4"
            >
              View all offers
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExclusiveOffers;
