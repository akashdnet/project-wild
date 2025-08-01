'use client';

import { useState } from "react";
import toast from "react-hot-toast";

interface DeleteConfirmModalProps {
  onConfirm: () => Promise<any>;
  onClose: () => void;
  title?: string;
  message?: string;
  confirmButtonText?: string;
}

export default function DeleteConfirmModal({
  onConfirm,
  onClose,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmButtonText = "Yes, Delete",
}: DeleteConfirmModalProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onConfirm();
      onClose();
    } catch (error: any) {
      toast.error(error.message || "An error occurred.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-30">
      <div className="w-1/3 p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20 text-white text-center">
        <h2 className="text-xl font-semibold mb-4">{title}</h2>
        <p className="mb-6">{message}</p>
        <div className="flex justify-center gap-4">
          <button onClick={handleDelete} disabled={isDeleting} className={`px-4 py-2 bg-red-500 rounded hover:bg-red-600 transition ${isDeleting ? 'opacity-50 cursor-not-allowed' : ''}`}>
            {isDeleting ? "Deleting..." : confirmButtonText}
          </button>
          <button onClick={onClose} disabled={isDeleting} className="px-4 py-2 bg-gray-500 rounded hover:bg-gray-600 transition">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
