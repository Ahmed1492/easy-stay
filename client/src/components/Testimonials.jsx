import { useState } from "react";
import { testimonials } from "../assets/assets";

const initials = (name = "") =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

const arrowBtn =
  "w-12 h-12 flex items-center justify-center border border-stone-400 text-stone-900 hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-colors";

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;
  if (count === 0) return null;

  const t = testimonials[index];
  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  return (
    <section className="bg-[#f6f4ef] text-stone-900 py-20 md:py-24 px-6 md:px-16 lg:px-24 xl:px-48 border-t border-stone-300 text-center">
      <div>
        <h2 className="heading text-4xl md:text-5xl text-left">
          What our guests <b>say</b>
        </h2>

        <figure key={t.id} className="animate-fade-in max-w-[880px] mx-auto mt-10">
          <p className="mt-5 font-playfair text-8xl leading-[0.6] text-stone-400 select-none" aria-hidden="true">
            “
          </p>
          <blockquote className="mt-2 font-playfair font-normal text-2xl sm:text-[34px] leading-[1.4]">
            {t.review}
          </blockquote>
          <figcaption className="mt-9 inline-flex items-center gap-3.5 text-left">
            {t.image ? (
              <img src={t.image} alt="" className="w-12 h-12 rounded-full object-cover" />
            ) : (
              <span className="w-12 h-12 rounded-full bg-stone-900 text-[#f6f4ef] flex items-center justify-center text-[15px] font-semibold">
                {initials(t.name)}
              </span>
            )}
            <span>
              <span className="block font-semibold">{t.name}</span>
              <span className="block text-sm text-stone-600">
                {t.address}
                {t.rating ? ` · ${t.rating} / 5` : ""}
              </span>
            </span>
          </figcaption>
        </figure>

        {count > 1 && (
          <div className="mt-10 flex items-center justify-center gap-5">
            <button type="button" onClick={prev} aria-label="Previous review" className={arrowBtn}>
              <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <span className="text-sm tracking-widest text-stone-600" aria-live="polite">
              {index + 1} / {count}
            </span>
            <button type="button" onClick={next} aria-label="Next review" className={arrowBtn}>
              <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
