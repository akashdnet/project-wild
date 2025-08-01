export default function Skeleton({ label }: { label?: string }) {
  return (
    <div className="space-y-4 animate-pulse p-4 rounded-xl bg-gray-50 dark:bg-gray-900/20 shadow-sm mt-8">
      
      {/* Optional Label */}
      {label && (
        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-2">
          {label}
        </p>
      )}

      {/* Header Skeleton */}
      <div className="grid grid-cols-4 ">
        {Array(4).fill(0).map((_, i) => (
          <div key={`header-${i}`} className="h-4 bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300" />
        ))}
      </div>

      {/* Row Skeletons */}
      {[1, 2, 3].map((row) => (
        <div key={row} className="grid grid-cols-4 ">
          {Array(4).fill(0).map((_, i) => (
            <div key={`cell-${row}-${i}`} className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200" />
          ))}
        </div>
      ))}
    </div>
  );
}
