// components/InputField.tsx
import React from "react";

interface InputFieldProps {
  label: string;
  name: string ;
  value: string | number | undefined;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  required?: boolean;
  maxLength?: number;
  placeholder?: string;
}

export default function InputField({
  label,
  name,
  value = "",
  onChange,
  type = "text",
  required = false,
  maxLength,
  placeholder,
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
          value={value}
          onChange={onChange}
          required={required}
          maxLength={maxLength}
          placeholder={placeholder}
          className={`w-full p-2 rounded text-white bg-white/20 border border-white/30 
          focus:outline-none focus:ring-2 focus:ring-blue-500 
          ${type === "time" ? "cursor-pointer" : ""}`}
        />
        {type === "time" && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <svg
              className="h-5 w-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}