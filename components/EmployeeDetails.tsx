"use client";

import { useRouter } from "next/navigation";
import { Employee } from "@/types/employee";
import Button from "./Button";

interface EmployeeDetailsProps {
  emp: Employee | undefined;
}

export default function EmployeeDetails({ emp }: EmployeeDetailsProps) {
  const router = useRouter();

  if (!emp) return <p className="text-lg text-blue-500">No items found</p>;

  return (
    <div className="flex flex-col items-center min-h-screen bg-black/20">
      <div className="bg-black text-white p-8 rounded-lg shadow-lg max-w-md w-full mt-[100px]">
        <h1 className="text-3xl font-bold mb-6 text-center">{emp.name}</h1>
        <div className="text-lg space-y-4">
          <p>
            <strong className="font-semibold">Position:</strong> {emp.position}
          </p>
          <p>
            <strong className="font-semibold">Department:</strong> {emp.department}
          </p>
          <p>
            <strong className="font-semibold">Salary:</strong> ₹{emp.salary}
          </p>
        </div>
        <Button onClick={() => router.back()} className="mt-8 w-full">
          Back
        </Button>
      </div>
    </div>
  );
}