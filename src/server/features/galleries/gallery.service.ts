// src/server/features/gallery/gallery.service.ts

import { prisma } from "@/server/lib/database/prisma";
import { IGallery } from "./gallery.interface";

/**
 * 
 * Fetch all galleries in descending order of creation date.
 * 
 */
export async function fetchGalleriesService() {
  try {
    return await prisma.gallery.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch (error: any) {
    console.error("fetchGalleriesService Error:", error);
    throw new Error("Failed to fetch galleries: " + error.message);
  }
}







/**
 * 
 * Create a new gallery entry.
 * 
 */
export async function createGalleryService(data: IGallery) {
  try {
    return await prisma.gallery.create({
      data: {
        ...data,
        createdAt: data.createdAt ? new Date(data.createdAt) : undefined,
      },
    });
  } catch (error: any) {
    console.error("createGalleryService Error:", error);
    throw new Error("Failed to create gallery: " + error.message);
  }
}








/**
 * 
 * Update an existing gallery using the slug.
 * 
 */
export async function updateGalleryService(slug: string, data: IGallery) {
  try {
    return await prisma.gallery.update({
      where: { slug },
      data: {
        ...data,
        createdAt: data.createdAt ? new Date(data.createdAt) : undefined,
      },
    });
  } catch (error: any) {
    console.error("updateGalleryService Error:", error);
    throw new Error("Failed to update gallery: " + error.message);
  }
}






/**
 * 
 * Delete a gallery by slug.
 * 
 */
export async function deleteGalleryService(slug: string) {
  try {
    await prisma.gallery.delete({ where: { slug } });
    return { success: true };
  } catch (error: any) {
    console.error("deleteGalleryService Error:", error);
    throw new Error("Failed to delete gallery: " + error.message);
  }
}
