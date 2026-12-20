import React from "react";

// Card Skeleton for Hotel Cards
export const CardSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
      <div className="skeleton skeleton-image h-60"></div>
      <div className="p-4 space-y-3">
        <div className="skeleton skeleton-title w-3/4"></div>
        <div className="skeleton skeleton-text w-full"></div>
        <div className="skeleton skeleton-text w-2/3"></div>
        <div className="flex justify-between items-center mt-4">
          <div className="skeleton skeleton-text w-1/3"></div>
          <div className="skeleton skeleton-text w-1/4 h-10"></div>
        </div>
      </div>
    </div>
  );
};

// Room Card Skeleton
export const RoomCardSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="skeleton skeleton-image h-80"></div>
        <div className="p-6 space-y-4">
          <div className="skeleton skeleton-text w-1/4"></div>
          <div className="skeleton skeleton-title w-3/4"></div>
          <div className="skeleton skeleton-text w-full"></div>
          <div className="skeleton skeleton-text w-5/6"></div>
          <div className="flex gap-2 mt-4">
            <div className="skeleton skeleton-text w-20 h-10"></div>
            <div className="skeleton skeleton-text w-20 h-10"></div>
            <div className="skeleton skeleton-text w-20 h-10"></div>
          </div>
          <div className="flex justify-between items-center mt-6">
            <div className="skeleton skeleton-text w-1/3 h-12"></div>
            <div className="skeleton skeleton-text w-1/3 h-12"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Hero Skeleton
export const HeroSkeleton = () => {
  return (
    <div className="h-screen bg-gray-200 animate-pulse flex items-center justify-center">
      <div className="text-center space-y-6 px-6">
        <div className="skeleton skeleton-text w-64 h-8 mx-auto"></div>
        <div className="skeleton skeleton-title w-96 h-16 mx-auto"></div>
        <div className="skeleton skeleton-text w-80 h-6 mx-auto"></div>
      </div>
    </div>
  );
};

// Grid Skeleton
export const GridSkeleton = ({ count = 4, type = "card" }) => {
  const SkeletonComponent = type === "room" ? RoomCardSkeleton : CardSkeleton;
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {Array(count)
        .fill(0)
        .map((_, index) => (
          <SkeletonComponent key={index} />
        ))}
    </div>
  );
};

// Room Detail Skeleton
export const RoomDetailSkeleton = () => {
  return (
    <div className="animate-pulse space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="skeleton skeleton-title w-2/3"></div>
        <div className="skeleton skeleton-text w-1/3"></div>
      </div>
      
      {/* Images */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-96">
        <div className="skeleton skeleton-image"></div>
        <div className="grid grid-cols-2 gap-4">
          <div className="skeleton skeleton-image"></div>
          <div className="skeleton skeleton-image"></div>
          <div className="skeleton skeleton-image"></div>
          <div className="skeleton skeleton-image"></div>
        </div>
      </div>
      
      {/* Description */}
      <div className="space-y-4">
        <div className="skeleton skeleton-title w-1/2"></div>
        <div className="skeleton skeleton-text w-full"></div>
        <div className="skeleton skeleton-text w-5/6"></div>
        <div className="skeleton skeleton-text w-4/6"></div>
      </div>
    </div>
  );
};

// Page Skeleton
export const PageSkeleton = () => {
  return (
    <div className="min-h-screen">
      <HeroSkeleton />
      <div className="px-6 md:px-16 lg:px-24 xl:px-48 py-20">
        <div className="space-y-4 mb-12">
          <div className="skeleton skeleton-title w-1/3 mx-auto"></div>
          <div className="skeleton skeleton-text w-1/2 mx-auto"></div>
        </div>
        <GridSkeleton count={8} />
      </div>
    </div>
  );
};

export default CardSkeleton;

// ── Placeholders for the cream page layouts ─────────────────────────────────
const PAGE_PAD = "px-6 md:px-16 lg:px-24 xl:px-48";
const Bone = ({ className = "" }) => <div className={`bg-stone-200 animate-pulse ${className}`} />;

const StatsBones = ({ className = "" }) => (
  <div className={`grid grid-cols-2 md:grid-cols-4 border-b border-stone-300 ${className}`}>
    {[0, 1, 2, 3].map((i) => (
      <div key={i} className={`py-5 md:py-6 ${i ? "pl-6" : ""}`}>
        <Bone className="h-9 w-20 rounded" />
        <Bone className="mt-3 h-3.5 w-24 rounded" />
      </div>
    ))}
  </div>
);

// Matches pages/About.jsx
export const AboutSkeleton = () => (
  <div className={`min-h-screen bg-[#f6f4ef] ${PAGE_PAD} pt-32 md:pt-36 pb-16`} aria-busy="true">
    <Bone className="h-3.5 w-56 rounded" />
    <Bone className="mt-4 h-12 md:h-14 w-2/3 max-w-xl rounded" />
    <Bone className="mt-5 h-4 w-full max-w-2xl rounded" />
    <Bone className="mt-2 h-4 w-3/4 max-w-xl rounded" />
    <div className="mt-8 flex gap-3">
      <Bone className="h-11 w-40 rounded-full" />
      <Bone className="h-11 w-28 rounded-full" />
    </div>
    <Bone className="mt-14 h-56 md:h-[340px] w-full" />
    <StatsBones />
    <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
      {[0, 1].map((i) => (
        <div key={i}>
          <Bone className="h-3.5 w-20 rounded" />
          <Bone className="mt-4 h-4 w-full rounded" />
          <Bone className="mt-2 h-4 w-5/6 rounded" />
          <Bone className="mt-2 h-4 w-2/3 rounded" />
        </div>
      ))}
    </div>
  </div>
);

// Matches pages/Profile.jsx
export const ProfileSkeleton = () => (
  <div className={`min-h-screen bg-[#f6f4ef] ${PAGE_PAD} pt-44 md:pt-52 pb-16`} aria-busy="true">
    <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-16">
      <aside>
        <div className="flex items-center gap-3.5">
          <Bone className="w-13 h-13 rounded-full" />
          <div className="flex-1">
            <Bone className="h-4 w-28 rounded" />
            <Bone className="mt-2 h-3 w-20 rounded" />
          </div>
        </div>
        <div className="mt-9 border-t border-stone-300">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="py-4 border-b border-stone-300">
              <Bone className="h-4 w-24 rounded" />
            </div>
          ))}
        </div>
      </aside>
      <main>
        <Bone className="h-3.5 w-28 rounded" />
        <Bone className="mt-4 h-10 md:h-12 w-2/3 max-w-md rounded" />
        <StatsBones className="mt-8 border-t" />
        <Bone className="mt-10 h-8 w-48 rounded" />
        <div className="mt-5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-5 py-4 border-t border-stone-300">
              <Bone className="w-[88px] h-16 sm:w-[120px] sm:h-20 rounded-xl" />
              <div className="flex-1">
                <Bone className="h-4 w-1/3 rounded" />
                <Bone className="mt-2 h-3 w-1/4 rounded" />
              </div>
              <Bone className="hidden sm:block h-6 w-20 rounded-full" />
            </div>
          ))}
        </div>
      </main>
    </div>
  </div>
);
