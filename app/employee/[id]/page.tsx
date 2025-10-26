"use client";

import { useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";
import { GET_EMPLOYEE_DETAILS } from "@/graphql/queries";
import { GetEmployeeDetailsData } from "@/types/employee";
import EmployeeDetails from "@/components/EmployeeDetails";

export default function EmployeeDetailPage() {
  const { id } = useParams();
  const { data, loading } = useQuery<GetEmployeeDetailsData>(
    GET_EMPLOYEE_DETAILS,
    {
      variables: { id },
    }
  );

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return <EmployeeDetails emp={data?.getEmployeeDetails} />;
}
