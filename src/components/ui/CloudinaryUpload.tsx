"use client";

import {uploadImage } from "@/server/lib/cloudinary/cloudinaryAction";
import React, { useState } from "react";
import { XCircle, UploadCloud } from "lucide-react";
import { toast } from "react-hot-toast";
import { deleteFromCloudinary } from "@/server/lib/cloudinary/cloudinary";

interface CloudinaryUploadProps {
  value?: string;
  title?: string;
  onChange: (url: string) => void;
}

// CloudinaryUpload component for handling image uploads and previews
export default function CloudinaryUpload({
  value,
  title = "Feature Image",
  onChange,
}: CloudinaryUploadProps) {
  const [preview, setPreview] = useState<string | null>(value || null);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [isRemoving, setIsRemoving] = useState<boolean>(false); // State for image removal
  const [dragActive, setDragActive] = useState<boolean>(false);

  const uploadFile = async (file: File) => {
    if (isUploading) return;
    // Create FormData to send the file
    const data = new FormData();
    data.append("file", file);

    setIsUploading(true);
    setError("");

    try {
      const result = await uploadImage(data);
      // Check if upload was successful and update state
      if (result.success && result.url) {
        setPreview(result.url);
        onChange(result.url);
        toast.success("Image Upload Successful");
      } else {
        const message = result.message || "Upload failed";
        setError(message);
        toast.error(message);
      }
    } catch {
      setError("Something went wrong");
      toast.error("Upload failed");
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file) uploadFile(file);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => setDragActive(false);

  const handleRemove = () => {
    if (isRemoving) return;
    setIsRemoving(true);
    if (value) { // Only attempt to delete from Cloudinary if a value exists
      const parts = value.split('/'); // Split the URL by '/'
      const publicIdWithExtension = parts[parts.length - 1]; // Get the last part (e.g., "image_name.jpg")
      const publicId = publicIdWithExtension.split('.')[0]; // Get the public ID without extension
      deleteFromCloudinary(publicId) // Call the Cloudinary deletion function
        .then(() => {
          toast.success("Image removed from Cloudinary");
          setPreview(null); // Clear preview on success
          onChange(""); // Clear the value in the parent component
        })
        .catch(() => toast.error("Failed to remove image from Cloudinary"))
        .finally(() => setIsRemoving(false));

    } else {
      toast("Image removed");
    }
  };
  return (
    <div className="mb-6">
      <label className="block mb-2 font-bold text-gray-100 dark:text-gray-100">
        {title}
      </label>

      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`group border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center transition-all duration-300 ease-in-out cursor-pointer min-h-[150px] ${ // Apply styles based on drag state and uploading state
          dragActive ? "border-blue-400 bg-blue-50/70" : "border-gray-300 bg-gray-50/70"
        } ${isUploading && "opacity-50 pointer-events-none"}`}
      >
        {preview ? (
          <div className="relative inline-block group">
            <img
              src={preview}
              alt="Uploaded preview"
              className="max-h-48 rounded-lg shadow-md transition-transform duration-300 group-hover:scale-105"
            />
            {isRemoving ? ( // Show loading spinner when removing
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-red-500 border-solid"></div>
              </div>
            ) : (
              <XCircle // Show remove button otherwise
                className="absolute top-2 right-2 text-red-500 hover:text-red-600 cursor-pointer bg-white rounded-full"
                size={24}
                onClick={handleRemove}
                // title="Remove image"
              />
            )}
          </div>
        ) : isUploading ? ( // Show uploading state
          <div className="flex flex-col items-center justify-center h-full">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-3"></div>
            <p className="text-gray-600 font-semibold">Uploading...</p>
            <p className="text-gray-500 text-sm mt-1">Please wait, this may take a moment.</p>

          </div>
        ) : (
          <>
            <UploadCloud className="w-10 h-10 text-blue-600 mb-2" />
            <p className="text-gray">Drag an image here or click below</p>
            <input
              type="file"
              name="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              id="cloudinary-upload-input"
            />
            <label
              htmlFor="cloudinary-upload-input"
              className="mt-3 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors focus:ring-2 focus:ring-blue-300"
            >
              Browse Image
            </label>
          </>
        )}
      </div>

      <input type="hidden" name="mainImage" value={preview || ""} />
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
}
