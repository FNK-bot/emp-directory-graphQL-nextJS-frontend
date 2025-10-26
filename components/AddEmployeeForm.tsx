"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQuery } from "@apollo/client/react";
import { GET_DEPARTMENTS } from "@/graphql/queries";
import { useRouter } from "next/navigation";
import Button from "./Button";
import { GetAllDepartmentsData } from "@/types/department";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  position: z.string().min(2, "Position is required"),
  department: z.string().min(1, "Select department"),
  salary: z
    .string()
    .refine(
      (val) => !isNaN(Number(val)) && Number(val) > 0,
      "Enter valid salary"
    ),
});

type FormData = z.infer<typeof schema>;

interface AddEmployeeFormProps {
  onSubmit: (data: FormData) => void;
  errorMessage: string;
  success: boolean;
}

export default function AddEmployeeForm({ onSubmit, errorMessage, success }: AddEmployeeFormProps) {
  const router = useRouter();
  const { data: depData } = useQuery<GetAllDepartmentsData>(GET_DEPARTMENTS);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  return (
    <div className="max-w-md mx-auto mt-10 bg-secondary shadow-md rounded-lg p-6">
      <h1 className="text-2xl font-bold mb-4 text-primary">Add New Employee</h1>
      {errorMessage && (
        <p className="text-red-500 text-sm mb-4">{errorMessage}</p>
      )}
      {success && <p className="text-green-500 text-sm">Successfully added </p>}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <input
            {...register("name")}
            placeholder="Name"
            className="w-full border p-2 rounded"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
          )}
        </div>

        <div>
          <input
            {...register("position")}
            placeholder="Position"
            className="w-full border p-2 rounded"
          />
          {errors.position && (
            <p className="text-red-500 text-sm">{errors.position.message}</p>
          )}
        </div>

        <div>
          <select
            {...register("department")}
            className="w-full border p-2 rounded bg-black"
          >
            <option value="">Select Department</option>
            {depData?.getAllDepartments?.map((d: any) => (
              <option key={d.id} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>
          {errors.department && (
            <p className="text-red-500 text-sm">{errors.department.message}</p>
          )}
        </div>

        <div>
          <input
            {...register("salary")}
            placeholder="Salary"
            className="w-full border p-2 rounded"
          />
          {errors.salary && (
            <p className="text-red-500 text-sm">{errors.salary.message}</p>
          )}
        </div>

        <Button type="submit" className="w-full">
          Add Employee
        </Button>
      </form>
      <Button onClick={() => router.back()} className="mt-4">
        Back
      </Button>
    </div>
  );
}