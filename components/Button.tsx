"use client";

import React from "react";

interface ButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
}

export default function Button({ onClick, children, className, type = "button" }: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`bg-white text-black px-4 py-2 rounded-full hover:bg-black hover:text-white transition-colors ${className}`}
    >
      {children}
    </button>
  );
}
