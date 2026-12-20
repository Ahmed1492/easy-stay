import React from "react";

// Thin words with the last word bold
const TwoTone = ({ text = "" }) => {
  const words = text.trim().split(/\s+/);
  const last = words.pop();
  return (
    <>
      {words.length > 0 && `${words.join(" ")} `}
      <b>{last}</b>
    </>
  );
};

const HeaderText = ({ title, description, style }) => {
  return (
    <div className={`flex flex-col gap-3 ${style} mt-28 animate-fade-in`}>
      <p className="text-xs sm:text-[13px] tracking-[0.22em] uppercase text-stone-600">Discover more</p>
      <h2 className="heading text-4xl md:text-5xl text-gray-900">
        <TwoTone text={title} />
      </h2>
      <p className="max-w-2xl text-gray-600 text-lg leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default HeaderText;
