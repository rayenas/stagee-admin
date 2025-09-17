"use client";

export default function Error({ error, reset }) {
  return (
    <div className="min-h-[50vh] flex items-center justify-center px-6">
      <div className="max-w-md rounded-2xl bg-white p-8 shadow-sm ring-1 ring-red-200">
        <h2 className="text-lg font-semibold text-gray-900">
          Failed to load create form
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          {error?.message || "An unexpected error occurred."}
        </p>
        <div className="mt-6">
          <button
            onClick={() => reset()}
            className="inline-flex items-center rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            Try again
          </button>
        </div>
      </div>
    </div>
  );
}