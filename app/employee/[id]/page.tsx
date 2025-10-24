"use client";

import { useQuery } from "@apollo/client";
import { useParams, useRouter } from "next/navigation";
import { GET_EMPLOYEE_DETAILS } from "@/graphql/queries";

export default function EmployeeDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data, loading } = useQuery(GET_EMPLOYEE_DETAILS, {
    variables: { id },
  });

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  const emp = data?.getEmployeeDetails;

  return (
    <div className="max-w-lg mx-auto mt-10 p-4 bg-white shadow-md rounded-lg">
      <h1 className="text-xl font-bold mb-4 text-primary">{emp.name}</h1>
      <p>
        <strong>Position:</strong> {emp.position}
      </p>
      <p>
        <strong>Department:</strong> {emp.department}
      </p>
      <p>
        <strong>Salary:</strong> ₹{emp.salary}
      </p>
      <button
        onClick={() => router.back()}
        className="mt-4 bg-primary text-white px-4 py-2 rounded-lg"
      >
        Back
      </button>
    </div>
  );
}
