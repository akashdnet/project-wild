"use client";

import React from "react";

interface InputFieldProps {
  label: string;
  name: string;
  value: string | number | undefined;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: "text" | "date" | "time" | "url" | "email" | "number";
  placeholder?: string;
}

export default function InputField({
  label,
  name,
  value = "",
  onChange,
  type = "text",
  placeholder = "",
}: InputFieldProps) {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block mb-2 text-white font-semibold">
        {label}
      </label>
      <div className="relative">
        <input
          id={name}
          type={type}
          name={name}
          value={value as string}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full p-2 rounded text-white bg-white/20 border border-white/30 
          focus:outline-none focus:ring-2 focus:ring-blue-500 
          ${type === "time" ? "cursor-pointer pr-10" : ""}`}
        />
        {type === "time" && (
          <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white pointer-events-none">
            ⏰
          </span>
        )}
      </div>
    </div>
  );
}
