'use server';


import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
});

// export default cloudinary;


export async function uploadToCloudinary(file: File, folder = "events") {
  if (!(file instanceof File)) {
    return { success: false, message: "Invalid file type" };
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: "image",
        },
        (error, result) => {
          if (error || !result) return reject(error);
          resolve(result);
        }
      );

      stream.end(buffer);
    });

    const res = result as any;
    return { success: true, url: res.secure_url };
  } catch (error: any) {
    console.error("Cloudinary Upload Error:", error);
    return { success: false, message: error.message || "Unknown upload error" };
  }
}

export async function deleteFromCloudinary(publicId: string) {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    if (result.result === "ok") {
      return { success: true, message: "Image deleted successfully" };
    } else {
      return { success: false, message: result.result };
    }
  } catch (error: any) {
    console.error("Cloudinary Delete Error:", error);
    return { success: false, message: error.message || "Unknown delete error" };
  }
}

