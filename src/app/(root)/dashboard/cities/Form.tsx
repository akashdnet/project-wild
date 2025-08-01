// components/VenueForm.tsx
"use client";

import React, { useState } from "react";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";

import { citiesActions } from "@/server/features/";
import { ICities } from "@/server/features/cities/cities.interface";
import InputField from "@/components/ui/InputField";


export default function VenueForm({
  data: city,
  onClose,
  isDuplicate = false,
}: any) {
  const [formData, setFormData] = useState<ICities>({
    title: city?.title || "",
  });

  const [isSaving, setIsSaving] = useState(false);
  const queryClient = useQueryClient();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({
      ...prev,
      [name]: value,
    }));
  };


  const handleSave = async () => {
    setIsSaving(true);
    try {
      if (isDuplicate || !city) {
        await citiesActions.createCities(formData);
        toast.success("Venue created successfully");
      } else {
        await citiesActions.updateCities(city.id!, formData); // Assuming slug is unique
        toast.success("Venue updated successfully");
      }
      queryClient.invalidateQueries({ queryKey: ["cities"] });

      onClose();
    } catch (error) {
      toast.error("Failed to save venue.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-20 mx-2">
      <div className="w-full max-w-3xl p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20 text-white overflow-auto max-h-[90vh]">
        <h2 className="text-2xl font-semibold mb-4">Venue Form</h2>
        {/* Title */}
        <InputField
          label="Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter city title"
          maxLength={150}
        />
        <div className="flex gap-4 mt-6 justify-end">
          <button
            onClick={onClose}
            type="button"
            className="px-4 py-2 bg-gray-500 hover:bg-gray-600 transition rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className={`px-4 py-2 rounded ${
              isSaving
                ? "bg-blue-300 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-600"
            } text-white transition`}
          >
            {isSaving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
