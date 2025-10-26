"use client";

import { useQuery } from "@apollo/client/react";
import { useState } from "react";

import {
  GET_ALL_EMPLOYEES,
  GET_DEPARTMENTS,
  GET_EMPLOYEES_BY_DEPARTMENT,
} from "@/graphql/queries";

import {
  GetAllEmployeesData,
  GetEmployeesByDepartmentData,
  Employee,
} from "@/types/employee";
import { GetAllDepartmentsData } from "@/types/department";
import Header from "@/components/Header";
import DepartmentFilter from "@/components/DepartmentFilter";
import EmployeeList from "@/components/EmployeeList";

export default function HomePage() {
  const [department, setDepartment] = useState("");

  // Fetch departments
  const {
    loading: depLoading,
    data: depData,
    error: depError,
  } = useQuery<GetAllDepartmentsData>(GET_DEPARTMENTS);

  // Fetch employees
  const {
    data,
    loading: empLoading,
    error: empError,
    refetch,
  } = useQuery<GetAllEmployeesData | GetEmployeesByDepartmentData>(
    department ? GET_EMPLOYEES_BY_DEPARTMENT : GET_ALL_EMPLOYEES,
    {
      variables: department ? { department } : undefined,
    }
  );
  console.log('data from page / --->',data)

  const handleFilter = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = e.target.value;
    setDepartment(selected);
    if (selected) {
      refetch({ department: selected });
    } else {
      refetch();
    }
  };

  if (depError || empError) {
    console.log(depError, empError);
    return (
      <p className="text-center mt-10 text-red-500">
        Error loading data. Please try again.
      </p>
    );
  }

  // Choose which list of employees to show
  const employees: Employee[] =
    (data as GetEmployeesByDepartmentData)?.getEmployeesByDepartment ||
    (data as GetAllEmployeesData)?.getAllEmployees ||
    [];

  return (
    <div className="max-w-4xl mx-auto p-4">
      <Header />
      <DepartmentFilter
        department={department}
        handleFilter={handleFilter}
        depData={depData}
      />
      <EmployeeList employees={employees} loading={empLoading} />
    </div>
  );
}
