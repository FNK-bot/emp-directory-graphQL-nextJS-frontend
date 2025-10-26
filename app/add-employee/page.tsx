"use client";

import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { ADD_EMPLOYEE } from "@/graphql/mutations";
import { GET_ALL_EMPLOYEES } from "@/graphql/queries";
import AddEmployeeForm from "@/components/AddEmployeeForm";
import { z } from "zod";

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

export default function AddEmployee() {
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState<boolean>(false);

  const [addEmployee] = useMutation(ADD_EMPLOYEE, {
    refetchQueries: [{ query: GET_ALL_EMPLOYEES }],
    onError: (error) => {
      setErrorMessage("Name already exists");
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      await addEmployee({
        variables: {
          name: data.name,
          position: data.position,
          department: data.department,
          salary: parseFloat(data.salary),
        },
      });
      setSuccess(true);
    } catch (error) {
      console.log(error);
      setSuccess(false);
    }
  };

  return (
    <AddEmployeeForm
      onSubmit={onSubmit}
      errorMessage={errorMessage}
      success={success}
    />
  );
}
