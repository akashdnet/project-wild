import React from "react";

interface CheckboxFieldProps {
  label: string;
  name: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  hint?: string;
}

export default function CheckboxField({
  label,
  name,
  checked,
  onChange,
  hint,
}: CheckboxFieldProps) {
  return (
    <div className="mb-6">
      <label
        htmlFor={name}
        className="flex items-center gap-3 cursor-pointer select-none"
      >
        <div className="relative">
          <input
            type="checkbox"
            id={name}
            name={name}
            checked={checked}
            onChange={onChange}
            className="peer sr-only"
          />
          <div className="w-5 h-5 bg-white border-2 border-gray-300 rounded-sm peer-checked:bg-blue-600 peer-checked:border-blue-600 transition-colors" />
          <svg
            className="absolute top-0 left-0 w-5 h-5 text-white peer-checked:visible peer-checked:opacity-100 opacity-0"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M5 13l4 4L19 7"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <span className="text-base font-medium text-gray-900 dark:text-gray-100">
          {label}
        </span>
      </label>
      {hint && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{hint}</p>
      )}
    </div>
  );
}
