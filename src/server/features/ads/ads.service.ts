import { prisma } from "@/server/lib/database/prisma";
import { uploadToCloudinary } from "@/server/lib/cloudinary/cloudinary";
import { IAd } from "./ads.interface";

/**
 * 
 * Fetch all ads from the database ordered by position ascending.
 * returns {Promise<IAd[]>} List of all ads.
 * 
 */
export async function getAllAds() {
  try {
    return await prisma.ad.findMany({ orderBy: { position: "asc" } });
  } catch (error: any) {
    console.error("Error in getAllAds:", error);
    throw new Error("Failed to fetch ads: " + error.message);
  }
}





/**
 * 
 * Create a new ad entry with optional image upload to Cloudinary.
 * param {IAd} data - The ad data to create.
 * param {File} [file] - Optional image file to upload.
 * returns {Promise<IAd>} The newly created ad object.
 * 
 */
export async function createAdService(data: IAd, file?: File) {
  try {
    let imageUrl = data.image || "";

    if (file) {
      const result = await uploadToCloudinary(file);
      if (!result.success || !result.url) {
        throw new Error(result.message || "Unknown Cloudinary error");
      }
      imageUrl = result.url;
    }

    return await prisma.ad.create({
      data: {
        ...data,
        image: imageUrl,
        createdAt: data.createdAt ? new Date(data.createdAt) : undefined,
        position: Number(data.position),
      },
    });
  } catch (error: any) {
    console.error("Error in createAdService:", error);
    throw new Error("Failed to create ad: " + error.message);
  }
}






/**
 * 
 * Update an existing ad with given position and optionally replace image via Cloudinary.
 * param {number} position - Position used to identify the ad to update.
 * param {IAd} data - Updated ad data.
 * param {File} [file] - Optional new image file to upload.
 * returns {Promise<IAd>} The updated ad object.
 * 
 */
export async function updateAdService(position: number, data: IAd, file?: File) {
  try {
    let imageUrl = data.image || "";

    if (file) {
      const result = await uploadToCloudinary(file);
      if (!result.success || !result.url) {
        throw new Error(result.message || "Unknown Cloudinary error");
      }
      imageUrl = result.url;
    }

    return await prisma.ad.update({
      where: { position },
      data: {
        ...data,
        image: imageUrl,
        createdAt: data.createdAt ? new Date(data.createdAt) : undefined,
      },
    });
  } catch (error: any) {
    console.error("Error in updateAdService:", error);
    throw new Error("Failed to update ad: " + error.message);
  }
}







/**
 * 
 * Delete an ad by its position.
 * param {number} position - Position of the ad to delete.
 * returns {Promise<{ success: boolean }>} Confirmation of successful deletion.
 * 
 */
export async function deleteAdService(position: number) {
  try {
    await prisma.ad.delete({ where: { position } });
    return { success: true };
  } catch (error: any) {
    console.error("Error in deleteAdService:", error);
    throw new Error("Failed to delete ad: " + error.message);
  }
}
