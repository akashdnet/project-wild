"use client";

import { useQueryClient } from "@tanstack/react-query";
import { uploadJsonData } from "../../../../utils/jsonActions";
import { useState } from "react";
import { toast } from "react-hot-toast";

interface FormProps {
  onClose: () => void;
}

export default function JsonUpload({ onClose }: FormProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const queryClient = useQueryClient();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast.error("Please select a JSON file.");
      return;
    }

    setIsUploading(true);
    const toastId = toast.loading("Uploading JSON...");

    try {
      const text = await file.text();
      const json = JSON.parse(text);

      const res = await uploadJsonData(json);
      toast.success(res?.message || "Upload successful", { id: toastId });
      queryClient.invalidateQueries({ queryKey: ["events"] });
      onClose(); // Optional: modal close after success
    } catch (err: any) {
      toast.error("Upload failed: " + err.message, { id: toastId });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-20 p-4">
      <div className="w-full max-w-md p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20 text-white">
        <h2 className="text-2xl font-semibold mb-4 text-center">Upload JSON File</h2>

        <div className="mb-6">
          <label htmlFor="json-upload-input" className="block text-center mb-3 text-lg font-medium">
            Select a JSON file to upload:
          </label>
          <input
            id="json-upload-input"
            type="file"
            accept=".json"
            onChange={handleFileChange}
            className="w-full text-white bg-white/20 rounded-lg p-3 cursor-pointer file:mr-4 file:py-2 file:px-4
              file:rounded-full file:border-0 file:text-sm file:font-semibold
              file:bg-purple-500 file:text-white hover:file:bg-purple-600"
          />
          {file && (
            <p className="mt-2 text-sm text-gray-300 text-center">Selected file: <span className="font-medium">{file.name}</span></p>
          )}
        </div>

        <div className="flex justify-center gap-4">
          <button
            onClick={handleUpload}
            disabled={isUploading || !file}
            className={`px-6 py-3 rounded-lg text-white font-semibold transition ${
              isUploading || !file ? "bg-gray-500 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isUploading ? "Uploading..." : "Upload"}
          </button>
          <button
            onClick={onClose}
            disabled={isUploading}
            className="px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
          
