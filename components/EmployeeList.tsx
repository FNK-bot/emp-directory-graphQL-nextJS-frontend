"use client";

import { useRouter } from "next/navigation";
import { Employee } from "@/types/employee";
import SkeletonLoader from "./SkeletonLoader";

interface EmployeeListProps {
  employees: Employee[];
  loading: boolean;
}

export default function EmployeeList({ employees, loading }: EmployeeListProps) {
  const router = useRouter();

  if (loading) {
    return <SkeletonLoader />;
  }
  return (
    <table className="min-w-full bg-secondary shadow-md rounded-lg overflow-hidden">
      <thead className="bg-primary text-white">
        <tr>
          <th className="py-2 px-4 text-left">Name</th>
          <th className="py-2 px-4 text-left">Position</th>
        </tr>
      </thead>
      <tbody>
        {employees.length === 0 ? (
          <tr>
            <td
              colSpan={2}
              className="text-center text-gray-500 py-4 italic"
            >
              No employees found.
            </td>
          </tr>
        ) : (
          employees.map((emp) => (
            <tr
              key={emp.id}
              className="border-b hover:bg-black/80 cursor-pointer"
              onClick={() => router.push(`/employee/${emp.id}`)}
            >
              <td className="py-2 px-4 text-blue-500  ">{emp.name}</td>
              <td className="py-2 px-4 ">{emp.position}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}