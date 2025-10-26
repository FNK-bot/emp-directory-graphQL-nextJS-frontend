"use client";

export default function SkeletonLoader() {
  return (
    <table className="min-w-full bg-secondary shadow-md rounded-lg overflow-hidden">
      <thead className="bg-primary text-white">
        <tr>
          <th className="py-2 px-4 text-left">Name</th>
          <th className="py-2 px-4 text-left">Position</th>
        </tr>
      </thead>
      <tbody>
        {[...Array(5)].map((_, i) => (
          <tr key={i} className="border-b animate-pulse">
            <td className="py-2 px-4">
              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
            </td>
            <td className="py-2 px-4">
              <div className="h-4 bg-gray-300 rounded w-full"></div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}