"use client";
import React from "react";

export function Button({
  children,
  className = "",
  onClick,
  type = "button",
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition ${className}`}
    >
      {children}
    </button>
  );
}
