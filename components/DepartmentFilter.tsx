"use client";

import { GetAllDepartmentsData } from "@/types/department";

interface DepartmentFilterProps {
  department: string;
  handleFilter: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  depData: GetAllDepartmentsData | undefined;
}

export default function DepartmentFilter({
  department,
  handleFilter,
  depData,
}: DepartmentFilterProps) {
  return (
    <div className="mb-4 bg-secondary">
      <select
        value={department}
        onChange={handleFilter}
        className="border border-gray-300 bg-black rounded-lg p-2 w-full"
      >
        <option value="">All Departments</option>
        {depData?.getAllDepartments?.map((d) => (
          <option key={d.id} value={d.name}>
            {d.name}
          </option>
        ))}
      </select>
    </div>
  );
}
