import React, { useEffect, useRef, useState } from "react";

const roomTypes = ["Single Bed", "Double Bed", "Luxury Room", "Family Suite"];

// value is "min to max" (read in AllRooms); the last range has no upper limit
const priceRanges = [
  { value: "0 to 500", label: "$0 to 500" },
  { value: "500 to 1000", label: "$500 to 1000" },
  { value: "1000 to 2000", label: "$1000 to 2000" },
  { value: "2000 to 3000", label: "$2000 to 3000" },
  { value: "3000 to Infinity", label: "$3000+" },
];

const sortOptions = ["Price Low to High", "Price High to Low", "Newest First"];

const Tab = ({ active, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={`pb-3 -mb-px text-[15px] whitespace-nowrap border-b-2 transition-colors ${
      active
        ? "border-stone-900 text-stone-900"
        : "border-transparent text-stone-500 hover:text-stone-900"
    }`}
  >
    {children}
  </button>
);

// Small text dropdown: options = [{ value, label }]
const TextSelect = ({ label, value, onChange, options }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = options.find((o) => o.value === value) || options[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 text-sm text-stone-600 hover:text-stone-900"
      >
        {label}: <span className="text-stone-900">{current.label}</span>
        <svg
          className={`w-3.5 h-3.5 transition-transform ${open ? "rotate-180" : ""}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full mt-3 z-30 min-w-[200px] p-1.5 bg-white border border-stone-200 rounded-xl shadow-lg"
        >
          {options.map((o) => {
            const selected = o.value === current.value;
            return (
              <li key={o.value || "any"}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(o.value);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-4 px-3.5 py-2.5 rounded-lg text-left text-sm whitespace-nowrap transition-colors ${
                    selected ? "bg-stone-100 text-stone-900 font-medium" : "text-stone-700 hover:bg-stone-50"
                  }`}
                >
                  {o.label}
                  {selected && (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

const FiltersHotelRooms = ({
  selectedFilters,
  setSelectedFilters,
  selectedSort,
  setSelectedSort,
}) => {
  const activeType = selectedFilters.roomType[0] || "";
  const setType = (type) =>
    setSelectedFilters((prev) => ({ ...prev, roomType: type ? [type] : [] }));

  return (
    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-stone-300">
      <div className="flex gap-8 overflow-x-auto [scrollbar-width:none]">
        <Tab active={!activeType} onClick={() => setType("")}>
          All
        </Tab>
        {roomTypes.map((type) => (
          <Tab key={type} active={activeType === type} onClick={() => setType(type)}>
            {type}
          </Tab>
        ))}
      </div>

      <div className="flex gap-6 pb-3">
        <TextSelect
          label="Price"
          value={selectedFilters.priceRange[0] || ""}
          onChange={(value) =>
            setSelectedFilters((prev) => ({
              ...prev,
              priceRange: value ? [value] : [],
            }))
          }
          options={[
            { value: "", label: "Any" },
            ...priceRanges,
          ]}
        />

        <TextSelect
          label="Sort"
          value={selectedSort}
          onChange={setSelectedSort}
          options={[
            { value: "", label: "Recommended" },
            ...sortOptions.map((s) => ({ value: s, label: s })),
          ]}
        />
      </div>
    </div>
  );
};

export default FiltersHotelRooms;
