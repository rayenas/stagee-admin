export default function Loading() {
  const items = Array.from({ length: 8 });

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:py-12 lg:px-8">
        <header className="mb-8">
          <div className="h-7 w-28 rounded bg-gray-200" />
          <div className="mt-2 h-4 w-64 rounded bg-gray-100" />
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((_, i) => (
            <div
              key={i}
              className="animate-pulse rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200"
            >
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-full bg-gray-200" />
                <div className="flex-1">
                  <div className="h-5 w-40 rounded bg-gray-200" />
                  <div className="mt-2 h-4 w-48 rounded bg-gray-100" />
                  <div className="mt-3 h-3 w-24 rounded bg-gray-100" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}