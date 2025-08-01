'use server';

import { uploadToCloudinary } from "./cloudinary";

export async function uploadImage(formData: FormData) {
  const file = formData.get("file") as File | null;
  if (!file) return { success: false, message: "No file provided" };

  return await uploadToCloudinary(file, "events");
}
