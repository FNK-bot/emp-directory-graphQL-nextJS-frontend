"use client";

import Link from "next/link";
import Button from "./Button";

export default function Header() {
  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-2xl font-semibold text-primary">
        Employee Directory
      </h1>
      <Link href="/add-employee">
          <Button className="p-2">Add </Button>
      </Link>
    </div>
  );
}
