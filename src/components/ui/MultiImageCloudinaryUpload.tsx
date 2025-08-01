"use client";

import { uploadImage } from "@/server/lib/cloudinary/cloudinaryAction";
import React, { useState, useCallback } from "react";
import { XCircle, UploadCloud } from "lucide-react";

interface MultiImageCloudinaryUploadProps {
  value?: string[];
  title?: string;
  onChange: (urls: string[]) => void;
  maxImages?: number;
}

export default function MultiImageCloudinaryUpload({
  value = [],
  title = "Gallery Images",
  onChange,
  maxImages = 10,
}: MultiImageCloudinaryUploadProps) {
  const [previews, setPreviews] = useState<string[]>(value || []);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [dragActive, setDragActive] = useState<boolean>(false); // State for drag-and-drop visual feedback
  const handleDragLeave = () => setDragActive(false);

  const uploadFile = async (file: File) => {
    const data = new FormData();
    data.append("file", file);

    try {
      const result = await uploadImage(data); // your server action

      if (result.success && result.url) {
        return result.url; // return single URL
      } else {
        throw new Error(result.message || "Upload failed");
      }
    } catch (err) {
      setError("One or more images failed to upload.");
      return null;
    }
  };

  // Handle file selection from input
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;

    if (!files || files.length === 0) return;

    setIsUploading(true);
    setError("");

    try {
      const uploadPromises = Array.from(files).map((file) => uploadFile(file));
      const uploadedUrls = await Promise.all(uploadPromises);
      const successfulUrls = uploadedUrls.filter(
        (url): url is string => url !== null
      );

      const combinedUrls = [...value, ...successfulUrls].slice(0, maxImages);
      setPreviews(combinedUrls);
      onChange(combinedUrls);
    } catch (err) {
      setError("Failed to upload some images.");
    } finally {
      setIsUploading(false);
    }
  };

  // Handle file drop for drag-and-drop
  const handleDrop = useCallback(async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const files = e.dataTransfer.files;

    if (!files || files.length === 0) return;

    setIsUploading(true);
    setError("");

    try {
      const uploadPromises = Array.from(files).map(file => uploadFile(file));
      const uploadedUrls = await Promise.all(uploadPromises);
      const successfulUrls = uploadedUrls.filter((url): url is string => url !== null);

      const combinedUrls = [...value, ...successfulUrls].slice(0, maxImages);
      setPreviews(combinedUrls);
      onChange(combinedUrls);
    } finally {
      setIsUploading(false);
    }
  }, [maxImages, onChange, uploadFile, value]);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleRemove = (index: number) => {
    const updatedPreviews = previews.filter((_, i) => i !== index);
    setPreviews(updatedPreviews);
    onChange(updatedPreviews);
  };

  return (
    <div className="mb-4">
      <label className="block mb-2">{title}</label>

      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`group border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center transition-all duration-300 ease-in-out cursor-pointer min-h-[150px] ${
          dragActive ? "border-blue-400 bg-blue-50/70" : "border-gray-300 bg-gray-50/70"
        } ${isUploading && "opacity-50 pointer-events-none"}`}
      >
        {isUploading ? (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-3"></div>
            <p className="text-gray-600 font-semibold">Uploading...</p>
            <p className="text-gray-500 text-sm mt-1">
              Please wait, this may take a moment.
            </p>
          </div> // Show loading spinner and message
        ) : previews.length > 0 ? (
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 w-full">
            {previews.map((url, index) => (
              <div key={index} className="relative group">
                <img
                  src={url}
                  alt={`Preview ${index}`}
                  className="w-full h-32 object-cover rounded-md shadow-md transition-transform duration-300 group-hover:scale-105"
                />
                <XCircle
                  className="absolute top-1 right-1 text-red-500 hover:text-red-600 cursor-pointer bg-white rounded-full"
                  size={24}
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent triggering input click
                    handleRemove(index);
                  }}
                />
              </div>
            ))}
            {previews.length < maxImages && (
              <label
                htmlFor="multi-cloudinary-upload-input"
                className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-md cursor-pointer hover:bg-gray-100 transition-colors"
              >
                <UploadCloud className="w-8 h-8 text-blue-600" />
                <span className="text-sm text-gray-600 mt-1">Add More</span>
                <input
                  type="file"
                  name="images"
                  accept="image/*"
                  multiple
                  onChange={handleFileChange}
                  disabled={isUploading}
                  className="hidden"
                  id="multi-cloudinary-upload-input"
                />
              </label>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <UploadCloud className="w-10 h-10 text-blue-600 mb-2" />
            <p className="text-gray-600">Drag images here or click below</p>
            <input
              type="file"
              name="images"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              disabled={isUploading}
              className="hidden"
              id="multi-cloudinary-upload-input"
            />
            <label
              htmlFor="multi-cloudinary-upload-input"
              className="mt-3 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors focus:ring-2 focus:ring-blue-300"
            >
              Browse Images
            </label>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && <p className="text-red-500 mt-2">{error}</p>}

      {/* Hidden Inputs for form submission */}
      {previews.map((url, index) => (
        <input
          key={index}
          type="hidden"
          name={`image-${index}`}
          value={url}
        />
      ))}
    </div>
  );
}