"use client";

import { useQuery } from "@apollo/client";
import { useState } from "react";
import { GET_ALL_EMPLOYEES, GET_DEPARTMENTS, GET_EMPLOYEES_BY_DEPARTMENT } from "@/graphql/queries";
import Link from "next/link";

export default function HomePage() {
  const [department, setDepartment] = useState("");
  const { data: depData } = useQuery(GET_DEPARTMENTS);
  const { data, loading, refetch } = useQuery(
    department ? GET_EMPLOYEES_BY_DEPARTMENT : GET_ALL_EMPLOYEES,
    { variables: { department } }
  );

  const handleFilter = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setDepartment(e.target.value);
    if (e.target.value) {
      refetch({ department: e.target.value });
    } else {
      refetch();
    }
  };

  if (loading) return <p className="text-center mt-10 text-lg">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-primary">Employee Directory</h1>
        <Link href="/add-employee" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          Add New Employee
        </Link>
      </div>

      <div className="mb-4">
        <select
          value={department}
          onChange={handleFilter}
          className="border border-gray-300 rounded-lg p-2 w-full"
        >
          <option value="">All Departments</option>
          {depData?.getAllDepartments?.map((d: any) => (
            <option key={d.id} value={d.name}>{d.name}</option>
          ))}
        </select>
      </div>

      <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-primary text-white">
          <tr>
            <th className="py-2 px-4 text-left">Name</th>
            <th className="py-2 px-4 text-left">Position</th>
          </tr>
        </thead>
        <tbody>
          {data?.getAllEmployees?.map((emp: any) => (
            <tr key={emp.id} className="border-b hover:bg-gray-100">
              <td className="py-2 px-4">
                <Link href={`/employee/${emp.id}`} className="text-blue-600 hover:underline">
                  {emp.name}
                </Link>
              </td>
              <td className="py-2 px-4">{emp.position}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
