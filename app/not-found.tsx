"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
      <div className="bg-black text-white p-8 rounded-lg shadow-lg max-w-md w-full text-center">
        <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
        <p className="text-lg mb-8">The page you are looking for does not exist.</p>
        <Link href="/">
          <a className="bg-white text-black px-4 py-2 rounded-full hover:bg-gray-200 transition-colors">
            Go Back to Home
          </a>
        </Link>
      </div>
    </div>
  );
}
