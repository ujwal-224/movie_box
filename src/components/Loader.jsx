/**
 * Loader - Skeleton shimmer grid for movie cards
 */
const SkeletonCard = () => (
  <div className="flex flex-col gap-3">
    <div className="skeleton rounded-2xl" style={{ aspectRatio: '2/3' }} />
    <div className="skeleton h-4 rounded-lg w-3/4" />
    <div className="skeleton h-3 rounded-lg w-1/2" />
  </div>
);

export const SkeletonGrid = ({ count = 8 }) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export const SkeletonDetails = () => (
  <div className="min-h-screen pt-16">
    {/* Banner skeleton */}
    <div className="skeleton w-full h-[420px]" />
    <div className="max-w-6xl mx-auto px-4 -mt-32 relative z-10">
      <div className="flex gap-8">
        <div className="skeleton w-52 h-80 rounded-2xl flex-shrink-0" />
        <div className="flex-1 pt-10 space-y-4">
          <div className="skeleton h-10 rounded-xl w-2/3" />
          <div className="skeleton h-5 rounded-lg w-1/3" />
          <div className="flex gap-2">
            {[1,2,3].map(i => <div key={i} className="skeleton h-7 w-20 rounded-full" />)}
          </div>
          <div className="skeleton h-4 rounded-lg w-full" />
          <div className="skeleton h-4 rounded-lg w-5/6" />
          <div className="skeleton h-4 rounded-lg w-4/6" />
        </div>
      </div>
    </div>
  </div>
);

const Loader = () => (
  <div className="flex items-center justify-center py-20">
    <div className="relative">
      <div className="w-12 h-12 rounded-full border-2 border-white/10" />
      <div className="absolute inset-0 w-12 h-12 rounded-full border-t-2 border-red-500 animate-spin" />
    </div>
  </div>
);

export default Loader;
