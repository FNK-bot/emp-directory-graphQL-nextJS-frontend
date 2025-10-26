"use client";

import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
      <div className="bg-black text-white p-8 rounded-lg shadow-lg max-w-md w-full text-center">
        <h1 className="text-4xl font-bold mb-4">Something went wrong!</h1>
        <p className="text-lg mb-8">{error.message}</p>
        <button
          onClick={() => reset()}
          className="bg-white text-black px-4 py-2 rounded-full hover:bg-gray-200 transition-colors"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
