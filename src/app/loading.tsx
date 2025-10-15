export default function Loading() {
  return (
    <div className="min-h-screen bg-[var(--cream-bg)] flex items-center justify-center">
      <div className="text-center">
        {/* Islamic Loading Animation */}
        <div className="relative mb-6">
          <div className="w-16 h-16 mx-auto border-4 border-[var(--islamic-gold)] border-t-[var(--islamic-green)] rounded-full animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 bg-[var(--islamic-green)] rounded-full opacity-20" />
          </div>
        </div>

        {/* Loading Text */}
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-[var(--islamic-green)]">
            Namaz Vakitleri Yükleniyor
          </h2>
          <p className="text-[var(--olive-muted)] text-sm">
            Lütfen bekleyin...
          </p>
        </div>

        {/* Loading Dots */}
        <div className="flex justify-center space-x-1 mt-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 bg-[var(--islamic-green)] rounded-full animate-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
